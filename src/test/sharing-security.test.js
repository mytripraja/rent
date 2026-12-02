// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import publicBill from '../../api/public-bill.js'
import publicNotice from '../../lib/publicNotice.js'

const { records } = vi.hoisted(() => ({ records: new Map() }))
vi.mock('../../lib/firebaseAdmin.js', () => {
  const ref = key => ({ get: async () => ({ id: key.split('/').pop(), exists: records.has(key), data: () => records.get(key) }) })
  return { db: { collection: name => ({ doc: id => ref(name + '/' + id) }), getAll: (...refs) => Promise.all(refs.map(r => r.get())) } }
})
async function request(handler, query) {
  const res = { setHeader() {}, status(n) { this.code = n; return this }, json(body) { this.body = body } }
  await handler({ method: 'GET', query }, res)
  return res
}
describe('public sharing boundaries', () => {
  const token = 'a'.repeat(36)
  const query = { type: 'water', id: 'oct', token, details: '1', pay: '1' }
  it('returns only the summary granted by the owner', async () => {
    records.set('waterBills/oct', { totalAmount: 900, shares: [{ houseId: 'F1' }], note: 'private', paymentDetails: { accountNumber: 'private' }, publicShare: { token, expiresAt: Date.now()+60000 } })
    const result = await request(publicBill, query)
    expect(result.code).toBe(200)
    expect(result.body.bill).toEqual({ type:'water', id:'oct', title:'Utility bill', totalAmount:900, dueDate:null, note:'', paymentEnabled:false })
  })
  it.each([{publicShareToken:token},{publicShare:{token,expiresAt:1}},{publicShare:{token:'other',expiresAt:Date.now()+60000}},{}])('rejects inactive grants',async data=>{
    records.set('waterBills/oct',data)
    expect((await request(publicBill,query)).code).toBe(404)
  })
  it('returns only explicitly shared related notices from the same property',async ()=>{
    records.set('notices/current',{propertyId:'A',publicToken:token,publicShareEnabled:true,parentNoticeId:'other',linkedNoticeIds:['other','legacy','same']})
    for(const [id,propertyId,enabled] of [['other','B',true],['legacy','A',undefined],['same','A',true]])records.set('notices/'+id,{propertyId,publicToken:'code',publicShareEnabled:enabled})
    const {body} = await request(publicNotice,{id:'current',token})
    expect(body.notice.previousUpdates).toEqual([])
    expect(body.notice.parentNoticeId).toBeNull()
    expect(body.notice.linkedAnnouncements.map(n=>n.id)).toEqual(['same'])
  })
})
