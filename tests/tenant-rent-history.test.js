import { test } from 'node:test'
import assert from 'node:assert/strict'
import { scopedTenantRentHistory } from '../lib/tenantRentHistory.js'
import { createTenantRentStatusHandler } from '../lib/tenantRentStatusHandler.js'
const user = { role:'tenant', houseId:'A' }
const house = {status:'occupied',currentTenantId:'primary',moveInDate:'2026-10-15',propertyId:'B',internalDoorNumber:'G1'}
const payment = (id,tenantId,month='2026-11') => ({id,tenantId,month,houseId:'A',amount:5000,mode:'upi',status:'approved',proofUrl:'private',notes:'owner only',recordedBy:{name:'Resident',uid:'private-id'}})
const payments = [payment('primary','primary'),payment('family','family'),payment('old','previous'),payment('legacy-late',null),payment('legacy-handover',null,'2026-10'),payment('earlier-own','primary','2026-09')]
const linkedUsers = [{id:'family',role:'tenant',accountType:'sub',parentTenantId:'primary',houseId:'A'},{id:'previous',role:'tenant',accountType:'sub',parentTenantId:'old-primary',houseId:'A'}]
const result = options=>scopedTenantRentHistory({uid:'primary',user,house,linkedUsers,payments,...options})
test('history includes the current household and attributable earlier notebook payments but not previous tenants',()=>{
  const rows=result()
  assert.deepEqual(rows.map(p=>p.id).sort(),['earlier-own','family','legacy-late','primary'])
  for (const p of rows) { assert.ok(!('proofUrl' in p)); assert.ok(!('notes' in p)); assert.ok(!('uid' in p.recordedBy)) }
})
test('restricted, stale, vacated and unrelated accounts get no rent history',()=>{
  for(const options of [{user:{...user,disabled:true}},{user:{...user,tenantPermissions:{rentDetails:false}}},{user:{...user,tenantPermissions:{rent:false}}},{uid:'previous'},{house:{...house,status:'vacant'}},{uid:'old-sub',user:{...user,accountType:'sub',parentTenantId:'old-primary'}}]) assert.equal(result(options),null)
  assert.equal(result({uid:'family',user:{...user,accountType:'sub',parentTenantId:'primary'}}).length,4)
})
test('without a known move-in date, unlinked legacy payments are left for owner review',()=>{
  assert.deepEqual(result({house:{...house,moveInDate:null}}).map(p=>p.id).sort(),['earlier-own','family','primary'])
})
function fixture(profile) {
  const reads=[]
  const db={collection(name){return{
    doc(id){reads.push([name,id]);return{get:async()=>({exists:true,data:()=>name==='houses'?house:profile})}},
    where(field,op,value){reads.push([name,field,op,value]);const items=name==='users'?linkedUsers:payments;return{get:async()=>({docs:items.map(item=>({id:item.id,data:()=>item}))})}}
  }}}
  const handler=createTenantRentStatusHandler({db,requireAuth:async()=>({uid:'primary'}),currentMonth:()=> '2026-12'})
  return {reads, call:async()=>{
    const result={}
    await handler({method:'POST',body:{action:'history',houseId:'OTHER'}},{setHeader(){},status(status){result.status=status;return this},json(body){result.body=body}})
    return result
  }}
}
test('history API scopes both queries to the authenticated house and withholds owner fields',async()=>{
  const f=fixture(user), r=await f.call()
  assert.equal(r.status,200)
  assert.deepEqual(r.body.house,{id:'A',propertyId:'B',internalDoorNumber:'G1',rentTrackingStartMonth:null})
  assert.deepEqual(f.reads.filter(x=>x.length===4),[['rentPayments','houseId','==','A'],['users','houseId','==','A']])
  assert.equal(r.body.payments.length,4)
})
test('status-only accounts are denied without reading payments or family profiles',async()=>{
  const f=fixture({...user,tenantPermissions:{rentDetails:false}})
  assert.equal((await f.call()).status,403)
  assert.equal(f.reads.filter(x=>x.length===4).length,0)
})
