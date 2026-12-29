import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { cachedRequest, invalidateCache } from '../src/services/performanceCache.js'
import { decideRentPayment } from '../lib/rentDecision.js'

test('cache coalesces concurrent reads but invalidation detaches old pending reads', async () => {
  invalidateCache()
  let resolveOld
  let calls = 0
  const old = cachedRequest('rent:queue', () => { calls++; return new Promise(resolve => { resolveOld = resolve }) })
  const same = cachedRequest('rent:queue', () => { throw Error('Not expected') })
  await Promise.resolve()
  assert.equal(calls, 1)
  invalidateCache('rent:')
  assert.equal(await cachedRequest('rent:queue', () => 'fresh'), 'fresh')
  resolveOld('old')
  assert.equal(await old, 'old')
  assert.equal(await same, 'old')
  assert.equal(await cachedRequest('rent:queue', () => 'unexpected'), 'fresh')
})

test('failed load can be retried', async () => {
  invalidateCache()
  await assert.rejects(cachedRequest('houses', () => { throw Error('offline') }), /offline/)
  assert.equal(await cachedRequest('houses', () => 42), 42)
})

test('apartment UI does not wrap already-cached house helpers with identical keys', () => {
  const source = readFileSync(new URL('../src/modules/owner/ApartmentOperations.jsx', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /cachedRequest\([^\n]*\(\) => list(?:All)?Houses\(/)
})

test('tenant bills and CCTV are routed to deployed functions, without adding new functions', () => {
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)))
  const allow = readFileSync(new URL('../.vercelignore', import.meta.url), 'utf8').split(/\r?\n/).filter(line => line.startsWith('!api/'))
  assert.equal(allow.length, 12)
  for (const [source, destination] of [['/api/tenant-utility-bills','/api/rental?route=tenant-utility-bills'],['/api/get-cctv-signed-url','/api/media?action=cctv']]) {
    assert.equal(config.rewrites.find(r => r.source === source)?.destination, destination)
    assert.ok(allow.includes('!' + destination.slice(1).split('?')[0] + '.js'))
  }
})

function fakeDb(profile = { role: 'owner', propertyAccess: ['A'] }, payment = { houseId: 'h1', amount: 5500, month: '2026-12', tenantId: 'tenant', status: 'waiting_approval', mode: 'cash' }) {
  const records = new Map([['users/u1',profile],['houses/h1',{ propertyId: 'A', internalDoorNumber: 'G1' }],['rentPayments/p1',payment]])
  let seq = 0
  return {
    records,
    collection(name) { return { doc(id = 'auto-' + ++seq) { return name + '/' + id } } },
    async runTransaction(fn) {
      const writes = []
      const result = await fn({
        get: async key => ({ exists: records.has(key), data: () => records.get(key) }),
        create: (key, value) => writes.push({ key, value, create: true }),
        update: (key, value) => writes.push({ key, value: { ...records.get(key), ...value } }),
      })
      for (const w of writes) if (w.create && records.has(w.key)) throw new Error('already exists')
      for (const w of writes) records.set(w.key, w.value)
      return result
    },
  }
}
const ownerCanAccessProperty = (p, id) => p.role === 'admin' || (p.role === 'owner' && p.appMode !== 'dad-lite' && (!('propertyAccess' in p) || p.propertyAccess.includes(id) || p.propertyAccess.includes('*')))
const decide = (db, input) => decideRentPayment({ db, uid: 'u1', input: { paymentId: 'p1', ...input }, ownerCanAccessProperty, now: 123456789 })

test('approval writes linked balanced journal, notification, audit, and status', async () => {
  const db = fakeDb()
  await decide(db, { decision: 'approved' })
  assert.equal(db.records.get('rentPayments/p1').status, 'approved')
  const debit = db.records.get('accountingTransactions/RENT-p1-D')
  const credit = db.records.get('accountingTransactions/RENT-p1-C')
  assert.equal(debit.debit, credit.credit)
  assert.equal(debit.debit, 5500)
  assert.equal(debit.rentPaymentId, 'p1')
  assert.equal(credit.rentPaymentId, 'p1')
  assert.equal([...db.records.keys()].filter(k => k.startsWith('notifications/')).length, 1)
  assert.equal([...db.records.keys()].filter(k => k.startsWith('activityLog/')).length, 1)
  const count = db.records.size
  assert.equal((await decide(db, { decision: 'approved' })).alreadyDecided, true)
  assert.equal(db.records.size, count)
  await assert.rejects(decide(db, { decision: 'rejected', reason: 'test' }), /already changed/)
})

test('rejection records no income', async () => {
  const db = fakeDb()
  await decide(db, { decision: 'rejected', reason: 'incorrect reference' })
  assert.equal(db.records.get('rentPayments/p1').status, 'rejected')
  assert.equal([...db.records.keys()].filter(k => k.startsWith('accountingTransactions/')).length, 0)
})

test('restricted owners and Dad Lite cannot approve', async () => {
  for (const profile of [{role:'owner',propertyAccess:['B']},{role:'owner',appMode:'dad-lite',propertyAccess:['A']},{role:'tenant'}]) {
    const db = fakeDb(profile)
    await assert.rejects(decide(db, { decision: 'approved' }), { statusCode: 403 })
    assert.equal(db.records.get('rentPayments/p1').status, 'waiting_approval')
  }
})

test('neighbor payment requires collector; malformed amounts do not mutate state', async () => {
  const db = fakeDb(undefined, { houseId:'h1', amount:5000, status:'waiting_approval', mode:'neighbor' })
  await assert.rejects(decide(db, { decision: 'approved' }), { statusCode: 400 })
  assert.equal(db.records.get('rentPayments/p1').status, 'waiting_approval')
  await decide(db, { decision:'approved', neighborCollectedBy:'Owner' })
  assert.equal(db.records.get('rentPayments/p1').neighborCollectedBy, 'Owner')
  const bad = fakeDb(undefined,{houseId:'h1',amount:-5,status:'waiting_approval'})
  await assert.rejects(decide(bad,{decision:'approved'}), {statusCode:409})
  assert.equal(bad.records.size,3)
})

test('an accounting conflict leaves the payment undecided (transactional write set)', async () => {
  const db = fakeDb()
  db.records.set('accountingTransactions/RENT-p1-C', { legacy: true })
  await assert.rejects(decide(db, { decision: 'approved' }), /already exists/)
  assert.equal(db.records.get('rentPayments/p1').status, 'waiting_approval')
  assert.equal(db.records.has('accountingTransactions/RENT-p1-D'), false)
})
