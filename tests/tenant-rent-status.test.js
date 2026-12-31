import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createTenantRentStatusHandler } from '../lib/tenantRentStatusHandler.js'

const month = '2026-12'
const house = { status: 'occupied', rentAmount: 5500, moveInDate: '2026-11-01', advanceAmount: 20000, ownerNotes: 'private' }
const primary = { role: 'tenant', houseId: 'A' }

function fixture({ user = primary, home = house, history = [], authenticated = true } = {}) {
  const reads = []
  const docs = items => ({ docs: items.map(item => ({ data: () => item })) })
  const db = {
    collection(name) {
      return {
        doc(id) {
          reads.push([name, id])
          return {
            get: async () => ({ exists: true, data: () => name === 'users' ? user : home }),
            collection(sub) { reads.push([name, id, sub]); return { get: async () => docs(history) } },
          }
        },
        where(key, operator, value) {
          reads.push([name, key, operator, value])
          return { get: async () => docs([{ month, status: 'approved', amount: 2000 }, { month, status: 'waiting_approval', amount: 1000 }]) }
        },
      }
    },
  }
  const handler = createTenantRentStatusHandler({
    db, currentMonth: () => month,
    requireAuth: async () => {
      if (!authenticated) throw Object.assign(new Error('Unauthenticated'), { statusCode: 401 })
      return { uid: 'synthetic-tenant' }
    },
  })
  return { reads, async call(body = {}, method = 'POST') {
    const result = { headers: {} }
    await handler({ method, body }, { setHeader(k, v) { result.headers[k] = v }, status(n) { result.status = n; return this }, json(data) { result.body = data } })
    return result
  } }
}

test('authenticated tenant gets a scoped and uncached balance; supplied house ID is ignored', async () => {
  const f = fixture()
  const result = await f.call({ month, houseId: 'OTHER' })
  assert.equal(result.status, 200)
  assert.equal(result.headers['Cache-Control'], 'private, no-store')
  assert.deepEqual(result.body.balance, { expected: 5500, collected: 2000, pending: 1000, outstanding: 3500 })
  assert.deepEqual(f.reads, [['users', 'synthetic-tenant'], ['houses', 'A'], ['rentPayments', 'houseId', '==', 'A']])
})

test('status-only tenants cannot request amounts, including house profile rent', async () => {
  const f = fixture({ user: { ...primary, tenantPermissions: { rentDetails: false } } })
  const result = await f.call({ month })
  assert.equal(result.body.status, 'waiting_approval')
  assert.equal('balance' in result.body, false)
  const profile = (await f.call({ action: 'house' })).body.house
  for (const key of ['rentAmount', 'advanceAmount', 'ownerNotes', 'pendingRentAmount']) assert.equal(key in profile, false)
})

test('unauthenticated, disabled, owner and rent-status-denied accounts are denied', async () => {
  const denied = [
    [fixture({ authenticated: false }), 401], [fixture({ user: { ...primary, disabled: true } }), 403],
    [fixture({ user: { ...primary, role: 'owner' } }), 403],
    [fixture({ user: { ...primary, tenantPermissions: { rent: false } } }), 403],
    [fixture({ user: { ...primary, tenantPermissions: { rentStatus: false } } }), 403],
  ]
  for (const [f, status] of denied) {
    assert.equal((await f.call()).status, status)
    assert.ok(!f.reads.some(read => read[0] === 'rentPayments'))
  }
})

test('invalid and future months never query rent payments', async () => {
  const f = fixture()
  for (const invalid of ['2026-13', '2026-12-01', '2027-01', {}, '']) assert.equal((await f.call({ month: invalid })).status, 400)
  assert.ok(!f.reads.some(read => read[0] === 'rentPayments'))
})

test('old tenancy receipts are not returned before move-in or during an ambiguous handover', async () => {
  const f = fixture({ home: { ...house, moveInDate: '2026-12-15' }, history: [{ moveInDate: '2026-01-01', movedOutAt: Date.parse('2026-12-10') }] })
  for (const [m, status] of [['2026-11', 'not_tracked'], ['2026-12', 'review']]) {
    const r = await f.call({ month: m })
    assert.equal(r.body.status, status)
    assert.ok(!('balance' in r.body))
  }
  assert.ok(!f.reads.some(read => read[0] === 'rentPayments'))
})
