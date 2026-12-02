import { collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'
import { listHouses } from './houseService'
import { currentMonthStr, listRentHistory } from './rentService'
import { activeInMonth } from '../utils/rentPeriod'

export async function loadOwnerRentLedger(houses) {
  const propertyHouses = houses ?? await listHouses()
  return Promise.all(propertyHouses.map(async house => {
    const [history, payments] = await Promise.all([getDocs(collection(db, 'houses', house.id, 'history')), listRentHistory(house.id)])
    return { ...house, history: history.docs.map(entry => entry.data()), payments }
  }))
}

export function summarizeOwnerRent(houses, month) {
  const current = month === currentMonthStr()
  const rows = houses.map(house => {
    const tenancy = house.history
      .filter(entry => entry.month == null && activeInMonth(entry, month))
      .sort((a, b) => Number(b.movedInAt || 0) - Number(a.movedInAt || 0))[0]
    const tracked = !house.rentTrackingStartMonth || month >= house.rentTrackingStartMonth
    const occupied = house.status === 'occupied'
    const currentTenancy = occupied && (!tenancy || !tenancy.movedOutAt)
    const knownMoveInMonth = typeof house.moveInDate === 'string' ? house.moveInDate.slice(0, 7) : null
    const changes = (house.rentIncreaseHistory || []).filter(change => change.effectiveMonth)
      .sort((a, b) => b.effectiveMonth.localeCompare(a.effectiveMonth))
    const reached = changes.find(change => change.effectiveMonth <= month)
    const future = changes.filter(change => change.effectiveMonth > month).at(-1)
    const currentTenantRent = current && occupied ? house.rentAmount : null
    const historicRent = currentTenancy && (tenancy || (knownMoveInMonth && knownMoveInMonth <= month))
      ? reached?.toAmount ?? future?.fromAmount ?? tenancy?.rentAmount ?? house.rentAmount
      : tenancy?.rentAmount
    const expected = tracked ? Number(currentTenantRent ?? historicRent) || 0 : 0
    const payments = house.payments.filter(payment => payment.month === month)
    const approved = payments.filter(payment => payment.status === 'approved')
    const awaiting = payments.filter(payment => payment.status === 'waiting_approval')
    const collected = approved.reduce((total, payment) => total + (Number(payment.amount) || 0), 0)
    const pending = awaiting.reduce((total, payment) => total + (Number(payment.amount) || 0), 0)
    return {
      id: house.id,
      door: house.internalDoorNumber || house.govtDoorNumber || house.id,
      tenant: tenancy?.name || (current && house.status === 'occupied' ? house.tenantName : null),
      expected, collected, pending, awaiting,
      outstanding: Math.max(0, expected - collected),
      status: awaiting.length ? 'Pending Approval' : !tracked ? 'Not tracked' : expected > collected ? 'Unpaid' : approved.length ? 'Paid' : occupied ? 'No rent due' : 'Vacant',
      date: approved[0]?.approvedAt || approved[0]?.dateSent || null,
    }
  })
  const expected = rows.reduce((total, row) => total + row.expected, 0)
  const received = rows.reduce((total, row) => total + row.collected, 0)
  return {
    rows, expected, received,
    pending: rows.reduce((total, row) => total + row.pending, 0),
    submissions: rows.reduce((total, row) => total + row.awaiting.length, 0),
    outstanding: rows.reduce((total, row) => total + row.outstanding, 0),
    rate: expected ? Math.round(received / expected * 100) : null,
  }
}
