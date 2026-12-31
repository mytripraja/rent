// Shared, read-only rent ledger arithmetic. Amounts are summed in integer paise.
// Approved receipts never offset another home's balance or another month's rent.
export const isRentMonth = value => typeof value === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(value)

export function indiaMonth(value) {
  if (arguments.length === 0) value = new Date()
  if (value == null || value === '') return null
  if (isRentMonth(value)) return value
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return isRentMonth(value.slice(0, 7)) ? value.slice(0, 7) : null
  }
  const date = new Date(typeof value?.toMillis === 'function' ? value.toMillis() : value)
  if (Number.isNaN(date.getTime())) return null
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit' }).formatToParts(date)
  return parts.find(p => p.type === 'year').value + '-' + parts.find(p => p.type === 'month').value
}

export function moveInMonth(house) {
  return indiaMonth(house.moveInDate) || indiaMonth(house.movedInAt)
}

export function shiftRentMonth(month, delta) {
  const [year, number] = month.split('-').map(Number)
  return new Date(Date.UTC(year, number - 1 + delta, 1)).toISOString().slice(0, 7)
}

const paise = value => {
  const amount = Math.round(Number(value) * 100)
  return Number.isSafeInteger(amount) && amount > 0 ? amount : 0
}
const rupees = value => value / 100
export const sumMoney = values => rupees(values.reduce((total, value) => total + paise(value), 0))

export function activeInMonth(entry, month) {
  const start = moveInMonth(entry)
  const end = indiaMonth(entry.movedOutAt)
  return !!start && start <= month && (!end || end >= month)
}

export function effectiveRent(house, month, start = moveInMonth(house), fallback = house.rentAmount) {
  // Only applied revisions are part of the ledger. Announced/unapplied rent is not due.
  const changes = (Array.isArray(house.rentIncreaseHistory) ? house.rentIncreaseHistory : [])
    .filter(change => isRentMonth(change.effectiveMonth) && (!start || change.effectiveMonth >= start))
    .sort((a, b) => a.effectiveMonth.localeCompare(b.effectiveMonth) || (Number(a.recordedAt || 0) - Number(b.recordedAt || 0)))
  const reached = changes.filter(change => change.effectiveMonth <= month).at(-1)
  const future = changes.find(change => change.effectiveMonth > month)
  return rupees(paise(reached?.toAmount ?? future?.fromAmount ?? fallback))
}

export function rentMonthBalance(payments, month, { expected = 0, tracked = true, vacant = false } = {}) {
  const entries = (payments || []).filter(payment => payment.month === month)
  const approved = entries.filter(payment => payment.status === 'approved')
  const awaiting = entries.filter(payment => payment.status === 'waiting_approval')
  const due = tracked ? paise(expected) : 0
  const collected = approved.reduce((total, payment) => total + paise(payment.amount), 0)
  const pending = awaiting.reduce((total, payment) => total + paise(payment.amount), 0)
  const outstanding = Math.max(0, due - collected)
  const excess = Math.max(0, collected - due)
  const status = !tracked ? 'not_tracked'
    : due > 0 && !outstanding ? 'paid'
    : awaiting.length ? 'waiting_approval'
    : due > 0 && collected > 0 ? 'partial'
    : due > 0 ? (entries.some(payment => payment.status === 'rejected') ? 'rejected' : 'not_paid')
    : vacant ? 'vacant' : 'no_due'
  return { expected: rupees(due), collected: rupees(collected), pending: rupees(pending), outstanding: rupees(outstanding), excess: rupees(excess), status, awaiting, approved }
}

export function currentHouseBalance(house, payments, month, now = indiaMonth()) {
  const start = moveInMonth(house)
  const tracked = (!isRentMonth(house.rentTrackingStartMonth) || month >= house.rentTrackingStartMonth) && (!start || month >= start)
  const occupied = house.status === 'occupied' && (start ? month >= start : month === now)
  return rentMonthBalance(payments, month, { expected: occupied ? effectiveRent(house, month, start) : 0, tracked, vacant: !occupied })
}

export function recentHouseBalances(house, payments, now = indiaMonth()) {
  // Without a known move-in date, do not invent old rent debts.
  const start = moveInMonth(house) || now
  const balances = []
  for (let i = 0; i < 12; i++) {
    const month = shiftRentMonth(now, -i)
    if (month < start) break
    balances.push({ month, ...currentHouseBalance(house, payments, month, now) })
  }
  return { monthsPending: balances.filter(balance => balance.outstanding > 0).length, outstanding: sumMoney(balances.map(balance => balance.outstanding)) }
}

// Keep permissions in the server response; restricted sub-accounts receive only status.
export function tenantBalanceResponse(user, house, payments, month, now = indiaMonth(), needsReview = false) {
  if (user.role !== 'tenant' || user.disabled === true) return null
  if (user.tenantPermissions?.rent === false || user.tenantPermissions?.rentStatus === false) return null
  const balance = currentHouseBalance(house, payments, month, now)
  const trackingEnabled = balance.status !== 'not_tracked'
  const canSeeDetails = user.tenantPermissions?.rentDetails !== false && trackingEnabled && balance.status !== 'vacant' && !needsReview
  const { expected, collected, pending, outstanding } = balance
  return { month, status: needsReview && trackingEnabled ? 'review' : balance.status, trackingStartMonth: house.rentTrackingStartMonth || null, trackingEnabled,
    ...(canSeeDetails ? { balance: { expected, collected, pending, outstanding } } : {}) }
}
