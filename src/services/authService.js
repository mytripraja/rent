import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  linkWithCredential,
  sendPasswordResetEmail,
  PhoneAuthProvider,
} from 'firebase/auth'
import { doc, getDoc, setDoc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore'
import { auth, db, authedFetch, getAppCheckHeader } from './firebase'

// users/{uid} => { role: 'owner' | 'tenant', houseId?: string, name, email }

export function watchAuthState(callback) {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) {
      callback(null)
      return
    }
    const profile = await getUserProfile(firebaseUser.uid).catch(() => null)
    if (auth.currentUser?.uid !== firebaseUser.uid) return
    callback({ uid: firebaseUser.uid, email: firebaseUser.email, ...profile })
  })
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid))
  return snap.exists() ? snap.data() : null
}

export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  await resetLoginGuard(email).catch(() => {})
  return cred.user
}

async function loginGuard(identifier, mode) {
  try {
    const res = await fetch('/api/resolve-customer-id', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(await getAppCheckHeader()) },
      body: JSON.stringify({ action: 'guard', identifier, mode }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) return { locked: false, remaining: 3 }
    return data
  } catch {
    return { locked: false, remaining: 3 }
  }
}

export async function getLoginGuard(identifier) {
  return loginGuard(identifier, 'status')
}

export async function recordFailedLogin(identifier) {
  return loginGuard(identifier, 'failed')
}

export async function resetLoginGuard(identifier) {
  const idToken = auth.currentUser ? await auth.currentUser.getIdToken() : null
  if (!idToken) return null
  try {
    const res = await fetch('/api/resolve-customer-id', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(await getAppCheckHeader()), Authorization: `Bearer ${idToken}` },
      body: JSON.stringify({ action: 'guard', identifier, mode: 'reset' }),
    })
    return await res.json().catch(() => ({}))
  } catch {
    return null
  }
}

export function isWrongPasswordError(err) {
  return ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-login-credentials'].includes(err?.code)
}

// Login by Customer ID: resolve the linked email through the server-side lookup
// endpoint, then sign in normally with that email + the password they type.
export async function loginWithCustomerId(customerId, password) {
  const { email } = await fetch('/api/resolve-customer-id', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(await getAppCheckHeader()) },
    body: JSON.stringify({ customerId: customerId.trim().toUpperCase() }),
  }).then(async (res) => {
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || 'No account found for that Customer ID.')
    return data
  })
  if (!email) {
    throw new Error('No account found for that Customer ID.')
  }
  return login(email, password)
}

function isLikelyInAppBrowser() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  // Capacitor/WebView-style browsers often block popups; redirect is safer there.
  return /wv|Capacitor|; wv\)/i.test(ua) || (/Android/i.test(ua) && !/Chrome/i.test(ua))
}

// Google sign-in. Uses a popup on normal browsers, falls back to redirect on
// mobile/in-app webviews (relevant since you package some apps with Capacitor).
export async function loginWithGoogle() {
  const provider = new GoogleAuthProvider()
  provider.setCustomParameters({ prompt: 'select_account' })

  if (isLikelyInAppBrowser()) {
    await signInWithRedirect(auth, provider)
    return null // result is picked up by handleGoogleRedirectResult() on next load
  }

  try {
    const cred = await signInWithPopup(auth, provider)
    return cred.user
  } catch (err) {
    if (err.code === 'auth/popup-blocked' || err.code === 'auth/cancelled-popup-request') {
      await signInWithRedirect(auth, provider)
      return null
    }
    if (err.code === 'auth/account-exists-with-different-credential') {
      // This Google email already has an email/password account (created by the owner).
      // Ask them to sign in with that password once, then we link Google to it below.
      throw new Error(
        'This email already has a password login. Sign in with your email and password once, then link Google from your profile.'
      )
    }
    throw err
  }
}

// Call once on app load to finish a redirect-based Google sign-in.
export async function handleGoogleRedirectResult() {
  const result = await getRedirectResult(auth)
  return result ? result.user : null
}

// Lets an already-logged-in tenant attach Google as an additional way to sign
// into the same account the owner created for them.
export async function linkGoogleToCurrentAccount() {
  const provider = new GoogleAuthProvider()
  const cred = await signInWithPopup(auth, provider).catch(() => null)
  if (!cred) return
  await linkWithCredential(auth.currentUser, GoogleAuthProvider.credentialFromResult(cred))
}

export async function logout() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('rm:sign-out'))
  await signOut(auth)
}

// Owner uses this to create the tenant's identity record when a house is booked.
// Email and password are optional; login is linked later from the tenant profile.

// Tenant never self-registers.
// Delegates to a Vercel serverless function (Admin SDK) so creating the
// account doesn't hijack the owner's own signed-in session — the client
// SDK's createUserWithEmailAndPassword would otherwise switch you to the
// new tenant. Also mints (or reuses, if this Aadhaar already has one) a
// bank-style unique Customer ID that stays with the person across every
// house they ever rent.
export async function createTenantAccount({ email, name, houseId, phone, aadhaarNumber }) {
  return authedFetch('/api/create-tenant', { email, name, houseId, phone, aadhaarNumber })
  // returns { uid, customerId }
}

// ---- Bootstrap only ----
// Creates the very first account (you, the super-admin) before anyone else
// exists to grant access via the admin API. Run this once (e.g. from the
// browser console on the login page) when setting up a brand-new project.
// Every owner added after this should go through createOwnerAccountAdmin()
// instead, which goes through you (the admin) rather than self-registering.
export async function createOwnerAccount({ email, password, name }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  await setDoc(doc(db, 'users', cred.user.uid), {
    role: 'admin',
    name,
    email,
    profilePhotoUrl: null,
    createdAt: Date.now(),
  })
  return cred.user
}

// ---- Multi-owner management (admin only) ----
// Adds a co-owner (dad, brother, mom, etc). They get the same day-to-day
// access as you except managing other owner accounts. Runs server-side so
// creating their login doesn't hijack your own session.
export async function createOwnerAccountAdmin({ email, password, name, phone, appMode = null, propertyAccess = ['*'] }) {
  return authedFetch('/api/create-owner', { email, password, name, phone, appMode, propertyAccess })
}

export async function setOwnerAppMode(uid, appMode) {
  await updateDoc(doc(db, 'users', uid), { appMode: appMode || null })
}

export async function deleteOwnerAccount(uid) {
  return authedFetch('/api/delete-owner', { uid })
}

export async function listAdminUsers() {
  return authedFetch('/api/update-tenant-contact', { action: 'admin-list-users' })
}

export async function setAdminUserDisabled(uid, disabled) {
  return authedFetch('/api/update-tenant-contact', { action: 'admin-set-disabled', uid, disabled })
}

export async function revokeAdminUserSessions(uid) {
  return authedFetch('/api/update-tenant-contact', { action: 'admin-revoke-sessions', uid })
}

export async function sendAdminPasswordReset(uid) {
  return authedFetch('/api/update-tenant-contact', { action: 'admin-send-password-reset', uid })
}

export async function listOwners() {
  const snap = await getDocs(
    query(collection(db, 'users'), where('role', 'in', ['owner', 'admin']))
  )
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }))
}

// ---- Profile self-editing ----
// Anyone (owner-level or tenant) can update their own name/phone/photo directly
// — the Firestore rule only allows those three fields to be self-edited, never role/houseId.
export async function updateOwnProfile({ uid, name, phone, profilePhotoUrl, preferredLanguage }) {
  const updates = {}
  if (name !== undefined) updates.name = name
  if (phone !== undefined) updates.phone = phone
  if (profilePhotoUrl !== undefined) updates.profilePhotoUrl = profilePhotoUrl
  if (preferredLanguage !== undefined) updates.preferredLanguage = preferredLanguage
  await updateDoc(doc(db, 'users', uid), updates)
}

// ---- Editing a tenant's contact info (owner-level) ----
// Email changes have to go through the Admin SDK (a client can't change
// another user's Firebase Auth email), so this hits /api rather than
// writing Firestore directly.
export async function updateTenantContact({ tenantUid, houseId, newEmail, newPhone, newName, moveInDate, moveInDateApproximate, ebNumber, newRentAmount }) {
  return authedFetch('/api/update-tenant-contact', { tenantUid, houseId, newEmail, newPhone, newName, moveInDate, moveInDateApproximate, ebNumber, newRentAmount })
}

export async function sendTenantLoginSetup({ tenantUid, houseId }) {
  return authedFetch('/api/update-tenant-contact', { action: 'tenant-send-login-setup', tenantUid, houseId })
}

export async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email)
}

// ---- Phone verification (NOT currently wired to any UI — see below) ----
// Since September 2024, Firebase phone/SMS authentication requires the paid
// Blaze plan with a billing account attached — this is not a free-tier quota
// that runs out, billing is required from the very first SMS sent. That
// directly conflicts with this project's whole approach of staying on
// Firebase's free Spark plan (see the Cloudinary/Vercel-functions migration
// elsewhere in this codebase, which exists specifically to avoid Firebase
// billing). These two functions are left here in case a future update
// decides the SMS cost is worth it, but nothing in the UI currently calls
// them, and nothing should until that's a deliberate, informed decision —
// wiring them up silently would break the first time someone tries it with
// a "billing not enabled" error, or worse, quietly enable per-SMS charges.
export async function verifyPhoneNumber(phoneNumber, recaptchaVerifier) {
  const provider = new PhoneAuthProvider(auth)
  const verificationId = await provider.verifyPhoneNumber(phoneNumber, recaptchaVerifier)
  return verificationId
}

export async function confirmOTP(verificationId, otp) {
  const credential = PhoneAuthProvider.credential(verificationId, otp)
  await linkWithCredential(auth.currentUser, credential)
}

export async function sensitiveKeyAction(action, payload = {}) {
  return authedFetch('/api/rental?route=sensitive-key', { action, ...payload })
}

export async function correctRentPaymentSecure({ paymentId, criticalKey, reason, replacementAmount }) {
  return authedFetch('/api/rental?route=correct-rent-payment', { paymentId, criticalKey, reason, replacementAmount })
}
