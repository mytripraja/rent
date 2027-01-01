import { createHash, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto'
import { indiaMonth, isRentMonth, moveInMonth, activeInMonth, currentHouseBalance } from './rentBalance.js'
import { indiaDate, validDate, liteHouseRow } from './dadLite.js'

import { decideRentPayment } from './rentDecision.js'

export const KEY_COLLECTION = 'integrationApiKeys'
export const SCOPES = ['houses:read','rent:read','rent:submit','rent:approve','rent:reject']
const ACTION_SCOPES={'houses.list':'houses:read','rent.list':'rent:read','rent.submit':'rent:submit','rent.approve':'rent:approve','rent.reject':'rent:reject'}
const ACTIONS = ['connection.check', ...Object.keys(ACTION_SCOPES)]
const fail=(statusCode,message)=>{throw Object.assign(new Error(message),{statusCode})}
const digest=s=>createHash('sha256').update(s).digest('hex')
const clean=(v,max=120)=>typeof v==='string'&&v.trim().length<=max?v.trim():''
const validId=v=>typeof v==='string'&&v.length>0&&v.length<=300&&!v.includes('/')&&v!=='.'&&v!=='..'&&!/[\x00-\x1f]/.test(v)
const propertyOf=h=>String(h.propertyId || 'default')
const validHex=(s,n)=>typeof s==='string'&&s.length===n&&/^[a-f0-9]+$/.test(s)
const validTokenHash=(secret,hash)=>validHex(hash,64)&&timingSafeEqual(Buffer.from(digest(secret),'hex'),Buffer.from(hash,'hex'))
const keyRef=(db,id)=>db.collection(KEY_COLLECTION).doc(id)
const admin=p=>p?.role==='admin'&&p.disabled!==true
const publicKey=(id,k,now=Date.now())=>({id,name:k.name,scopes:k.scopes,propertyIds:k.propertyIds,createdAt:k.createdAt,expiresAt:k.expiresAt,revokedAt:k.revokedAt||null,lastUsedAt:k.lastUsedAt||null,status:k.revokedAt?'revoked':k.expiresAt!==null&&k.expiresAt<=now?'expired':'active'})
const allowedProperty=(k,p)=>validId(p)&&Array.isArray(k.propertyIds)&&k.propertyIds.includes(p)
const validKey=(k,secret)=>validTokenHash(secret,k?.secretHash)
function checkActive(k,now) {
  if(!k||k.revokedAt||!(k.expiresAt===null||Number.isFinite(k.expiresAt)&&k.expiresAt>now))fail(401,'Invalid, revoked or expired API key.')
}
function checkAction(k,action,propertyId) {
  if(!ACTIONS.includes(action))fail(400,'Unknown API action.')
  if(action==='connection.check')return
  if(!Array.isArray(k.scopes)||!k.scopes.includes(ACTION_SCOPES[action]))fail(403,'API key does not have this permission.')
  if(!allowedProperty(k,propertyId))fail(403,'API key does not have access to this property.')
}

export function expiryFrom(input,now=Date.now()){
  if(input.expiryMode==='permanent')return null
  if(input.expiryMode==='minutes'){
    const n=Number(input.minutes)
    if(!Number.isInteger(n)||n<5||n>1440)fail(400,'Choose 5 to 1440 minutes.')
    return now+n*60000
  }
  if(input.expiryMode==='days'){
    const n=Number(input.days)
    if(!Number.isInteger(n)||n<1||n>3650)fail(400,'Choose 1 to 3650 days.')
    return now+n*86400000
  }
  if(input.expiryMode==='date'){
    const date=clean(input.expiryDate,10)
    // Date is inclusive in India: access expires at the start of the next day.
    const end=Date.parse(date+'T23:59:59.999+05:30')+1
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!validDate(date,'9999-12-31')||!Number.isFinite(end)||end<=now)fail(400,'Select a future expiry date.')
    return end
  }
  fail(400,'Choose an expiry option.')
}
async function properties(db) {
  const [houses,config]=await Promise.all([db.collection('houses').get(),db.collection('appConfig').doc('general').get()])
  const cfg=config.data()||{}
  const map=new Map((Array.isArray(cfg.properties)?cfg.properties:[]).filter(p=>validId(p.id)).map(p=>[p.id,String(p.name||p.id)]))
  for(const d of houses.docs){const p=propertyOf(d.data());if(!map.has(p))map.set(p,p==='default'?(cfg.apartmentName||'Main apartment'):'Apartment '+p)}
  if(!map.size)map.set('default','Main apartment')
  return [...map].map(([id,name])=>({id,name}))
}
async function grants(db,input){
  const choices=await properties(db)
  const name=clean(input.name,80)
  const scopes=Array.isArray(input.scopes)?[...new Set(input.scopes)]:[]
  const propertyIds=Array.isArray(input.propertyIds)?[...new Set(input.propertyIds)]:[]
  if(!name||!scopes.length||scopes.some(s=>!SCOPES.includes(s))||!propertyIds.length||propertyIds.length>100||propertyIds.some(p=>!choices.some(x=>x.id===p)))fail(400,'Enter a name and select valid permissions and apartments.')
  return {name,scopes,propertyIds}
}
export async function manageIntegrationKeys({db,uid,input,now=Date.now()}){
  const profile=(await db.collection('users').doc(uid).get()).data()
  if(!admin(profile))fail(403,'Administrator access required.')
  const action=input.action
  if(action==='list'){
    const [snap,options]=await Promise.all([db.collection(KEY_COLLECTION).orderBy('createdAt','desc').limit(100).get(),properties(db)])
    return {keys:snap.docs.map(d=>publicKey(d.id,d.data(),now)),properties:options,scopes:SCOPES}
  }
  const id=clean(input.keyId,32)
  if(action==='logs'){
    if(!validHex(id,32))fail(400,'Select a key.')
    const ref=keyRef(db,id)
    const snap=await ref.get()
    if(!snap.exists)fail(404,'API key not found.')
    let query=ref.collection('requests').orderBy('createdAt','desc').limit(100)
    if(input.cursor){
      const cursor=clean(input.cursor,80)
      if(!validId(cursor))fail(400,'Invalid cursor.')
      const cursorSnap=await ref.collection('requests').doc(cursor).get()
      if(!cursorSnap.exists)fail(400,'Invalid cursor.')
      query=query.startAfter(cursorSnap)
    }
    const rows=(await query.get()).docs
    return {logs:rows.map(d=>({...d.data(),id:d.id})),nextCursor:rows.length===100?rows.at(-1).id:null}
  }
  if(action==='create'){
    const values=await grants(db,input)
    const expiresAt=expiryFrom(input,now)
    const keyId=randomBytes(16).toString('hex'),secret=randomBytes(32).toString('hex')
    const k={...values,secretHash:digest(secret),createdAt:now,createdBy:uid,expiresAt,revokedAt:null,lastUsedAt:null}
    await db.runTransaction(async tx=>{
      const p=(await tx.get(db.collection('users').doc(uid))).data()
      if(!admin(p))fail(403,'Administrator access required.')
      tx.create(keyRef(db,keyId),k)
      tx.create(keyRef(db,keyId).collection('requests').doc(randomUUID()),{createdAt:now,action:'key.created',status:201,outcome:'success',actorUid:uid,changes:{scopes:values.scopes,propertyIds:values.propertyIds,expiresAt}})
    })
    return {key:publicKey(keyId,k,now),token:'rm_v1_'+keyId+'_'+secret}
  }
  if(!validHex(id,32))fail(400,'Select a key.')
  if(!['update','revoke'].includes(action))fail(400,'Unknown key action.')
  const ref=keyRef(db,id)
  const values=action==='update'?await grants(db,input):null
  const expiry=action==='update'&&input.expiryMode!=='keep'?expiryFrom(input,now):null
  return db.runTransaction(async tx=>{
    const [p,s]=await Promise.all([tx.get(db.collection('users').doc(uid)),tx.get(ref)])
    if(!admin(p.data()))fail(403,'Administrator access required.')
    if(!s.exists)fail(404,'API key not found.')
    const k=s.data()
    if(k.revokedAt)fail(409,'Revoked keys cannot be reactivated.')
    const changes=action==='revoke'?{revokedAt:now,revokedBy:uid}:{...values,expiresAt:input.expiryMode==='keep'?k.expiresAt:expiry,updatedAt:now,updatedBy:uid}
    tx.update(ref,changes)
    tx.create(ref.collection('requests').doc(randomUUID()),{createdAt:now,action:'key.'+action,status:200,outcome:'success',actorUid:uid,changes:action==='update'?{name:values.name,scopes:values.scopes,propertyIds:values.propertyIds,expiresAt:changes.expiresAt}:{revokedAt:now}})
    return {key:publicKey(id,{...k,...changes},now)}
  })
}
function parseToken(header){
  if(typeof header!=='string')fail(401,'API key required.')
  const m=/^Bearer rm_v1_([a-f0-9]{32})_([a-f0-9]{64})$/.exec(header)
  if(!m)fail(401,'Invalid API key.')
  return {id:m[1],secret:m[2]}
}
async function getHouses(db,propertyId){
  const q=propertyId==='default'?db.collection('houses'):db.collection('houses').where('propertyId','==',propertyId)
  const snap=await q.get()
  const houses=snap.docs.map(d=>({...d.data(),id:d.id})).filter(h=>propertyOf(h)===propertyId)
  if(houses.length>200)fail(413,'This property exceeds the current API response limit.')
  return houses
}
async function getPayments(db,ids,month){
  const results=[]
  for(let i=0;i<ids.length;i+=30){
    const q=db.collection('rentPayments').where('houseId','in',ids.slice(i,i+30))
    let s
    try{s=await q.where('month','==',month).get()}catch(e){if(![9,'9','failed-precondition','FAILED_PRECONDITION'].includes(e.code))throw e;s=await q.get()}
    results.push(...s.docs.map(d=>({...d.data(),id:d.id})).filter(p=>p.month===month&&ids.includes(p.houseId)))
  }
  if(results.length>1000)fail(413,'This period exceeds the current API response limit.')
  return results
}
function monthInput(input,now){
  const month=clean(input.month,7)
  if(!isRentMonth(month)||month>indiaMonth(now))fail(400,'Use a valid current or previous month (YYYY-MM).')
  return month
}
function parseAmount(v) {
  if(typeof v!=='number'||!Number.isFinite(v)||v<=0||!Number.isSafeInteger(Math.round(v*100))||Math.abs(v*100-Math.round(v*100))>1e-6)fail(400,'Enter a positive numeric amount with up to two decimals.')
  return v
}
async function submit({db,key,secret,ref,log,propertyId,input,now}){
  const houseId=clean(input.houseId,300),month=monthInput(input,now),amount=parseAmount(input.amount)
  const date=clean(input.dateSent,10),receiver=clean(input.receiver,80),requestId=clean(input.requestId,100)
  if(!validId(houseId)||!validDate(date,indiaDate(now))||!receiver||/[\x00-\x1f]/.test(receiver)||!/^[-_a-zA-Z0-9]{12,100}$/.test(requestId))fail(400,'House, date, receiver and unique requestId are required.')
  const id='API-'+digest(ref.id+'|'+requestId), paymentRef=db.collection('rentPayments').doc(id)
  const houseRef=db.collection('houses').doc(houseId)
  const lockRef=db.collection('dadLiteEntryLocks').doc(digest(houseId+'|'+month))
  return db.runTransaction(async tx=>{
    const [authSnap,houseSnap,prior]=await Promise.all([tx.get(ref),tx.get(houseRef),tx.get(paymentRef),tx.get(lockRef)])
    const current=authSnap.data()
    if(!validKey(current,secret))fail(401,'Invalid API key.')
    checkActive(current,Date.now());checkAction(current,'rent.submit',propertyId)
    if(!houseSnap.exists||propertyOf(houseSnap.data())!==propertyId)fail(404,'House not in assigned property.')
    const house=houseSnap.data()
    if(prior.exists){
      const p=prior.data()
      if(p.houseId!==houseId||p.month!==month||p.amount!==amount||p.dateSent!==date||p.cashReceivedBy!==receiver||p.propertyId!==propertyId)fail(409,'Request ID was already used for different details.')
      const result={paymentId:id,reference:p.applicationNumber,status:p.status,amount:p.amount,alreadySubmitted:true}
      tx.update(log,{status:200,outcome:'success',completedAt:now,changes:null,result:{paymentId:id,alreadySubmitted:true}})
      return result
    }
    if(house.status!=='occupied'||!house.currentTenantId)fail(409,'House is not currently occupied.')
    const [payments,history]=await Promise.all([tx.get(db.collection('rentPayments').where('houseId','==',houseId)),moveInMonth(house)===month?tx.get(houseRef.collection('history')):Promise.resolve({docs:[]})])
    const review=history.docs.some(d=>{const h=d.data();return h.month==null&&h.movedOutAt!=null&&activeInMonth(h,month)})
    const row=liteHouseRow(houseId,house,payments.docs.map(d=>d.data()),month,indiaMonth(now),review)
    if(!row.balance.canSubmit)fail(409,'No new payment can be entered for this month; owner review may be required.')
    if(typeof input.tenancyKey!=='string'||input.tenancyKey!==row.tenancyKey)fail(409,'Refresh the current rent balance and tenancy key before submitting.')
    if(amount>row.balance.outstanding)fail(409,'Amount exceeds outstanding rent.')
    const reference='RENT-API-'+indiaDate(now).replaceAll('-','')+'-'+id.slice(4,16).toUpperCase()
    const data={houseId,propertyId,tenantId:house.currentTenantId,month,amount,dateSent:date,mode:'cash',cashReceivedBy:receiver,paidBy:'',notes:'API integration submission',neighborHouseId:null,neighborCollectedBy:null,proofUrl:null,applicationNumber:reference,status:'waiting_approval',uploadedByOwner:true,recordedBy:{uid:'api:'+ref.id,name:current.name},entrySource:'integration_api',integrationKeyId:ref.id,rejectionReason:null,submittedAt:now,approvedAt:null,actionedBy:null}
    tx.create(paymentRef,data)
    tx.set(lockRef,{houseId,month,lastPaymentId:id,updatedAt:now})
    tx.create(db.collection('activityLog').doc(id),{action:'submitted',entityType:'rent',entityId:id,propertyId,performedBy:'api:'+ref.id,performedByName:current.name,details:'API rent entry for '+month,timestamp:now})
    tx.update(log,{status:200,outcome:'success',completedAt:now,changes:{collection:'rentPayments',id,houseId,month,amount,status:'waiting_approval'},result:{paymentId:id,reference}})
    return {paymentId:id,reference,status:'waiting_approval',amount,alreadySubmitted:false}
  })
}
export async function runIntegrationRequest({db,header,input,now=Date.now()}){
  const {id,secret}=parseToken(header)
  if(!input||typeof input!=='object'||Array.isArray(input))fail(400,'JSON object required.')
  const action=ACTIONS.includes(input.action)?input.action:'unknown'
  const propertyId=clean(input.propertyId,300),month=isRentMonth(input.month)?input.month:null
  const ref=keyRef(db,id)
  const log=ref.collection('requests').doc(randomUUID())
  // Authenticate before creating any logs, so anonymous guesses cannot flood
  // the owner's log. Every authenticated request gets a durable start record.
  const authResult=await db.runTransaction(async tx=>{
    const s=await tx.get(ref),k=s.data()
    if(!s.exists||!validKey(k,secret))fail(401,'Invalid API key.')
    const count=now-Number(k.windowStart||0)<60000?Number(k.windowCount||0):0
    if(count>=60){
      if(!k.rateLimitedAt||now-k.rateLimitedAt>=60000) {
        tx.update(ref,{rateLimitedAt:now})
        tx.create(log,{createdAt:now,action:'rate_limit',status:429,outcome:'failed',completedAt:now,changes:null,error:'Further requests in this window were rate limited'})
      }
      return null
    }
    tx.update(ref,{windowStart:count? k.windowStart:now,windowCount:count+1,lastUsedAt:now})
    tx.create(log,{createdAt:now,action,propertyId:validId(propertyId)?propertyId:null,month,houseId:validId(input.houseId)?input.houseId:null,paymentId:validId(input.paymentId)?input.paymentId:null,status:null,outcome:'started',completedAt:null,changes:null})
    return k
  })
  if(!authResult)fail(429,'API key rate limit reached. Retry in a minute.')
  try{
    const key=authResult
    checkActive(key,now);checkAction(key,action,propertyId)
    let result
    if(action==='connection.check')result={ok:true,version:'v1',keyId:id,scopes:key.scopes,propertyIds:key.propertyIds,expiresAt:key.expiresAt}
    else if(action==='rent.submit')return await submit({db,key,secret,ref,log,propertyId,input,now})
    else if(action==='rent.approve'||action==='rent.reject'){
      const decision=action==='rent.approve'?'approved':'rejected'
      const paymentId=clean(input.paymentId,300)
      if(!validId(paymentId))fail(400,'Select a valid payment ID.')
      const decisionResult=await decideRentPayment({db,uid:'api:'+id,input:{paymentId,decision,reason:input.reason,neighborCollectedBy:input.neighborCollectedBy},now,
        authorize:async({tx,propertyId:actual,house,payment})=>{
          const current=(await tx.get(ref)).data()
          if(!validKey(current,secret))fail(401,'Invalid API key.')
          checkActive(current,Date.now());checkAction(current,action,propertyId)
          if(actual!==propertyId)fail(404,'Payment not in assigned property.')
          if(decision==='approved'&&payment.status==='waiting_approval'){
            if(house.status!=='occupied'||!house.currentTenantId||payment.tenantId!==house.currentTenantId||!isRentMonth(payment.month)||payment.month>indiaMonth(now))fail(409,'Payment needs manual owner review.')
            const [all,history]=await Promise.all([tx.get(db.collection('rentPayments').where('houseId','==',payment.houseId)),moveInMonth(house)===payment.month?tx.get(db.collection('houses').doc(payment.houseId).collection('history')):Promise.resolve({docs:[]})])
            if(history.docs.some(d=>{const h=d.data();return h.month==null&&h.movedOutAt!=null&&activeInMonth(h,payment.month)}))fail(409,'Tenancy changed; manual owner review required.')
            const balance=currentHouseBalance(house,all.docs.map(d=>d.data()),payment.month,indiaMonth(now))
            if(!moveInMonth(house)&&payment.month!==indiaMonth(now)||typeof payment.amount!=='number'||parseAmount(payment.amount)>balance.outstanding||balance.status==='not_tracked')fail(409,'Payment exceeds tracked rent or needs owner review.')
          }
          return {uid:'api:'+id,name:current.name}
        },
        onDecision:(tx,result,payment)=>tx.update(log,{status:200,outcome:'success',completedAt:now,changes:result.alreadyDecided?null:{collection:'rentPayments',id:paymentId,houseId:payment.houseId,month:payment.month,amount:payment.amount,status:decision},result:{paymentId,status:decision,alreadyDecided:!!result.alreadyDecided}})
      })
      return {paymentId,status:decisionResult.status,alreadyDecided:!!decisionResult.alreadyDecided}
    }
    else {
      const houses=await getHouses(db,propertyId)
      if(action==='houses.list')result={propertyId,houses:houses.map(h=>({id:h.id,door:String(h.internalDoorNumber||h.govtDoorNumber||''),status:h.status||null}))}
      else {
        const selectedMonth=monthInput(input,now)
        const payments=await getPayments(db,houses.map(h=>h.id),selectedMonth)
        const balances=await Promise.all(houses.filter(h=>h.status==='occupied').map(async h=>{
          const history=moveInMonth(h)===selectedMonth?await db.collection('houses').doc(h.id).collection('history').get():{docs:[]}
          const review=history.docs.some(d=>{const row=d.data();return row.month==null&&row.movedOutAt!=null&&activeInMonth(row,selectedMonth)})
          const row=liteHouseRow(h.id,h,payments.filter(p=>p.houseId===h.id),selectedMonth,indiaMonth(now),review)
          return {houseId:h.id,door:row.internalDoorNumber||row.govtDoorNumber,tenancyKey:row.tenancyKey,...row.balance}
        }))
        result={propertyId,month:selectedMonth,balances,payments:payments.map(p=>({paymentId:p.id,houseId:p.houseId,month:p.month,amount:p.amount,status:p.status,reference:p.applicationNumber||null}))}
      }
    }
    await log.update({status:200,outcome:'success',completedAt:Date.now(),result:{houses:result.houses?.length??result.balances?.length??null,payments:result.payments?.length??null}})
    return result
  }catch(err){
    const status=err.statusCode||500
    await log.update({status,outcome:'failed',completedAt:Date.now(),error:status>=500?'service_error':'request_rejected'})
    throw err
  }
}
