import { createCipheriv, createDecipheriv, randomBytes, randomUUID } from 'node:crypto'
const COLLECTION='externalIntegrationCredentials'
const fail=(statusCode,message)=>{throw Object.assign(new Error(message),{statusCode})}
const clean=(v,max)=>typeof v==='string'&&v.trim().length<=max?v.trim():''
const validId=v=>typeof v==='string'&&/^[a-f0-9-]{36}$/.test(v)
function encryptionKey(raw){
 if(typeof raw!=='string'||!(/^[a-f0-9]{64}$/.test(raw)))fail(503,'Credential encryption is not configured on this environment.')
 return Buffer.from(raw,'hex')
}
export function encryptCredential(id,value,raw){
 const key=encryptionKey(raw),iv=randomBytes(12)
 const cipher=createCipheriv('aes-256-gcm',key,iv)
 cipher.setAAD(Buffer.from('rental-manager-external-v1:'+id))
 const data=Buffer.concat([cipher.update(value,'utf8'),cipher.final()])
 return {version:1,iv:iv.toString('base64'),tag:cipher.getAuthTag().toString('base64'),ciphertext:data.toString('base64')}
}
// For future server-only provider adapters. No API route returns decrypted secrets.
export function decryptCredential(id,encrypted,raw){
 const decipher=createDecipheriv('aes-256-gcm',encryptionKey(raw),Buffer.from(encrypted.iv,'base64'))
 decipher.setAAD(Buffer.from('rental-manager-external-v1:'+id))
 decipher.setAuthTag(Buffer.from(encrypted.tag,'base64'))
 return Buffer.concat([decipher.update(Buffer.from(encrypted.ciphertext,'base64')),decipher.final()]).toString('utf8')
}
const meta=(id,d)=>({id,name:d.name,provider:d.provider,createdAt:d.createdAt,updatedAt:d.updatedAt||d.createdAt})
const isAdmin=p=>p?.role==='admin'&&p.disabled!==true
export async function manageExternalCredentials({db,uid,input,now=Date.now(),encryptionSecret=process.env.INTEGRATION_CREDENTIAL_ENCRYPTION_KEY}){
 if(!isAdmin((await db.collection('users').doc(uid).get()).data()))fail(403,'Administrator access required.')
 if(input.action==='list'){
  const snap=await db.collection(COLLECTION).orderBy('createdAt','desc').limit(100).get()
  return {configured:typeof encryptionSecret==='string'&&/^[a-f0-9]{64}$/.test(encryptionSecret),credentials:snap.docs.map(d=>meta(d.id,d.data()))}
 }
 if(!['create','replace','remove'].includes(input.action))fail(400,'Unknown credential action.')
 const id=input.action==='create'?randomUUID():input.id
 if(!validId(id))fail(400,'Select a saved credential.')
 const ref=db.collection(COLLECTION).doc(id)
 let record
 if(input.action!=='remove'){
  const name=clean(input.name,80),provider=clean(input.provider,80)
  const secret=typeof input.secret==='string'?input.secret:''
  if(!name||!provider||!secret.trim()||secret.length>8192)fail(400,'Provide a credential name, provider, and valid secret.')
  record={name,provider,encrypted:encryptCredential(id,secret,encryptionSecret)}
 }
 return db.runTransaction(async tx=>{
  const [p,s]=await Promise.all([tx.get(db.collection('users').doc(uid)),tx.get(ref)])
  if(!isAdmin(p.data()))fail(403,'Administrator access required.')
  if(input.action==='create')tx.create(ref,{...record,createdAt:now,updatedAt:now,createdBy:uid})
  else{
   if(!s.exists)fail(404,'Credential not found.')
   if(input.action==='remove')tx.delete(ref)
   else tx.update(ref,{...record,updatedAt:now,updatedBy:uid})
  }
  tx.create(db.collection('activityLog').doc('external-'+randomUUID()),{action:'external_credential_'+input.action,entityType:'integration',entityId:id,performedBy:uid,details:'External credential metadata updated; secret omitted',timestamp:now,propertyId:'system'})
  return {ok:true,id}
 })
}
