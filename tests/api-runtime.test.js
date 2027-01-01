import { test } from 'node:test'
import assert from 'node:assert/strict'
import { generateKeyPairSync } from 'node:crypto'
import { readFileSync } from 'node:fs'

// Entire suite uses synthetic credentials and only calls routes which reject
// before any Firebase request. Never read or use a deployed service account.
const { privateKey } = generateKeyPairSync('rsa', {
  modulusLength: 2048,
  privateKeyEncoding: { format: 'pem', type: 'pkcs8' },
  publicKeyEncoding: { format: 'pem', type: 'spki' },
})
process.env.FIREBASE_SERVICE_ACCOUNT_KEY = JSON.stringify({
  project_id: 'demo-rental-manager',
  client_email: 'synthetic@demo-rental-manager.iam.gserviceaccount.com',
  private_key: privateKey,
})
delete process.env.FIREBASE_APPCHECK_ENFORCED
const { default: rental } = await import('../api/rental.js')
const { default: media } = await import('../api/media.js')

async function call(handler, method, query, headers = {}, body = {}) {
  const result = { headers: {} }
  const res = {
    status(n) { result.status = n; return this },
    setHeader(k, v) { result.headers[k.toLowerCase()] = v; return this },
    json(v) { result.body = v; return this },
    end() { return this },
  }
  await handler({ method, query, headers, body, url: '/api/test' }, res)
  return result
}

test('health route is public, minimal, uncached, and uses an existing function', async () => {
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
  assert.equal(config.rewrites.find(x => x.source === '/api/health').destination, '/api/rental?route=health')
  const health = await call(rental, 'GET', { route: 'health' })
  assert.equal(health.status, 200)
  assert.deepEqual(health.body, { status: 'ok' })
  assert.match(health.headers['cache-control'], /no-store/)
  assert.equal((await call(rental, 'HEAD', { route: 'health' })).status, 200)
  const invalid = await call(rental, 'POST', { route: 'health' })
  assert.equal(invalid.status, 405)
  assert.equal(invalid.headers.allow, 'GET, HEAD')
})

test('utility and CCTV routes load and reject unsupported methods', async () => {
  assert.equal((await call(rental, 'GET', { route: 'tenant-utility-bills' })).status, 405)
  assert.equal((await call(media, 'GET', { action: 'cctv' })).status, 405)
})

test('protected API routes reject missing sessions before accessing records', async () => {
  for (const route of ['tenant-utility-bills', 'rent-decision', 'owner-houses', 'owner-documents', 'pending-rent-approvals']) {
    const result = await call(rental, 'POST', { route })
    assert.equal(result.status, 401, route)
    assert.match(result.headers['cache-control'], /no-store/, route)
  }
  assert.equal((await call(media, 'POST', { action: 'cctv' })).status, 401)
})

test('incorrect and oversized bearer tokens are authentication failures, not an outage', async () => {
  for (const authorization of ['Bearer not-a-jwt', 'Bearer ' + 'x'.repeat(16385)]) {
    const result = await call(rental, 'POST', { route: 'rent-decision' }, { authorization })
    assert.equal(result.status, 401)
    assert.match(result.body.error, /session|Unauthenticated/i)
    assert.doesNotMatch(result.body.error, /not-a-jwt|private_key|Firebase Admin/)
  }
})

test('pending approval route declares POST, rejects GET with 405, and requires authentication on POST', async () => {
  const invalid = await call(rental, 'GET', { route: 'pending-rent-approvals' })
  assert.equal(invalid.status, 405)
  assert.equal(invalid.headers.allow, 'POST')
  assert.deepEqual(invalid.body, {error:'Method not allowed'})
  const unauthenticated = await call(rental, 'POST', { route: 'pending-rent-approvals' })
  assert.equal(unauthenticated.status, 401)
  assert.match(unauthenticated.headers['cache-control'], /no-store/)
})

const { default: dadLite } = await import('../api/dad-lite.js')
test('Lite API is POST-only, uncached, and both rent operations require a session', async()=>{
  const invalid = await call(dadLite,'GET',{})
  assert.equal(invalid.status,405)
  assert.equal(invalid.headers.allow,'POST')
  assert.match(invalid.headers['cache-control'],/no-store/)
  for (const action of ['roster','submit-rent']) {
    const response=await call(dadLite,'POST',{}, {}, {action})
    assert.equal(response.status,401)
    assert.match(response.headers['cache-control'],/no-store/)
  }
  assert.equal((await call(dadLite,'POST',{}, {}, {action:'unknown'})).status,400)
})

test('integration and archive API routes reject unsupported methods and unauthenticated requests', async()=>{
  for(const route of ['integration-keys','integration-v1','rent-archive','external-credentials']){
    const rejected=await call(rental,'GET',{route})
    assert.equal(rejected.status,405,route)
    assert.equal(rejected.headers.allow,'POST')
    assert.match(rejected.headers['cache-control'],/no-store/)
    const unauthenticated=await call(rental,'POST',{route})
    assert.equal(unauthenticated.status,401,route)
  }
  const wrong=await call(rental,'POST',{route:'integration-v1'},{authorization:'Bearer not-an-integration-key'},{action:'connection.check'})
  assert.equal(wrong.status,401)
})
