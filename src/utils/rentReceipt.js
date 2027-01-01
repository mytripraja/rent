const safe = (value, max = 240) => String(value ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max)
const unavailable = 'Not recorded'
const methods = { upi: 'UPI', bank: 'Bank transfer', bank_transfer: 'Bank transfer', cash: 'Cash', neighbor: 'Via neighbor' }
const inr = amount => Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function dateLabel(value) {
  if (value == null || value === '' || value === 0) return unavailable
  if (typeof value?.toMillis === 'function') value = value.toMillis()
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const date = new Date(value + 'T00:00:00Z')
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value.split('-').reverse().join('/') : unavailable
  }
  const date = new Date(value)
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' }) : unavailable
}

export function buildReceipt(payment, house, config) {
  if (!payment || payment.status !== 'approved' || !Number.isFinite(Number(payment.amount)) || Number(payment.amount) <= 0) return null
  const reference = safe(payment.applicationNumber || payment.id, 300)
  if (!reference) return null
  const propertyId = String(house?.propertyId || payment.propertyId || 'default')
  const property = config?.properties?.find?.(item => String(item.id) === propertyId)
  const name = safe(property?.name || (propertyId === 'default' ? config?.apartmentName : '') || 'Rental Manager')
  const address = safe(property?.address || (propertyId === 'default' ? config?.apartmentAddress : ''), 300)
  const recordedBy = safe(payment.recordedBy?.name)
  const payer = safe(payment.paidBy) || unavailable
  const collector = safe(payment.neighborCollectedBy || payment.cashReceivedBy) || unavailable
  return {
    name, address, reference, amount: inr(payment.amount),
    rows: [
      ['House', safe(house?.internalDoorNumber || payment.houseId) || unavailable],
      ['Rent month', safe(payment.month) || unavailable],
      ['Payment date', dateLabel(payment.dateSent)],
      ['Approved on', dateLabel(payment.approvedAt ?? payment.actionedAt)],
      ['Payment method', methods[payment.mode] || safe(payment.mode) || unavailable],
      ['Paid by (as recorded)', payer],
      ['Received by (as recorded)', collector],
      ['Recorded by', recordedBy || unavailable],
      ['Approved by', safe(payment.actionedBy?.name) || unavailable],
    ],
    note: 'This receipt acknowledges one approved payment only. It does not confirm that the full month’s rent has been paid. A later correction may invalidate it.',
  }
}

export const receiptFilename = receipt => 'rent-receipt-' + receipt.reference.replace(/[^A-Za-z0-9_-]+/g, '-').slice(0, 100) + '.pdf'
