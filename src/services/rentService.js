import {
  collection,
  addDoc,
  doc,
  getDocs,
  query,
  where,
} from 'firebase/firestore'
import { db, authedFetch } from './firebase'
import { getActivePropertyId } from './configService'
import { uploadPrivate } from './cloudinaryService'
import { cachedRequest, invalidateCache } from './performanceCache'

const paymentsRef = collection(db, 'rentPayments')

function generateApplicationNumber() {
  // Human-readable tracking reference, similar in spirit to an ARN.
  // The timestamp plus random suffix makes accidental collisions highly unlikely.
  const now = new Date()
  const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`
  const rand = Math.floor(100000 + Math.random() * 900000)
  return `RENT-ARN-${date}-${rand}`
}

// mode: 'upi' | 'bank' | 'cash' | 'neighbor'
// recordedBy: { uid, name } of whoever is filling this in — the tenant themself,
// or the owner/co-owner if this is a manual entry (uploadedByOwner: true).
export async function submitRentPayment({
  houseId,
  tenantId,
  month, // e.g. '2026-08'
  amount,
  dateSent,
  mode,
  cashReceivedBy, // deepu | rajavel | siva | hemalathe | others
  paidBy = '',
  notes = '',
  neighborHouseId, // if mode === 'neighbor'
  proofFile,
  uploadedByOwner = false,
  recordedBy,
  returnDetails = false,
}) {
  let proofUrl = null
  let proofPublicId = null
  let proofResourceType = null
  if (proofFile) {
    const uploaded = await uploadPrivate(proofFile, `rent-proofs/${houseId}`)
    proofUrl = null
    proofPublicId = uploaded.publicId
    proofResourceType = uploaded.resourceType
  }

  const applicationNumber = generateApplicationNumber()

  const paymentRef = await addDoc(paymentsRef, {
    houseId,
    tenantId,
    month,
    amount,
    dateSent,
    mode,
    cashReceivedBy: mode === 'cash' ? cashReceivedBy : null,
    paidBy: String(paidBy || '').trim(),
    notes: String(notes || '').trim(),
    neighborHouseId: mode === 'neighbor' ? neighborHouseId : null,
    neighborCollectedBy: null, // owner fills this in on approval if mode === neighbor
    proofUrl,
    proofPublicId: proofPublicId || null,
    proofResourceType: proofResourceType || null,
    applicationNumber,
    status: 'waiting_approval', // waiting_approval | approved | rejected
    uploadedByOwner,
    recordedBy: recordedBy || null,
    rejectionReason: null,
    submittedAt: Date.now(),
    approvedAt: null,
    actionedBy: null,
  })

  invalidateRentApprovalCache()
  return returnDetails ? { applicationNumber, paymentId: paymentRef.id } : applicationNumber
}

export async function listRentPaymentsForMonth(month) {
  const snap = await getDocs(query(paymentsRef, where('month', '==', month)))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

// Read payments one house at a time. Firestore rules validate each payment
// against its house/property access; a multi-house `in` query can fail rules
// evaluation even when every house shown in the UI is accessible to the owner.
// These queries remain scoped to known house IDs and never enumerate all payments.
export async function listRentPaymentsForHouses(houseIds = []) {
  const ids = [...new Set((houseIds || []).filter(Boolean))]
  if (!ids.length) return []
  const snapshots = await Promise.all(
    ids.map((houseId) => getDocs(query(paymentsRef, where('houseId', '==', houseId))))
  )
  const seen = new Map()
  snapshots.forEach((snap) => snap.docs.forEach((d) => seen.set(d.id, { id: d.id, ...d.data() })))
  return [...seen.values()]
}

export async function listPendingApprovals(houseIds = []) {
  const ids = [...new Set((houseIds || []).filter(Boolean))]
  if (!ids.length) return []
  const propertyId = getActivePropertyId() || 'default'
  const cacheKey = `rent-approvals:${propertyId}:${ids.slice().sort().join(',')}`
  return cachedRequest(cacheKey, async () => {
    try {
      const result = await authedFetch('/api/rental?route=pending-rent-approvals', {
        propertyId,
        houseIds: ids,
      })
      return (result.payments || []).sort((a, b) => Number(b.submittedAt || 0) - Number(a.submittedAt || 0))
    } catch (serverError) {
      console.warn('Secure rent approval API unavailable; using Firestore fallback:', serverError?.message || serverError)
      const snapshots = await Promise.all(ids.map(houseId => getDocs(query(paymentsRef, where('houseId', '==', houseId)))))
      const seen = new Map()
      snapshots.forEach((snap) => snap.docs.forEach((d) => {
        const data = d.data()
        if (data.status === 'waiting_approval') seen.set(d.id, { id: d.id, ...data })
      }))
      return [...seen.values()].sort((a, b) => Number(b.submittedAt || 0) - Number(a.submittedAt || 0))
    }
  }, 8000)
}

export function invalidateRentApprovalCache() {
  invalidateCache('rent-approvals:')
}

export async function getTenantRentStatus(month) {
  return authedFetch('/api/tenant-rent-status', { month })
}

export async function listRentHistory(houseId) {
  const snap = await getDocs(query(paymentsRef, where('houseId', '==', houseId)))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => Number(b.submittedAt || 0) - Number(a.submittedAt || 0))
}

export async function approvePayment(paymentId, { neighborCollectedBy } = {}) {
  const result = await authedFetch('/api/rental?route=rent-decision', { paymentId, decision: 'approved', neighborCollectedBy })
  invalidateRentApprovalCache()
  invalidateCache('analytics:')
  return result
}

export async function rejectPayment(paymentId, reason) {
  const result = await authedFetch('/api/rental?route=rent-decision', { paymentId, decision: 'rejected', reason })
  invalidateRentApprovalCache()
  invalidateCache('analytics:')
  return result
}

// Given a house + list of already-submitted months, figure out current-month status
// for the dashboard badge: 'paid' | 'waiting_approval' | 'not_paid'
export function resolveMonthStatus(payments, month) {
  const forMonth = payments.filter((p) => p.month === month)
  if (forMonth.some((p) => p.status === 'approved')) return 'paid'
  if (forMonth.some((p) => p.status === 'waiting_approval')) return 'waiting_approval'
  return 'not_paid'
}

function shiftMonth(monthStr, delta) {
  const [y, m] = monthStr.split('-').map(Number)
  const d = new Date(y, m - 1 + delta, 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function currentMonthStr() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

// Counts consecutive months (walking backward from the current month) that
// don't have an approved payment, stopping at the first approved month found
// or after 12 months (whichever comes first) — used for the "Rent Pending"
// tenant list, which shows how many months behind someone is.
export function countMonthsPending(payments, startMonth = null) {
  let count = 0
  let month = currentMonthStr()
  for (let i = 0; i < 12; i++) {
    if (startMonth && month < startMonth) break
    const status = resolveMonthStatus(payments, month)
    if (status === 'approved' || status === 'paid') break
    if (status === 'not_paid') count++
    month = shiftMonth(month, -1)
  }
  return count
}

export async function getMonthlyPaymentTotal(houseId, month) {
  // Query only by houseId and filter month/status locally. This avoids another
  // composite-index dependency while keeping the read tightly scoped to one house.
  const snap = await getDocs(query(paymentsRef, where('houseId', '==', houseId)))
  return snap.docs.reduce((total, doc) => {
    const data = doc.data()
    if (data.month !== month || data.status !== 'approved') return total
    return total + (Number(data.amount) || 0)
  }, 0)
}

export function calculateLateFee(rentAmount, dueDate, paymentDate, config) {
  const { lateFeeType, lateFeeAmount, lateFeeGraceDays } = config
  const due = new Date(dueDate)
  const paid = new Date(paymentDate)
  
  // Calculate difference in days
  const diffTime = Math.max(0, paid.getTime() - due.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays <= lateFeeGraceDays) {
    return 0
  }
  
  if (lateFeeType === 'flat') {
    return lateFeeAmount
  } else if (lateFeeType === 'per_day') {
    // Subtract grace days? Usually grace days just mean no fee if within grace, otherwise fee from day 1 or day after grace?
    // Let's charge for all late days if they missed the grace period.
    return diffDays * lateFeeAmount
  }
  
  return 0
}

