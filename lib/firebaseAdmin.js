// Shared across every function in /api. The Admin SDK works fine on Firebase's
// free Spark plan — Blaze is only required to *deploy Cloud Functions*, not to
// call Firestore/Auth Admin APIs from elsewhere (like a Vercel function). That's
// the whole trick that lets this app avoid Firebase billing entirely.
import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'
import { getAppCheck } from 'firebase-admin/app-check'
import { getStorage } from 'firebase-admin/storage'
import { createHash } from 'node:crypto'

if (!getApps().length) {
  initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)) })
}

export const auth = getAuth()
export const db = getFirestore()
export const appCheck = getAppCheck()
export function getBackupBucket() {
  if (!process.env.BACKUP_BUCKET) throw new Error('BACKUP_BUCKET is not configured')
  return getStorage().bucket(process.env.BACKUP_BUCKET)
}

// Firestore-backed API rate limits are shared across Vercel instances and survive
// page reloads. IDs are hashed; raw user IDs are not embedded in rate-limit keys.
const RATE_LIMIT_COLLECTION = 'apiRateLimits'
const RATE_WINDOW_MS = 60_000
const SENSITIVE_WRITE_ROUTE = /(?:create-owner|delete-owner|create-tenant|create-subtenant|delete-subtenant|update-subtenant|sign-upload|get-signed-url|get-cctv-signed-url|dad-lite-submit-rent|correct-rent-payment|rent-decision|media:cctv|sensitive-key|update-tenant-contact|owner:create|owner:delete)/i

export async function enforceIpRateLimit(req, scope, options = {}) {
  const ip = String(req.headers?.['x-forwarded-for'] || req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim()
  const limit = Number(options.limit || 12)
  const windowMs = Number(options.windowMs || RATE_WINDOW_MS)
  const now = Date.now()
  const key = createHash('sha256').update(`${scope}|${ip}`).digest('hex')
  const ref = db.collection(RATE_LIMIT_COLLECTION).doc(key)
  await db.runTransaction(async tx => {
    const snap = await tx.get(ref)
    const data = snap.exists ? snap.data() || {} : {}
    const start = Number(data.windowStart || 0)
    const count = start > 0 && now - start < windowMs ? Number(data.count || 0) : 0
    if (count >= limit) {
      const err = new Error('Too many requests. Please wait a minute and try again.')
      err.statusCode = 429
      err.retryAfter = Math.max(1, Math.ceil((windowMs - (now - start)) / 1000))
      throw err
    }
    tx.set(ref, { windowStart: count ? start : now, count: count + 1, updatedAt: now, scope })
  })
}

export async function enforceApiRateLimit(req, uid, options = {}) {
  const rawUrl = String(req.url || '/api/unknown')
  const routePath = rawUrl.split('?')[0]
  const params = new URLSearchParams(rawUrl.includes('?') ? rawUrl.slice(rawUrl.indexOf('?') + 1) : '')
  const routeAction = params.get('action') || params.get('route') || ''
  const route = `${routePath}${routeAction ? `:${routeAction}` : ''}`.slice(0, 180)
  const method = String(req.method || 'GET').toUpperCase()
  const sensitive = options.sensitive ?? (method !== 'GET' && SENSITIVE_WRITE_ROUTE.test(route))
  const limit = Number(options.limit || (sensitive ? 10 : method === 'GET' ? 120 : 30))
  const windowMs = Number(options.windowMs || RATE_WINDOW_MS)
  const now = Date.now()
  const key = createHash('sha256').update(`${uid}|${method}|${route}`).digest('hex')
  const ref = db.collection(RATE_LIMIT_COLLECTION).doc(key)
  await db.runTransaction(async tx => {
    const snap = await tx.get(ref)
    const data = snap.exists ? snap.data() || {} : {}
    const start = Number(data.windowStart || 0)
    const count = start > 0 && now - start < windowMs ? Number(data.count || 0) : 0
    if (count >= limit) {
      const err = new Error('Too many requests. Please wait a minute and try again.')
      err.statusCode = 429
      err.retryAfter = Math.max(1, Math.ceil((windowMs - (now - start)) / 1000))
      throw err
    }
    tx.set(ref, { windowStart: count ? start : now, count: count + 1, updatedAt: now, route, method })
  })
}

export async function requireAppCheck(req) {
  // Enforcement is controlled by an explicit server-side environment variable.
  // Never silently accept a missing/invalid token once enforcement is enabled.
  if (process.env.FIREBASE_APPCHECK_ENFORCED !== 'true') return null
  const token = req.headers['x-firebase-appcheck']
  if (!token) {
    const err = new Error('App Check required')
    err.statusCode = 401
    throw err
  }
  try { return await appCheck.verifyToken(token) }
  catch {
    const err = new Error('Invalid App Check token')
    err.statusCode = 401
    throw err
  }
}

// Verifies the caller's Firebase ID token (sent as "Authorization: Bearer <token>"
// from the client) and returns their decoded token, or throws.
export async function requireAuth(req) {
  await requireAppCheck(req)
  const header = req.headers?.authorization || ''
  const token = typeof header === 'string' && header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token || token.length > 16384) {
    const err = new Error('Unauthenticated')
    err.statusCode = 401
    throw err
  }
  let decoded
  try {
    decoded = await auth.verifyIdToken(token)
  } catch (cause) {
    // A malformed or expired session is an authentication failure, not a
    // server outage. Keep infrastructure failures distinguishable from 401.
    const invalidSession = new Set([
      'auth/argument-error', 'auth/invalid-argument', 'auth/invalid-id-token',
      'auth/id-token-expired', 'auth/id-token-revoked',
      'auth/user-disabled', 'auth/user-not-found',
    ])
    if (!invalidSession.has(cause?.code)) throw cause
    const err = new Error('Invalid or expired session. Please sign in again.')
    err.statusCode = 401
    throw err
  }
  await enforceApiRateLimit(req, decoded.uid)
  return decoded
}

// Same as requireAuth, but also checks the caller's users/{uid} doc says role: 'owner'.
export function tenantPermissionEnabled(profile, permission) {
  if (!profile || profile.role !== 'tenant') return false
  const permissions = profile.tenantPermissions || {}
  if (permissions.rent === false && ['rentStatus', 'rentDetails', 'rentSubmit'].includes(permission)) return false
  return permissions[permission] !== false
}

export async function requireOwner(req) {
  const decoded = await requireAuth(req)
  const userDoc = await db.collection('users').doc(decoded.uid).get()
  if (userDoc.data()?.role !== 'owner') {
    const err = new Error('Owner access required')
    err.statusCode = 403
    throw err
  }
  return decoded
}

// Owner-level (admin OR co-owner) — used for most day-to-day owner actions.


export function ownerCanAccessProperty(profile, propertyId) {
  if (!profile || profile.disabled === true || !['owner', 'admin'].includes(profile.role)) return false
  if (profile.role === 'owner' && profile.appMode === 'dad-lite') return false
  if (profile.role === 'admin') return true
  if (!Object.prototype.hasOwnProperty.call(profile, 'propertyAccess')) return true
  const access = Array.isArray(profile.propertyAccess) ? profile.propertyAccess : []
  return access.includes('*') || access.includes(String(propertyId || 'default'))
}

export async function getHouseForOwnerAccess(uid, houseId) {
  const userSnap = await db.collection('users').doc(uid).get()
  const profile = userSnap.exists ? userSnap.data() : null
  const houseSnap = await db.collection('houses').doc(String(houseId || '')).get()
  if (!houseSnap.exists) return { profile, house: null, allowed: false }
  const house = houseSnap.data() || {}
  const propertyId = String(house.propertyId || 'default')
  return { profile, house, propertyId, allowed: ownerCanAccessProperty(profile, propertyId) }
}

export async function requireOwnerLevel(req) {
  const decoded = await requireAuth(req)
  const userDoc = await db.collection('users').doc(decoded.uid).get()
  const profile = userDoc.data() || {}
  const role = profile.role
  if (profile.disabled === true || (role !== 'owner' && role !== 'admin') || (role === 'owner' && profile.appMode === 'dad-lite')) {
    const err = new Error('Owner access required')
    err.statusCode = 403
    throw err
  }
  return decoded
}

export async function requireDadLite(req) {
  const decoded = await requireAuth(req)
  const userDoc = await db.collection('users').doc(decoded.uid).get()
  const profile = userDoc.data() || {}
  if (profile.disabled === true || profile.role !== 'owner' || profile.appMode !== 'dad-lite') {
    const err = new Error('Dad Lite access required')
    err.statusCode = 403
    throw err
  }
  return { decoded, profile }
}

// Admin-only (the super-owner) — used for managing other owner accounts.
export async function requireAdmin(req) {
  const decoded = await requireAuth(req)
  const userDoc = await db.collection('users').doc(decoded.uid).get()
  if (userDoc.data()?.role !== 'admin') {
    const err = new Error('Admin access required')
    err.statusCode = 403
    throw err
  }
  return decoded
}

