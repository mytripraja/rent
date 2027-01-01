import { isRentMonth, moveInMonth } from './rentBalance.js'

// The owner ledger remains complete. Tenant history is restricted to the
// current household; unlinked legacy rows are shown only after known move-in.
export function scopedTenantRentHistory({ uid, user, house, linkedUsers, payments }) {
  if (user.role !== 'tenant' || user.disabled === true || user.tenantPermissions?.rent === false || user.tenantPermissions?.rentDetails === false || house.status !== 'occupied') return null
  const primary = house.currentTenantId || (user.accountType === 'sub' ? user.parentTenantId : uid)
  if (house.currentTenantId && uid !== primary && !(user.accountType === 'sub' && user.parentTenantId === primary)) return null
  const ids = new Set([uid, primary].filter(Boolean))
  for (const member of linkedUsers) {
    if (primary && member.role === 'tenant' && member.accountType === 'sub' && member.parentTenantId === primary && member.houseId === user.houseId) ids.add(member.id)
  }
  const start = moveInMonth(house)
  return payments.filter(p => {
    if (!isRentMonth(p.month)) return false
    if (p.tenantId) return ids.has(p.tenantId)
    // Missing identity is ambiguous in the move-in month, so leave those
    // rows in the owner ledger for manual review.
    return start && p.month > start
  }).map(p => ({
    id: p.id, houseId: p.houseId, month: p.month, amount: p.amount,
    status: p.status, mode: p.mode, dateSent: p.dateSent ?? null,
    approvedAt: p.approvedAt ?? p.actionedAt ?? null,
    applicationNumber: p.applicationNumber || null, paidBy: p.paidBy || '',
    recordedBy: p.recordedBy?.name ? { name: p.recordedBy.name } : null,
    actionedBy: p.actionedBy?.name ? { name: p.actionedBy.name } : null,
    cashReceivedBy: p.cashReceivedBy || null, neighborCollectedBy: p.neighborCollectedBy || null,
    uploadedByOwner: !!p.uploadedByOwner, entrySource: p.entrySource || null,
    rejectionReason: p.rejectionReason || null, submittedAt: p.submittedAt ?? null,
  })).sort((a,b) => Number(b.submittedAt || b.approvedAt || 0) - Number(a.submittedAt || a.approvedAt || 0))
}
