import { createHash, randomUUID } from 'node:crypto'
import { activeInMonth, currentHouseBalance, indiaMonth, isRentMonth, moveInMonth } from './rentBalance.js'

const DEFAULT_RECEIVERS = ['Deepu', 'Rajavel', 'Dada', 'Siva', 'Brother']
const clean = value => typeof value === 'string' ? value.trim() : ''
const fail = (statusCode, message) => { throw Object.assign(new Error(message), { statusCode }) }
const propertyIdOf = house => String(house.propertyId || 'default')
const occupied = house => String(house.status || '').toLowerCase().trim() === 'occupied'
const digest = value => createHash('sha256').update(value).digest('hex')
const tenancyKey = (id,house) => digest(id+'|'+(house.currentTenantId||'')+'|'+(moveInMonth(house)||''))
const positivePaise = value => {
  if (typeof value !== 'number' && typeof value !== 'string') return null
  if (typeof value === 'string' && !/^\d+(?:\.\d{1,2})?$/.test(value.trim())) return null
  const n = Number(value), cents = Math.round(n * 100)
  return Number.isSafeInteger(cents) && cents > 0 && Math.abs(n * 100 - cents) < 1e-6 ? cents : null
}
export function indiaDate(value = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(value))
  return ['year','month','day'].map(type=>parts.find(p=>p.type===type).value).join('-')
}
export function validDate(date, today) {
  if (!/^\d{4}-(0[1-9]|1[0-2])-([0-2]\d|3[01])$/.test(date)) return false
  const parsed = new Date(date + 'T00:00:00Z')
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0,10) === date && date <= today
}
export function dadLiteCanAccess(profile, propertyId) {
  if (profile?.role !== 'owner' || profile.appMode !== 'dad-lite' || profile.disabled === true) return false
  if (!Object.prototype.hasOwnProperty.call(profile, 'propertyAccess')) return true // legacy accounts
  return Array.isArray(profile.propertyAccess) && (profile.propertyAccess.includes('*') || profile.propertyAccess.includes(propertyId))
}
export function receiverOptions(config = {}) {
  const configured = Array.isArray(config.cashReceivers) ? config.cashReceivers : []
  return [...new Set([...DEFAULT_RECEIVERS, ...configured.map(clean)].filter(name=>name && name.length<=80 && name!=='Others'))]
}
function receiverFrom(input, config) {
  const receiver = clean(input.cashReceivedBy), other = clean(input.otherReceiver)
  if (receiver === 'Others' || (other && receiver === other)) {
    if (!other || other.length > 80 || /[\x00-\x1f]/.test(other)) fail(400, 'Enter the receiver name (up to 80 characters).')
    return other
  }
  if (!receiverOptions(config).includes(receiver)) fail(400, 'Select who received the rent.')
  return receiver
}
export function liteHouseRow(id, house, payments, month, now, needsReview = false) {
  const balance = currentHouseBalance({ ...house, status: occupied(house) ? 'occupied' : house.status }, payments, month, now)
  // No negative or guessed charge is submitted. Unknown old tenure and known
  // handovers need an owner to reconcile; pending entries must be resolved first.
  const review = needsReview || (!moveInMonth(house) && month !== now) || !house.currentTenantId
  const status = review && balance.status !== 'not_tracked' ? 'review' : balance.status
  const latest = review ? null : [...payments].filter(p=>p.month===month && ['approved','waiting_approval','rejected'].includes(p.status))
    .sort((a,b)=>Number(b.submittedAt||0)-Number(a.submittedAt||0))[0]
  const canSubmit = !review && balance.expected > 0 && balance.outstanding > 0 && balance.awaiting.length === 0 && !['not_tracked','vacant'].includes(status)
  return {
    id, propertyId: propertyIdOf(house), tenancyKey: tenancyKey(id,house), internalDoorNumber: String(house.internalDoorNumber || ''), govtDoorNumber: String(house.govtDoorNumber || ''),
    tenantName: house.tenantName || 'Tenant', rentAmount: balance.expected,
    balance: { status, expected: balance.expected, collected: balance.collected, pending: balance.pending, outstanding: balance.outstanding, pendingCount: balance.awaiting.length, canSubmit },
    latest: latest ? { status:latest.status, dateSent:latest.dateSent || null, applicationNumber:latest.applicationNumber || null,
      cashReceivedBy:latest.cashReceivedBy || latest.neighborCollectedBy || null,
      rejectionReason:latest.status==='rejected' ? String(latest.rejectionReason || '').slice(0,200) : null } : null,
  }
}
async function historyReview(db, id, house, month, tx) {
  if (moveInMonth(house) !== month) return false
  const query = db.collection('houses').doc(id).collection('history')
  const snap = tx ? await tx.get(query) : await query.get()
  return snap.docs.some(doc=> {const entry=doc.data();return entry.month==null && entry.movedOutAt!=null && activeInMonth(entry, month)})
}
async function monthlyPayments(db, ids, month) {
  const snapshots = []
  for (let i=0;i<ids.length;i+=30) {
    const query = db.collection('rentPayments').where('houseId','in',ids.slice(i,i+30))
    snapshots.push((async()=>{
      try { return await query.where('month','==',month).get() }
      catch(error) { if (![9,'9','failed-precondition','FAILED_PRECONDITION'].includes(error?.code)) throw error; return query.get() }
    })())
  }
  return (await Promise.all(snapshots)).flatMap(snap=>snap.docs.map(doc=>({...doc.data(),id:doc.id}))).filter(p=>p.month===month && ids.includes(p.houseId))
}
function validateMonth(month, now) {
  if (!isRentMonth(month) || month > now) fail(400, 'Select a valid current or previous rent month.')
}
export async function loadDadLiteRoster({db, profile, month, propertyId, now = indiaMonth()}) {
  validateMonth(month, now)
  if (profile?.role!=='owner'||profile.appMode!=='dad-lite'||profile.disabled===true) fail(403,'Lite access required.')
  if (propertyId && !dadLiteCanAccess(profile, propertyId)) fail(403,'Apartment access is not allowed.')
  const housesCollection = db.collection('houses')
  const unrestricted = !Object.prototype.hasOwnProperty.call(profile,'propertyAccess') || (Array.isArray(profile.propertyAccess) && profile.propertyAccess.includes('*'))
  const allowedIds = Array.isArray(profile.propertyAccess) ? profile.propertyAccess.filter(id=>typeof id==='string'&&id!=='*') : []
  const queries = propertyId && propertyId !== 'default'
    ? [housesCollection.where('propertyId','==',propertyId)]
    : (unrestricted || propertyId==='default' || allowedIds.includes('default'))
      ? [housesCollection] : [...new Set(allowedIds)].map(id=>housesCollection.where('propertyId','==',id))
  const [houseSnaps, configSnap] = await Promise.all([Promise.all(queries.map(q=>q.get())),db.collection('appConfig').doc('general').get()])
  const config = configSnap.data() || {}
  const properties = new Map((Array.isArray(config.properties)?config.properties:[]).map(p=>[String(p.id||'default'),String(p.name||'')]))
  const scoped = new Map(houseSnaps.flatMap(s=>s.docs).filter(doc=>{
    const h=doc.data(), id=propertyIdOf(h)
    return occupied(h) && dadLiteCanAccess(profile,id) && (!propertyId||propertyId===id)
  }).map(doc=>[doc.id,doc.data()]))
  const payments = scoped.size ? await monthlyPayments(db,[...scoped.keys()],month) : []
  const rows = await Promise.all([...scoped].map(async ([id,house])=>{
    const review = await historyReview(db,id,house,month)
    return liteHouseRow(id,house,payments.filter(p=>p.houseId===id),month,now,review)
  }))
  rows.sort((a,b)=>a.propertyId.localeCompare(b.propertyId)||a.internalDoorNumber.localeCompare(b.internalDoorNumber,undefined,{numeric:true}))
  const propertyList = [...new Set(rows.map(row=>row.propertyId))].map(id=>({
    id, name:properties.get(id) || (id==='default' ? config.apartmentName || 'Main apartment' : 'Apartment '+id)
  }))
  // Legacy cached clients still consume house and payment lists. Keep fields
  // minimal, and never reveal payer photos, proof or unrelated profile details.
  return {month,houses:rows,properties:propertyList,receivers:receiverOptions(config),payments:payments.map(p=>({
    id:p.id,houseId:p.houseId,status:p.status,dateSent:p.dateSent||null,cashReceivedBy:p.cashReceivedBy||null,submittedAt:p.submittedAt||0,entrySource:p.entrySource||null,
  }))}
}

export async function submitDadLiteRent({db, uid, input, now = Date.now()}) {
  const houseId = clean(input.houseId), month=clean(input.month), dateSent=clean(input.dateSent)
  const currentMonth=indiaMonth(now), today=indiaDate(now)
  validateMonth(month,currentMonth)
  if (!houseId || houseId.includes('/') || houseId.length>300 || !validDate(dateSent,today)) fail(400,'Choose a valid house and payment date (not in the future).')
  const requestId = input.requestId == null ? randomUUID() : clean(input.requestId)
  if (!/^[A-Za-z0-9_-]{12,100}$/.test(requestId)) fail(400,'Invalid entry reference. Reopen the rent entry.')
  const amountSpecified = input.amount != null && input.amount !== ''
  const requestedPaise = amountSpecified ? positivePaise(input.amount) : null
  if (amountSpecified && requestedPaise == null) fail(400,'Enter a valid positive amount (up to two decimal places).')
  const paymentId='LITE-'+digest(uid+'|'+requestId)
  const paymentRef=db.collection('rentPayments').doc(paymentId)
  const lockRef=db.collection('dadLiteEntryLocks').doc(digest(houseId+'|'+month))
  const houseRef=db.collection('houses').doc(houseId)
  return db.runTransaction(async tx=>{
    const [profileSnap,houseSnap,priorSnap,configSnap]=await Promise.all([
      tx.get(db.collection('users').doc(uid)),tx.get(houseRef),tx.get(paymentRef),
      tx.get(db.collection('appConfig').doc('general')),tx.get(lockRef)
    ])
    const profile=profileSnap.data()||{}, house=houseSnap.data()||{}
    if (profile.role!=='owner'||profile.appMode!=='dad-lite'||profile.disabled===true) fail(403,'Lite access required.')
    if (!houseSnap.exists) fail(404,'House not found.')
    if (!dadLiteCanAccess(profile,propertyIdOf(house))) fail(403,'Apartment access is not allowed.')
    const receiver=receiverFrom(input,configSnap.data()||{})
    if (priorSnap.exists) {
      const p=priorSnap.data()
      if (p.houseId!==houseId||p.month!==month||p.dateSent!==dateSent||p.cashReceivedBy!==receiver||(amountSpecified&&positivePaise(p.amount)!==requestedPaise)) fail(409,'This entry reference was used for a different payment. Reopen the form.')
      return {applicationNumber:p.applicationNumber, paymentId, status:p.status, amount:p.amount, alreadySubmitted:true}
    }
    if (input.tenancyKey && input.tenancyKey!==tenancyKey(houseId,house)) fail(409,'The tenancy changed. Refresh the rent list before submitting.')
    if (!occupied(house)||!house.currentTenantId) fail(409,'This house is not currently occupied. Contact the owner.')
    const [existing,review]=await Promise.all([
      tx.get(db.collection('rentPayments').where('houseId','==',houseId)),
      historyReview(db,houseId,house,month,tx),
    ])
    const payments=existing.docs.map(d=>d.data())
    const row=liteHouseRow(houseId,house,payments,month,currentMonth,review)
    if (!row.balance.canSubmit) {
      if (row.balance.pendingCount) fail(409,'A rent entry is waiting for approval. Wait for the owner to review it.')
      if (row.balance.status==='paid') fail(409,'This month’s rent is already paid.')
      fail(409,'This rent month needs owner review or is not tracked.')
    }
    const remaining=positivePaise(row.balance.outstanding)
    const amount=(requestedPaise??remaining)/100
    if (requestedPaise!=null && requestedPaise>remaining) fail(409,'The amount exceeds the current outstanding rent. Refresh and try again.')
    // Serializes Lite writes for the same house/month even if the query was empty.
    // All reads precede writes; the receipt and audit are committed atomically.
    const appNo='RENT-LITE-'+new Date(now).toISOString().slice(0,10).replaceAll('-','')+'-'+paymentId.slice(5,17).toUpperCase()
    const data={houseId,tenantId:house.currentTenantId,propertyId:propertyIdOf(house),month,amount,dateSent,mode:'cash',
      cashReceivedBy:receiver,paidBy:'',neighborHouseId:null,neighborCollectedBy:null,proofUrl:null,
      applicationNumber:appNo,status:'waiting_approval',uploadedByOwner:true,recordedBy:{uid,name:profile.name||'Lite collector'},
      entrySource:'dad_lite',rejectionReason:null,submittedAt:now,approvedAt:null,actionedBy:null}
    tx.create(paymentRef,data)
    tx.set(lockRef,{houseId,month,lastPaymentId:paymentId,updatedAt:now})
    tx.create(db.collection('activityLog').doc('LITE-'+paymentId.slice(5)),{
      action:'submitted',entityType:'rent',entityId:paymentId,propertyId:propertyIdOf(house),performedBy:uid,
      performedByName:profile.name||'Lite collector',details:'Lite submitted rent for '+(house.internalDoorNumber||houseId)+' for '+month,timestamp:now
    })
    return {applicationNumber:appNo,paymentId,status:'waiting_approval',amount,alreadySubmitted:false}
  })
}
