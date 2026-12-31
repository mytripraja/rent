import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fetchPendingRentPayments, loadPendingRentApprovals } from '../lib/pendingRentPayments.js'

function fakeDb(failure) {
  const calls = []
  const docs = [
    {id:'p1', data:()=>({houseId:'A',status:'waiting_approval',submittedAt:1})},
    {id:'p2', data:()=>({houseId:'A',status:'approved'})},
    {id:'p3', data:()=>({houseId:'OTHER',status:'waiting_approval'})},
    {id:'p4', data:()=>({houseId:'B',status:'waiting_approval',submittedAt:2})},
  ]
  const db = { collection(name) { assert.equal(name,'rentPayments'); return { where(field,op,ids) {
    calls.push([field,op,ids])
    return { where(f,o,s) { calls.push([f,o,s]); return { get: async()=>{ if (failure) throw {code:failure}; return {docs} } } }, get: async()=>{calls.push('fallback'); return {docs}} }
  } } } }
  return {db,calls}
}
test('pending query applies status and house filter before fetching',async()=>{
  const {db,calls}=fakeDb()
  assert.deepEqual((await fetchPendingRentPayments(db,['A','B','A'])).map(p=>p.id),['p4','p1'])
  assert.deepEqual(calls,[['houseId','in',['A','B']],['status','==','waiting_approval']])
})
test('missing index falls back only to selected houses, and other errors do not bypass filtering',async()=>{
  const {db,calls}=fakeDb(9)
  assert.deepEqual((await fetchPendingRentPayments(db,['A'])).map(p=>p.id),['p1'])
  assert.ok(calls.includes('fallback'))
  const denied=fakeDb(7)
  await assert.rejects(fetchPendingRentPayments(denied.db,['A']),{code:7})
  assert.ok(!denied.calls.includes('fallback'))
})
test('empty selection makes no database read and large portfolios are chunked',async()=>{
  const {db,calls}=fakeDb()
  assert.deepEqual(await fetchPendingRentPayments(db,[]),[])
  assert.equal(calls.length,0)
  await fetchPendingRentPayments(db,Array.from({length:31},(_,i)=>'h'+i))
  assert.deepEqual(calls.filter(c=>c[0]==='houseId').map(c=>c[2].length),[30,1])
})

test('unauthorized and disabled owners cannot enumerate houses or pending payments', async()=>{
  const db={collection(){throw Error('Unexpected data access')}}
  const can=(profile,property)=>profile.propertyAccess?.includes(property)
  for(const profile of [{role:'owner',propertyAccess:['A']},{role:'owner',propertyAccess:['B'],disabled:true}]) {
    await assert.rejects(loadPendingRentApprovals({db,profile,propertyId:'B',ownerCanAccessProperty:can}),{statusCode:403})
  }
})
test('selected apartment filters on canonical house document ID, never another property or stored ID',async()=>{
  const {db:paymentsDb,calls}=fakeDb()
  const db={collection(name){if(name==='houses')return{where(key,op,value){calls.push([key,op,value]);return{get:async()=>({docs:[
    {id:'A',data:()=>({id:'OTHER',propertyId:'B',internalDoorNumber:'G1'})},
    {id:'OTHER',data:()=>({propertyId:'C'})},
  ]})}}};return paymentsDb.collection(name)}}
  const options={db,profile:{role:'owner',propertyAccess:['B']},propertyId:'B',ownerCanAccessProperty:(p,id)=>p.propertyAccess.includes(id)}
  assert.deepEqual((await loadPendingRentApprovals({...options,requestedHouseIds:['A','OTHER']})).map(p=>[p.id,p._house.id,p._house.propertyId]),[['p1','A','B']])
  assert.deepEqual(calls[0],['propertyId','==','B'])
  assert.deepEqual(calls[1],['houseId','in',['A']])
})
