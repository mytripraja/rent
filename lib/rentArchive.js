import { createHash, randomUUID } from 'node:crypto'
import { isRentMonth } from './rentBalance.js'
export const RESET_MONTH = '2027-01'
const fail=(statusCode,message)=>{throw Object.assign(new Error(message),{statusCode})}
const admin=p=>p?.role==='admin'&&p.disabled!==true
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
const validId=v=>typeof v==='string'&&v.length>0&&v.length<=300&&!v.includes('/')&&!/[\x00-\x1f]/.test(v)
const propertyOf=h=>String(h.propertyId||'default')
const cents=n=>Number.isSafeInteger(Math.round(Number(n)*100))?Math.round(Number(n)*100):0
async function plan({db,propertyId,tx}){
  const read=ref=>tx?tx.get(ref):ref.get()
  const base=db.collection('houses')
  const houseSnap=await read(propertyId==='default'?base:base.where('propertyId','==',propertyId))
  const houses=houseSnap.docs.filter(d=>propertyOf(d.data())===propertyId)
  if(houses.length>80)fail(413,'Too many houses for an atomic reset. Contact support.')
  const snaps=await Promise.all(houses.map(h=>read(db.collection('rentPayments').where('houseId','==',h.id))))
  const all=snaps.flatMap(s=>s.docs)
  // Missing or malformed rent months are not guessed or eliminated.
  const old=all.filter(d=>isRentMonth(d.data().month)&&d.data().month<RESET_MONTH&&(!d.data().propertyId||d.data().propertyId===propertyId))
  const unknown=all.filter(d=>!isRentMonth(d.data().month)||(isRentMonth(d.data().month)&&d.data().month<RESET_MONTH&&d.data().propertyId&&d.data().propertyId!==propertyId))
  const updates=houses.filter(d=>!isRentMonth(d.data().rentTrackingStartMonth)||d.data().rentTrackingStartMonth<RESET_MONTH)
  // 2 writes per archived receipt + each tracking setting + batch and audit.
  // Leave headroom for Firestore transaction and request-size limits.
  if(old.length>180||old.length*2+updates.length+2>450)fail(413,'Too many rent entries for one atomic archive. No changes made; contact support to split safely.')
  const fingerprint=hash([
    propertyId,RESET_MONTH,
    houses.map(d=>[d.id,d.data().rentTrackingStartMonth||null,propertyOf(d.data())]).sort((a,b)=>a[0].localeCompare(b[0])),
    old.map(d=>[d.id,d.updateTime?.toMillis?.()||0,hash(d.data())]).sort((a,b)=>a[0].localeCompare(b[0]))
  ])
  const statuses=old.reduce((a,d)=>{const s=d.data().status;const key=['approved','waiting_approval','rejected','corrected'].includes(s)?s:'other';a[key]=(a[key]||0)+1;return a},{})
  const summary={propertyId,cutoff:RESET_MONTH,houseCount:houses.length,trackingUpdates:updates.length,archiveCount:old.length,unknownMonthCount:unknown.length,retainedCount:all.length-old.length,approvedAmount:old.filter(d=>d.data().status==='approved').reduce((n,d)=>n+cents(d.data().amount),0)/100,statuses,fingerprint}
  return {summary,old,updates}
}
export async function rentArchiveAdmin({db,uid,input,now=Date.now()}){
  if(!admin((await db.collection('users').doc(uid).get()).data()))fail(403,'Administrator access required.')
  const propertyId=input.propertyId
  if(!validId(propertyId))fail(400,'Select an apartment.')
  if(input.action==='preview'){
    const result=await plan({db,propertyId})
    return {summary:result.summary}
  }
  if(input.action==='archives'){
    const s=await db.collection('rentArchiveBatches').where('propertyId','==',propertyId).get()
    return {batches:s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.createdAt-a.createdAt)}
  }
  if(input.action==='export'){
    if(!validId(input.batchId))fail(400,'Select archive batch.')
    const b=await db.collection('rentArchiveBatches').doc(input.batchId).get()
    if(!b.exists||b.data().propertyId!==propertyId)fail(404,'Archive not found.')
    const s=await db.collection('rentPaymentArchive').where('batchId','==',input.batchId).get()
    const records=s.docs.map(d=>({id:d.id,...d.data()})).filter(d=>d.propertyId===propertyId)
    return {batch:{id:b.id,...b.data()},records}
  }
  if(input.action!=='archive'||input.confirmation!=='ARCHIVE 2026 RENT'||typeof input.fingerprint!=='string')fail(400,'Preview and confirm the archive first.')
  return db.runTransaction(async tx=>{
    if(!admin((await tx.get(db.collection('users').doc(uid))).data()))fail(403,'Administrator access required.')
    const {summary,old,updates}=await plan({db,propertyId,tx})
    if(summary.fingerprint!==input.fingerprint)fail(409,'The rent list changed. Refresh the preview before continuing.')
    if(summary.unknownMonthCount)fail(409,'Some rent entries have missing or invalid months. Resolve those entries before archiving.')
    if(!summary.houseCount)fail(404,'No houses found in this apartment.')
    if(!old.length&&!updates.length)return {ok:true,alreadyArchived:true,summary}
    const id=randomUUID()
    const batchRef=db.collection('rentArchiveBatches').doc(id)
    // Keep the exact original documents in a server-only archive. Copy and
    // removal are in the same transaction; never touch journal lines, tenants,
    // house history, bills, security, documents or advance payments.
    for(const d of old){
      tx.create(db.collection('rentPaymentArchive').doc(d.id),{original:d.data(),originalId:d.id,propertyId,batchId:id,archivedAt:now,archivedBy:uid})
      tx.delete(db.collection('rentPayments').doc(d.id))
    }
    for(const d of updates)tx.update(db.collection('houses').doc(d.id),{rentTrackingStartMonth:RESET_MONTH,rentTrackingStartMonthUpdatedAt:now,rentTrackingStartMonthUpdatedBy:uid})
    const batch={...summary,createdAt:now,createdBy:uid}
    tx.create(batchRef,batch)
    tx.create(db.collection('activityLog').doc('rent-archive-'+id),{action:'archived',entityType:'rent',entityId:id,propertyId,performedBy:uid,details:'Archived '+old.length+' pre-2027 rent entries; updated '+updates.length+' rent tracking settings; kept linked journals.',timestamp:now})
    return {ok:true,batchId:id,summary}
  })
}
