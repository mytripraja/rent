import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const worker = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8')
const origin = 'https://rental.test'
const js = () => new Response('export const ok = true', { headers: { 'content-type': 'application/javascript' } })
const html = () => new Response('<html>shell</html>', { headers: { 'content-type': 'text/html' } })
const chunk = '/assets/App-abcdefgh.js'

function harness(fetcher) {
  const entries = new Map()
  const handlers = {}
  const key = request => typeof request === 'string' ? request : request.url
  const cache = {
    match: async request => entries.get(key(request))?.clone(),
    put: async (request, response) => { entries.set(key(request), response.clone()) },
  }
  let calls = 0
  runInNewContext(worker, {
    URL, Response,
    self: { location: { origin }, addEventListener: (name, fn) => { handlers[name] = fn } },
    caches: { open: async () => cache, match: cache.match },
    fetch: async (...args) => { calls++; return fetcher(...args) },
  })
  return {
    calls: () => calls,
    entries,
    request(path, { method = 'GET', mode = 'cors', url = origin + path } = {}) {
      let result
      handlers.fetch({ request: { url, method, mode }, respondWith: value => { result = value } })
      return result
    },
  }
}

test('valid hashed chunks are cached and reused without a second network request', async () => {
  const h = harness(js)
  assert.match(await (await h.request(chunk)).text(), /export const/)
  assert.equal(h.calls(), 1)
  assert.match(await (await h.request(chunk)).text(), /export const/)
  assert.equal(h.calls(), 1)
})

test('SPA HTML and no-store responses are not cached as JavaScript', async () => {
  const h = harness(html)
  assert.match(await (await h.request(chunk)).text(), /html/)
  assert.equal(h.entries.size, 0)
  const privateHit = harness(() => new Response('private', { headers: { 'content-type': 'application/javascript', 'cache-control': 'private, no-store' } }))
  await privateHit.request(chunk)
  assert.equal(privateHit.entries.size, 0)
})

test('API and cross-origin requests never enter the worker cache', () => {
  const h = harness(js)
  assert.equal(h.request('/api/health'), undefined)
  assert.equal(h.request('/api/tenant-utility-bills.js'), undefined)
  assert.equal(h.request(chunk, { method: 'POST' }), undefined)
  assert.equal(h.request(chunk, { url: 'https://different.test' + chunk }), undefined)
  assert.equal(h.calls(), 0)
})

test('offline navigation uses the offline document but missing scripts never use HTML', async () => {
  const h = harness(() => { throw new Error('offline') })
  h.entries.set('/offline.html', html())
  assert.match(await (await h.request('/owner', { mode: 'navigate' })).text(), /html/)
  assert.equal((await h.request(chunk)).type, 'error')
})
