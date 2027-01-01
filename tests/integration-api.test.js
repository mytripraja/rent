import {test} from 'node:test'
import assert from 'node:assert/strict'
import {manageIntegrationKeys, runIntegrationRequest, expiryFrom} from '../lib/integrationApi.js'
import {rentArchiveAdmin} from '../lib/rentArchive.js'
import {indiaDate} from '../lib/dadLite.js'
import {indiaMonth} from '../lib/rentBalance.js'
import {randomUUID} from 'node:crypto'
const now=Date.now(),month=indiaMonth(now),date=indiaDate(now)
const house={propertyId:'B',status:'occupied',internalDoorNumber:'G1',currentTenantId:'tenant',tenantName:'Private resident',tenantPhone:'private',moveInDate:'2025-01-01',rentTrackingStartMonth:'2026-01',rentAmount:5500}
function fakeDb(extra={}) {
 const store=new Map(Object.entries({'users/admin':{role:'admin',name:'Admin'},'users/lite':{role:'owner',appMode:'dad-lite'},'houses/B1':house,'houses/A1':{...house,propertyId:'A',currentTenantId:'other'},'appConfig/general':{properties:[{id:'B',name:'B'},{id:'A',name:'A'}]},...extra}))
 let q=Promise.resolve()
 const snap=path=>({id:path.split('/').at(-1),exists:store.has(path),data:()=>store.get(path),updateTime:{toMillis:()=>0}})
 const doc=path=>({id:path.split('/').at(-1),path,get:async()=>snap(path),collection:name=>collection(path+'/'+name),update:async values=>{if(!store.has(path))throw Error('missing');store.set(path,{...store.get(path),...values})}})
 const collection=(path,filters=[],sort=null,limit=null,after=null)=>({
  doc:(id=randomUUID())=>doc(path+'/'+id),where:(...f)=>collection(path,[...filters,f],sort,limit,after),orderBy:(field,direction)=>collection(path,filters,[field,direction],limit,after),limit:n=>collection(path,filters,sort,n,after),startAfter:s=>collection(path,filters,sort,limit,s.id),
  get:async()=>{let docs=[...store.keys()].filter(k=>k.startsWith(path+'/')&&!k.slice(path.length+1).includes('/')).map(snap).filter(d=>filters.every(([f,op,v])=>op==='in'?v.includes(d.data()[f]):d.data()[f]===v))
   if(sort)docs.sort((a,b)=>(Number(a.data()[sort[0]]||0)-Number(b.data()[sort[0]]||0))*(sort[1]==='desc'?-1:1))
   if(after)docs=docs.slice(docs.findIndex(d=>d.id===after)+1)
   return {docs:limit?docs.slice(0,limit):docs}
  }
 })
 const db={store,collection,failWrite:null,runTransaction(fn){const task=q.then(async()=>{
  const writes=new Map()
  const put=(ref,data)=>{if(db.failWrite&&ref.path.includes(db.failWrite))throw Error('synthetic failure');writes.set(ref.path,data)}
  const tx={get:ref=>ref.get(),create(ref,data){if(store.has(ref.path)||writes.has(ref.path))throw Error('duplicate');put(ref,data)},set:put,update(ref,data){if(!store.has(ref.path))throw Error('missing');put(ref,{...store.get(ref.path),...data})},delete:ref=>put(ref,null)}
  const r=await fn(tx);for(const [k,v] of writes)v===null?store.delete(k):store.set(k,v);return r
 });q=task.catch(()=>{});return task}}
 return db
}
const manage=(db,input,uid='admin')=>manageIntegrationKeys({db,uid,input,now})
const create=(db,scopes=['rent:read'],extra={})=>manage(db,{action:'create',name:'Assistant',scopes,propertyIds:['B'],expiryMode:'days',days:30,...extra})
const call=(db,token,input)=>runIntegrationRequest({db,header:'Bearer '+token,input,now})
const records=(db,collection)=>[...db.store].filter(([k])=>k.startsWith(collection+'/')&&!k.slice(collection.length+1).includes('/')).map(([,v])=>v)
const audit=(db,id)=>records(db,'integrationApiKeys/'+id+'/requests')
const archive=(db,input,uid='admin')=>rentArchiveAdmin({db,uid,input:{propertyId:'B',...input},now})
test('nonadmins cannot manage keys; generated tokens only shown once; expiry supports days, minutes, dates, permanent',async()=>{
 const db=fakeDb()
 await assert.rejects(manage(db,{action:'list'},'lite'),{statusCode:403})
 const r=await create(db)
 assert.match(r.token,/^rm_v1_[a-f0-9]{32}_[a-f0-9]{64}$/)
 assert.equal(r.key.expiresAt,now+30*86400000)
 assert.ok(!JSON.stringify([...db.store]).includes(r.token))
 assert.ok(!JSON.stringify(await manage(db,{action:'list'})).includes('secretHash'))
 assert.equal(expiryFrom({expiryMode:'minutes',minutes:15},now),now+900000)
 assert.equal(expiryFrom({expiryMode:'permanent'},now),null)
 assert.equal(expiryFrom({expiryMode:'date',expiryDate:'2099-01-01'},now),Date.parse('2099-01-02T00:00:00+05:30'))
 assert.throws(()=>expiryFrom({expiryMode:'date',expiryDate:'2099-02-31'},now),{statusCode:400})
})
test('property and permission checks log denied requests; secrets and tenant contact details never returned',async()=>{
 const db=fakeDb({'rentPayments/p':{houseId:'B1',month,amount:1000,status:'approved',tenantId:'tenant',proofUrl:'private proof'}})
 const {token,key}=await create(db)
 await assert.rejects(call(db,token,{action:'rent.list',propertyId:'A',month}),{statusCode:403})
 await assert.rejects(call(db,token,{action:'houses.list',propertyId:'B'}),{statusCode:403})
 await assert.rejects(call(db,token+'x',{action:'connection.check'}),{statusCode:401})
 const r=await call(db,token,{action:'rent.list',propertyId:'B',month})
 assert.equal(r.balances[0].outstanding,4500); assert.equal(r.payments[0].amount,1000)
 assert.doesNotMatch(JSON.stringify(r),/Private resident|private proof|tenantPhone|tenantId/)
 assert.equal(audit(db,key.id).filter(l=>l.status===403).length,2)
 assert.ok(!JSON.stringify(audit(db,key.id)).includes(token))
})
test('permission edits take effect immediately, revoke stops all access, expired key denied',async()=>{
 const db=fakeDb();const {token,key}=await create(db)
 await manage(db,{action:'update',keyId:key.id,name:'Assistant',scopes:['houses:read'],propertyIds:['B'],expiryMode:'keep'})
 await assert.rejects(call(db,token,{action:'rent.list',propertyId:'B',month}),{statusCode:403})
 assert.deepEqual((await call(db,token,{action:'houses.list',propertyId:'B'})).houses,[{id:'B1',door:'G1',status:'occupied'}])
 await manage(db,{action:'revoke',keyId:key.id})
 await assert.rejects(call(db,token,{action:'connection.check'}),{statusCode:401})
 const r=await create(db);db.store.set('integrationApiKeys/'+r.key.id,{...db.store.get('integrationApiKeys/'+r.key.id),expiresAt:now-1})
 await assert.rejects(call(db,r.token,{action:'connection.check'}),{statusCode:401})
})
test('API submit is idempotent, requires tenancy key, approval is opt-in and writes balanced journal',async()=>{
 const db=fakeDb(), {token,key}=await create(db,['rent:read','rent:submit'])
 const {balances}=await call(db,token,{action:'rent.list',propertyId:'B',month})
 const input={action:'rent.submit',propertyId:'B',houseId:'B1',month,dateSent:date,amount:1500,receiver:'Owner',requestId:'request-id-123456',tenancyKey:balances[0].tenancyKey}
 await assert.rejects(call(db,token,{...input,tenancyKey:'wrong'}),{statusCode:409})
 const a=await call(db,token,input),b=await call(db,token,input)
 assert.equal(a.paymentId,b.paymentId);assert.equal(b.alreadySubmitted,true)
 assert.equal(records(db,'rentPayments').length,1);assert.equal(records(db,'rentPayments')[0].status,'waiting_approval')
 const decision={action:'rent.approve',propertyId:'B',paymentId:a.paymentId}
 await assert.rejects(call(db,token,decision),{statusCode:403})
 await manage(db,{action:'update',keyId:key.id,name:'Assistant',propertyIds:['B'],scopes:['rent:read','rent:submit','rent:approve'],expiryMode:'keep'})
 assert.equal((await call(db,token,decision)).status,'approved')
 assert.equal((await call(db,token,decision)).alreadyDecided,true)
 const journal=records(db,'accountingTransactions');assert.equal(journal.length,2);assert.equal(journal.reduce((n,j)=>n+j.debit-j.credit,0),0)
 assert.ok(audit(db,key.id).some(l=>l.changes?.status==='approved'))
})
test('archive preview and apply preserve journals, tenants, advance and other-property records',async()=>{
 const db=fakeDb({'rentPayments/old':{houseId:'B1',month:'2026-12',status:'approved',amount:5000},'rentPayments/new':{houseId:'B1',month:'2027-01',status:'waiting_approval',amount:1000},'rentPayments/other':{houseId:'A1',month:'2026-12',amount:500},'accountingTransactions/journal':{rentPaymentId:'old',amount:5000},'advancePayments/advance':{amount:20000},'houses/B1/history/history':{name:'Past tenant'}})
 await assert.rejects(archive(db,{action:'preview'},'lite'),{statusCode:403})
 const preview=(await archive(db,{action:'preview'})).summary
 assert.equal(preview.archiveCount,1);assert.equal(preview.trackingUpdates,1)
 assert.equal(records(db,'rentPayments').length,3)
 const result=await archive(db,{action:'archive',confirmation:'ARCHIVE 2026 RENT',fingerprint:preview.fingerprint})
 assert.equal(result.ok,true);assert.equal(db.store.has('rentPayments/old'),false)
 assert.equal(db.store.get('rentPaymentArchive/old').original.amount,5000)
 assert.ok(db.store.has('rentPayments/new'));assert.ok(db.store.has('rentPayments/other'));assert.ok(db.store.has('accountingTransactions/journal'));assert.ok(db.store.has('advancePayments/advance'));assert.ok(db.store.has('houses/B1/history/history'))
 assert.equal(db.store.get('houses/B1').rentTrackingStartMonth,'2027-01')
 assert.equal(db.store.get('houses/A1').rentTrackingStartMonth,'2026-01')
 assert.equal((await archive(db,{action:'export',batchId:result.batchId})).records.length,1)
})
test('archive stale preview, malformed months and failed transaction never remove original records',async()=>{
 const db=fakeDb({'rentPayments/old':{houseId:'B1',month:'2026-12',amount:1000}})
 let preview=(await archive(db,{action:'preview'})).summary
 db.store.set('rentPayments/old',{...db.store.get('rentPayments/old'),amount:2000})
 await assert.rejects(archive(db,{action:'archive',confirmation:'ARCHIVE 2026 RENT',fingerprint:preview.fingerprint}),{statusCode:409})
 preview=(await archive(db,{action:'preview'})).summary
 db.failWrite='activityLog/rent-archive'
 await assert.rejects(archive(db,{action:'archive',confirmation:'ARCHIVE 2026 RENT',fingerprint:preview.fingerprint}),/synthetic failure/)
 assert.equal(db.store.has('rentPayments/old'),true);assert.equal(records(db,'rentPaymentArchive').length,0)
 db.failWrite=null;db.store.set('rentPayments/unknown',{houseId:'B1',month:'bad'})
 preview=(await archive(db,{action:'preview'})).summary
 await assert.rejects(archive(db,{action:'archive',confirmation:'ARCHIVE 2026 RENT',fingerprint:preview.fingerprint}),{statusCode:409})
})

import {manageExternalCredentials,decryptCredential} from '../lib/externalCredentials.js'
test('external API secret encrypted with authenticated encryption and never returned by admin listing',async()=>{
 const db=fakeDb(), encryptionSecret='a'.repeat(64)
 const args={db,uid:'admin',encryptionSecret,now}
 const result=await manageExternalCredentials({...args,input:{action:'create',name:'External',provider:'Example',secret:'synthetic-private-credential'}})
 const saved=db.store.get('externalIntegrationCredentials/'+result.id)
 assert.equal(decryptCredential(result.id,saved.encrypted,encryptionSecret),'synthetic-private-credential')
 assert.throws(()=>decryptCredential(randomUUID(),saved.encrypted,encryptionSecret))
 assert.ok(!JSON.stringify([...db.store]).includes('synthetic-private-credential'))
 assert.ok(!JSON.stringify(await manageExternalCredentials({...args,input:{action:'list'}})).includes('ciphertext'))
 await assert.rejects(manageExternalCredentials({...args,uid:'lite',input:{action:'list'}}),{statusCode:403})
})
