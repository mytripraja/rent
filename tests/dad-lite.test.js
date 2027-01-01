import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dadLiteCanAccess, indiaDate, validDate, loadDadLiteRoster, submitDadLiteRent, liteHouseRow } from '../lib/dadLite.js'

const now = Date.parse('2027-01-02T12:00:00Z'), month='2027-01'
const profile={role:'owner',appMode:'dad-lite',propertyAccess:['B'],name:'Collector'}
const house={propertyId:'B',status:'occupied',currentTenantId:'tenant-1',tenantName:'Resident',internalDoorNumber:'G1',rentAmount:5500,moveInDate:'2026-08-15',rentTrackingStartMonth:'2026-09'}
const receipt=(amount,status='approved',extra={})=>({houseId:'B1',month,amount,status,...extra})
const request=(extra={})=>({houseId:'B1',month,dateSent:'2027-01-01',amount:1500,cashReceivedBy:'Others',otherReceiver:'Test Collector',requestId:'unique-request-0001',...extra})

// In-memory transactions: stage all writes, then commit together; serialize for
// reproducible concurrent submissions. No production Firebase access.
function fakeDb(overrides={}) {
  const store=new Map(Object.entries({'users/lite':profile,'houses/B1':house,'houses/A1':{...house,propertyId:'A',tenantName:'Private tenant'},'appConfig/general':{properties:[{id:'B',name:'Apartment B'},{id:'A',name:'Private apartment'}],cashReceivers:['Custom']},...overrides}))
  const queries=[]
  let queue=Promise.resolve()
  const snap=(path)=>({id:path.split('/').at(-1),exists:store.has(path),data:()=>store.get(path)})
  const doc=path=>({path,get:async()=>snap(path),collection:name=>collection(path+'/'+name)})
  function collection(path,filters=[]) {
    return {doc:id=>doc(path+'/'+id),where:(field,op,value)=>collection(path,[...filters,[field,op,value]]),get:async()=>{
      queries.push({path,filters})
      return {docs:[...store.keys()].filter(k=>k.startsWith(path+'/')&&!k.slice(path.length+1).includes('/')).map(snap).filter(d=>filters.every(([f,op,v])=>op==='in'?v.includes(d.data()[f]):d.data()[f]===v))}
    }}
  }
  const db={store,queries,collection,failAudit:false,runTransaction(fn){
    const task=queue.then(async()=>{
      const writes=new Map()
      const tx={get:ref=>ref.get(),create(ref,data){if(db.failAudit&&ref.path.startsWith('activityLog/'))throw Error('audit failed');if(store.has(ref.path)||writes.has(ref.path))throw Error('duplicate create');writes.set(ref.path,data)},set(ref,data){writes.set(ref.path,data)}}
      const result=await fn(tx)
      for(const [k,v] of writes)store.set(k,v)
      return result
    })
    queue=task.catch(()=>{})
    return task
  }}
  return db
}
const submit=(db,input=request())=>submitDadLiteRent({db,uid:'lite',input,now})
const roster=(db,extra={})=>loadDadLiteRoster({db,profile,month,now:month,...extra})
const stored=(db,path)=>[...db.store].filter(([k])=>k.startsWith(path+'/')).map(([,v])=>v)
const rejectsStatus=(promise,code)=>assert.rejects(promise,{statusCode:code})

test('Lite permission is scoped, empty/malformed access denies all, legacy and wildcard work',async()=>{
  assert.equal(dadLiteCanAccess(profile,'A'),false)
  assert.equal(dadLiteCanAccess(profile,'B'),true)
  assert.equal(dadLiteCanAccess({...profile,propertyAccess:[]},'B'),false)
  assert.equal(dadLiteCanAccess({...profile,propertyAccess:'*'},'B'),false)
  assert.equal(dadLiteCanAccess({...profile,propertyAccess:['*']},'B'),true)
  assert.equal(dadLiteCanAccess({role:'owner',appMode:'dad-lite'},'B'),true)
  assert.equal(dadLiteCanAccess({...profile,disabled:true},'B'),false)
  assert.equal(dadLiteCanAccess({...profile,appMode:'full'},'B'),false)
  const db=fakeDb()
  assert.deepEqual((await roster(db,{profile:{...profile,propertyAccess:{}}})).houses,[])
  assert.deepEqual((await roster(db,{profile:{...profile,propertyAccess:[]}})).houses,[])
  await rejectsStatus(roster(db,{propertyId:'A'}),403)
  await rejectsStatus(roster(db,{profile:{...profile,disabled:true}}),403)
  await rejectsStatus(submit(db,request({houseId:'A1'})),403)
  await rejectsStatus(submit(fakeDb({'users/lite':{...profile,disabled:true}})),403)
})
test('roster queries only allowed property and house payments; no sensitive fields',async()=>{
  const db=fakeDb({'rentPayments/approved':receipt(2000,'approved',{proofUrl:'private',tenantId:'private'}),'rentPayments/other':receipt(5500,'approved',{houseId:'A1'}),'rentPayments/older':receipt(5500,'approved',{month:'2026-12'})})
  const result=await roster(db)
  assert.deepEqual(result.houses.map(h=>h.id),['B1'])
  assert.deepEqual(result.properties,[{id:'B',name:'Apartment B'}])
  assert.ok(result.receivers.includes('Custom'))
  assert.deepEqual(result.houses[0].balance,{status:'partial',expected:5500,collected:2000,pending:0,outstanding:3500,pendingCount:0,canSubmit:true})
  assert.equal(result.payments.length,1)
  assert.equal(result.payments[0].proofUrl,undefined)
  assert.equal(result.payments[0].tenantId,undefined)
  assert.ok(db.queries.some(q=>q.path==='houses'&&q.filters[0][2]==='B'))
  assert.ok(db.queries.some(q=>q.path==='rentPayments'&&q.filters[0][2].join(',')==='B1'))
})
test('partial entry uses actual amount, custom receiver, pending approval and one atomic activity log',async()=>{
  const db=fakeDb({'rentPayments/approved':receipt(2000)})
  const row=(await roster(db)).houses[0]
  const result=await submit(db,request({tenancyKey:row.tenancyKey}))
  assert.equal(result.status,'waiting_approval')
  assert.equal(result.amount,1500)
  const p=db.store.get('rentPayments/'+result.paymentId)
  assert.equal(p.cashReceivedBy,'Test Collector')
  assert.equal(p.propertyId,'B');assert.equal(p.tenantId,'tenant-1')
  assert.equal(p.approvedAt,null);assert.equal(p.recordedBy.uid,'lite')
  assert.equal(p.applicationNumber,result.applicationNumber)
  assert.equal(stored(db,'activityLog').length,1)
  assert.equal(stored(db,'dadLiteEntryLocks').length,1)
  const balance=(await roster(db)).houses[0].balance
  assert.deepEqual(balance,{status:'waiting_approval',expected:5500,collected:2000,pending:1500,outstanding:3500,pendingCount:1,canSubmit:false})
})
test('same request is idempotent; distinct concurrent requests cannot create duplicates',async()=>{
  const db=fakeDb()
  const [first,retry]=await Promise.all([submit(db),submit(db)])
  assert.equal(first.paymentId,retry.paymentId);assert.equal(retry.alreadySubmitted,true)
  assert.equal(stored(db,'rentPayments').length,1)
  await rejectsStatus(submit(db,request({amount:2000})),409)
  await rejectsStatus(submit(db,request({requestId:'unique-request-0002'})),409)
  const db2=fakeDb()
  const result=await Promise.allSettled([submit(db2),submit(db2,request({requestId:'unique-request-0002'}))])
  assert.equal(result.filter(r=>r.status==='fulfilled').length,1)
  assert.equal(result.find(r=>r.status==='rejected').reason.statusCode,409)
  assert.equal(stored(db2,'activityLog').length,1)
})
test('failure before the atomic write leaves neither payment nor audit nor lock',async()=>{
  const db=fakeDb();db.failAudit=true
  await assert.rejects(submit(db),/audit failed/)
  assert.equal(stored(db,'rentPayments').length,0)
  assert.equal(stored(db,'activityLog').length,0)
  assert.equal(stored(db,'dadLiteEntryLocks').length,0)
})
test('old client defaults to outstanding; paid, untracked, stale tenancy, and overpayment are rejected',async()=>{
  const db=fakeDb({'rentPayments/approved':receipt(2000)})
  await rejectsStatus(submit(db,request({amount:3500.01})),409)
  await rejectsStatus(submit(db,request({tenancyKey:'wrong-tenant'})),409)
  await rejectsStatus(submit(db,request({month:'2026-08'})),409)
  const r=await submit(db,request({amount:undefined,requestId:undefined,cashReceivedBy:'Custom',otherReceiver:''}))
  assert.equal(r.amount,3500)
  await rejectsStatus(submit(fakeDb({'rentPayments/approved':receipt(5500)})),409)
  assert.equal((await roster(fakeDb({'rentPayments/approved':receipt(5500)}))).houses[0].balance.status,'paid')
  assert.equal((await roster(fakeDb(),{month:'2026-08'})).houses[0].balance.status,'not_tracked')
})
test('rejected and approved partial receipts allow the remaining payment after review',async()=>{
  const db=fakeDb()
  const first=await submit(db)
  db.store.set('rentPayments/'+first.paymentId,{...db.store.get('rentPayments/'+first.paymentId),status:'rejected'})
  assert.equal((await roster(db)).houses[0].balance.status,'rejected')
  const next=await submit(db,request({requestId:'unique-request-0002'}))
  db.store.set('rentPayments/'+next.paymentId,{...db.store.get('rentPayments/'+next.paymentId),status:'approved'})
  const b=(await roster(db)).houses[0].balance
  assert.equal(b.status,'partial');assert.equal(b.outstanding,4000);assert.equal(b.canSubmit,true)
})
test('reject invalid calendar dates, future months, and invalid amounts/receivers',async()=>{
  assert.equal(indiaDate(Date.parse('2026-12-31T19:00:00Z')),'2027-01-01')
  assert.equal(validDate('2026-02-29','2027-01-02'),false)
  assert.equal(validDate('2024-02-29','2027-01-02'),true)
  for (const input of [
    {month:'2027-02'},{month:'2027-13'},{dateSent:'2026-02-31'},{dateSent:'2027-01-03'},
    {amount:0},{amount:-1},{amount:0.001},{amount:'1e3'},{amount:NaN},{amount:true},
    {cashReceivedBy:''},{cashReceivedBy:'Others',otherReceiver:''},{cashReceivedBy:'Unknown',otherReceiver:''},{requestId:'short'}
  ]) await rejectsStatus(submit(fakeDb(),request(input)),400)
})
test('historical rent uses applied rent revisions and ambiguous handovers require owner review',async()=>{
  const revised={...house,rentIncreaseHistory:[{effectiveMonth:'2027-01',fromAmount:5000,toAmount:5500}]}
  assert.equal(liteHouseRow('B1',revised,[],'2026-12',month).balance.expected,5000)
  const db=fakeDb({'houses/B1':{...house,moveInDate:'2027-01-01'},'houses/B1/history/old':{moveInDate:'2026-01-01',movedOutAt:'2027-01-01'}})
  const row=(await roster(db)).houses[0]
  assert.equal(row.balance.status,'review');assert.equal(row.balance.canSubmit,false)
  await rejectsStatus(submit(db),409)
  assert.equal(liteHouseRow('B1',{...house,moveInDate:null},[],'2026-12',month).balance.status,'review')
})
