import { test } from 'node:test'
import assert from 'node:assert/strict'
import { indiaMonth, moveInMonth, activeInMonth, effectiveRent, recentHouseBalances, rentMonthBalance } from '../lib/rentBalance.js'
import { rentReportCsv } from '../src/utils/rentReportCsv.js'

const month = '2026-12'
const house = { status: 'occupied', rentAmount: 5500, moveInDate: '2026-08-12', rentTrackingStartMonth: '2026-09' }
const payment = (amount, status = 'approved', m = month) => ({ amount, status, month: m })

test('part-payments, pending approvals and reversals are calculated separately', () => {
  const totals = rentMonthBalance([payment(2000), payment(500, 'waiting_approval'), payment(9999, 'rejected'), payment(10000, 'corrected'), payment(5000, 'approved', '2026-11')], month, { expected: 5500 })
  assert.deepEqual([totals.status, totals.collected, totals.pending, totals.outstanding], ['waiting_approval', 2000, 500, 3500])
  assert.equal(rentMonthBalance([payment(2000)], month, { expected: 5500 }).status, 'partial')
  assert.equal(rentMonthBalance([payment(5500), payment(100, 'waiting_approval')], month, { expected: 5500 }).status, 'paid')
  assert.equal(rentMonthBalance([payment(5500, 'rejected')], month, { expected: 5500 }).status, 'rejected')
})

test('overpayment is reported separately; decimal money does not create phantom balance', () => {
  const totals = rentMonthBalance([payment(0.1), payment(0.2), payment(-50), payment('invalid')], month, { expected: 0.3 })
  assert.deepEqual([totals.collected, totals.outstanding, totals.status], [0.3, 0, 'paid'])
  const excess = rentMonthBalance([payment(6000)], month, { expected: 5500 })
  assert.equal(excess.excess, 500)
})

test('pre-tracking receipts remain historical but create no system arrears', () => {
  const totals = rentMonthBalance([payment(2000)], month, { expected: 5500, tracked: false })
  assert.deepEqual([totals.status, totals.collected, totals.expected, totals.outstanding], ['not_tracked', 2000, 0, 0])
})

test('India month boundaries and explicit backdated move-in are respected', () => {
  assert.equal(indiaMonth(new Date('2026-11-30T18:29:59Z')), '2026-11')
  assert.equal(indiaMonth(new Date('2026-11-30T18:30:00Z')), '2026-12')
  assert.equal(indiaMonth(undefined), null)
  assert.equal(moveInMonth({ movedInAt: new Date('2024-02-01T01:00:00Z').getTime() }), '2024-02')
  assert.equal(activeInMonth({ moveInDate: '2026-04-01', movedInAt: Date.parse('2026-08-01'), movedOutAt: Date.parse('2026-06-02') }, '2026-05'), true)
  assert.equal(activeInMonth({ moveInDate: '2026-04-01', movedOutAt: Date.parse('2026-06-02') }, '2026-07'), false)
})

test('applied revisions respect effective month; unapplied announcement is not charged', () => {
  const h = { ...house, rentAmount: 6000, pendingRentAmount: 7000, pendingRentEffectiveMonth: '2027-01', rentIncreaseHistory: [{ effectiveMonth: '2026-11', fromAmount: 5500, toAmount: 6000 }] }
  assert.equal(effectiveRent(h, '2026-10'), 5500)
  assert.equal(effectiveRent(h, month), 6000)
  assert.equal(effectiveRent(h, '2027-01'), 6000)
})

test('older gaps and partial payments remain due after newer months are paid', () => {
  const balances = recentHouseBalances(house, [payment(5500), payment(1000, 'approved', '2026-11'), payment(5500, 'waiting_approval', '2026-10'), payment(5500, 'approved', '2026-09')], month)
  assert.deepEqual(balances, { monthsPending: 2, outstanding: 10000 })
  assert.deepEqual(recentHouseBalances({ status: 'occupied', rentAmount: 5000 }, [], month), { monthsPending: 1, outstanding: 5000 })
})

test('CSV protects text from spreadsheet formulas and preserves numeric rupee columns', () => {
  const csv = rentReportCsv(month, [{ door: '=1+1', tenant: '  +SUM(A2), தமிழ் "பெயர்"', expected: 5500, collected: 100.01, pending: 0, outstanding: 5399.99, excess: 0, status: 'Partially paid', needsReview: true }])
  assert.ok(csv.startsWith('\uFEFF'))
  assert.ok(csv.includes('"\'=1+1"'))
  assert.ok(csv.includes('"\'  +SUM(A2), தமிழ் ""பெயர்"""'))
  assert.ok(csv.includes('5500.00,100.01,0.00,5399.99,0.00'))
  assert.ok(csv.includes('review allocation'))
})
