import { collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'
import { listHouses } from './houseService'
import { currentMonthStr, listRentHistory } from './rentService'
import { activeInMonth, effectiveRent, moveInMonth, rentMonthBalance, sumMoney, isRentMonth } from '../../lib/rentBalance.js'

export async function loadOwnerRentLedger(houses) {
  const propertyHouses = houses ?? await listHouses()
  return Promise.all(propertyHouses.map(async house => {
    const [history, payments] = await Promise.all([getDocs(collection(db, 'houses', house.id, 'history')), listRentHistory(house.id)])
    return { ...house, history: history.docs.map(entry => entry.data()), payments }
  }))
}

const LABELS = { paid: 'Paid', waiting_approval: 'Pending Approval', partial: 'Partially paid', not_paid: 'Unpaid', rejected: 'Unpaid', not_tracked: 'Not tracked', vacant: 'Vacant', no_due: 'No rent due' }

export function summarizeOwnerRent(houses, month) {
  const current = month === currentMonthStr()
  const rows = houses.map(house => {
    const tenancies = (house.history || [])
      .filter(entry => entry.month == null && activeInMonth(entry, month))
      .sort((a, b) => moveInMonth(b).localeCompare(moveInMonth(a)) || Number(b.movedInAt || 0) - Number(a.movedInAt || 0))
    const tenancy = tenancies[0]
    const occupied = house.status === 'occupied'
    const start = moveInMonth(house)
    const currentTenancy = occupied && (!start || start <= month) && (!tenancy || !tenancy.movedOutAt)
      && (current || !!tenancy || !!start)
    const tracked = !isRentMonth(house.rentTrackingStartMonth) || month >= house.rentTrackingStartMonth
    const expected = currentTenancy ? effectiveRent(house, month, start || moveInMonth(tenancy || {}), house.rentAmount ?? tenancy?.rentAmount)
      : tenancy?.rentAmount ?? 0
    const { status, approved, ...balance } = rentMonthBalance(house.payments, month, { tracked, expected, vacant: !currentTenancy && !tenancy })
    return {
      id: house.id, door: house.internalDoorNumber || house.govtDoorNumber || house.id,
      tenant: tenancy?.name || (currentTenancy ? house.tenantName : null),
      ...balance, status: LABELS[status], statusCode: status,
      needsReview: tenancies.length > 1,
      date: approved[0]?.approvedAt || approved[0]?.dateSent || null,
    }
  })
  const expected = sumMoney(rows.map(row => row.expected))
  const received = sumMoney(rows.map(row => row.collected))
  const outstanding = sumMoney(rows.map(row => row.outstanding))
  return {
    rows, expected, received, outstanding,
    pending: sumMoney(rows.map(row => row.pending)),
    excess: sumMoney(rows.map(row => row.excess)),
    submissions: rows.reduce((total, row) => total + row.awaiting.length, 0),
    rate: expected ? Math.round((expected - outstanding) / expected * 100) : null,
  }
}
