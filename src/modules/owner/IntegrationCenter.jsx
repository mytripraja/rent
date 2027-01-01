import { useEffect, useRef, useState } from 'react'
import { KeyRound, ShieldCheck, Copy, RefreshCw, ExternalLink, Pencil, Ban, ChevronDown } from 'lucide-react'
import { authedFetch } from '../../services/firebase'
import { useAuth } from '../../context/AuthContext'
import ExternalCredentials from './ExternalCredentials'
import { useToast } from '../shared/ui/Toast'
const endpoint='https://rent.deepusiva.com/api/v1/integration'
const access='/api/rental?route=integration-keys'
const permissions=[
 ['houses:read','Read house directory','Unit numbers and occupancy, not contact details.'],
 ['rent:read','Read rent balances and entries','Amounts, monthly status and receipt references.'],
 ['rent:submit','Submit cash rent','Create pending entries; requires rent read for the tenancy key.'],
 ['rent:approve','Approve rent','Financial write: creates linked accounting entries.'],
 ['rent:reject','Reject rent','Financial write: rejects a pending payment.'],
]
const blank=()=>({name:'',propertyIds:[],scopes:['rent:read'],expiryMode:'days',days:30,minutes:15,expiryDate:''})
const formatTime=t=>t?new Date(t).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'}):'—'
const formatDate=t=>{if(!t)return '';const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(t);return ['year','month','day'].map(type=>parts.find(p=>p.type===type).value).join('-')}
const statusClass=s=>s==='active'?'bg-emerald-100 text-emerald-800':s==='revoked'?'bg-red-100 text-red-800':'bg-amber-100 text-amber-900'
const control='w-full min-w-0 rounded-xl border border-[var(--rm-border)] bg-paper px-3 py-2.5 text-sm'
export default function IntegrationCenter(){
 const {user}=useAuth(),{showToast}=useToast()
 const [keys,setKeys]=useState([]),[properties,setProperties]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('')
 const [form,setForm]=useState(null),[editId,setEditId]=useState(''),[busy,setBusy]=useState(false),[secret,setSecret]=useState(null),[tab,setTab]=useState('keys')
 const [logKey,setLogKey]=useState(''),[logs,setLogs]=useState([]),[cursor,setCursor]=useState(null),[logLoading,setLogLoading]=useState(false),[logError,setLogError]=useState('')
 const sequence=useRef(0),lock=useRef(false)
 const admin=user?.role==='admin'&&user.disabled!==true
 async function refresh(){
  setLoading(true);setError('')
  try{const r=await authedFetch(access,{action:'list'});setKeys(r.keys||[]);setProperties(r.properties||[]);setLogKey(k=>k||(r.keys||[])[0]?.id||'')}
  catch(e){setError(e.message||'Unable to load API keys.')}
  finally{setLoading(false)}
 }
 useEffect(()=>{if(admin)refresh();return()=>{sequence.current++;setSecret(null)}},[user?.uid,admin])
 async function loadLogs(keyId,more=false){
  if(!keyId)return
  const seq=++sequence.current;setLogLoading(true);setLogError('');if(!more)setLogs([])
  try{const r=await authedFetch(access,{action:'logs',keyId,cursor:more?cursor:null});if(seq!==sequence.current)return;setLogs(old=>more?[...old,...r.logs]:r.logs);setCursor(r.nextCursor)}
  catch(e){if(seq===sequence.current)setLogError(e.message||'Unable to load logs.')}
  finally{if(seq===sequence.current)setLogLoading(false)}
 }
 useEffect(()=>{if(tab==='logs'&&admin)loadLogs(logKey);return()=>{sequence.current++}},[tab,logKey,admin])
 function start(k){
  setSecret(null);setEditId(k?.id||'')
  setForm(k?{name:k.name,propertyIds:k.propertyIds,scopes:k.scopes,expiryMode:'keep',days:30,minutes:15,expiryDate:k.expiresAt?formatDate(k.expiresAt-1):''}:blank())
 }
 function toggle(field,value){setForm(f=>({...f,[field]:f[field].includes(value)?f[field].filter(x=>x!==value):[...f[field],value]}))}
 async function save(e){
  e.preventDefault();if(lock.current||!form)return
  if((form.scopes.includes('rent:approve')||form.scopes.includes('rent:reject'))&&!window.confirm('This integration will be able to make rent decisions and may create accounting entries without your manual approval. Grant the selected permission?'))return
  lock.current=true;setBusy(true)
  try{const r=await authedFetch(access,{action:editId?'update':'create',keyId:editId,...form});if(r.token)setSecret({name:r.key.name,token:r.token});setForm(null);showToast({type:'success',message:editId?'Permissions updated':'API key created'});await refresh()}
  catch(e){showToast({type:'error',message:e.message||'Could not save key'})}
  finally{lock.current=false;setBusy(false)}
 }
 async function revoke(k){
  if(lock.current||!confirm('Revoke '+k.name+' immediately? Every application using this key will lose access.'))return
  lock.current=true;setBusy(true)
  try{await authedFetch(access,{action:'revoke',keyId:k.id});showToast({message:'API key revoked',type:'success'});await refresh()}
  catch(e){showToast({message:e.message,type:'error'})}finally{lock.current=false;setBusy(false)}
 }
 async function copy(value){try{await navigator.clipboard.writeText(value);showToast({message:'Copied',type:'success'})}catch{showToast({message:'Copy unavailable. Select the text manually.',type:'error'})}}
 if(!admin)return <div className="rm-card p-4">Only the super administrator can manage API keys.</div>
 const labels=id=>properties.find(p=>p.id===id)?.name||id
 return <div className="space-y-4 min-w-0">
  <header className="flex flex-wrap items-start justify-between gap-3"><div><h1 className="rm-workspace-heading">API access</h1><p className="rm-workspace-subtitle">Manage connected software, permissions and activity.</p></div><button type="button" className="rm-hero-button px-4 py-3 flex items-center gap-2" onClick={()=>{setTab('keys');start(null)}}><KeyRound size={18}/> Create API key</button></header>
  <div className="rm-card p-4 space-y-2"><div className="flex items-center justify-between gap-2"><span className="font-semibold">Integration endpoint</span><button type="button" className="rm-secondary-button p-2" aria-label="Copy integration endpoint" onClick={()=>copy(endpoint)}><Copy size={16}/></button></div><code className="block text-xs break-all">{endpoint}</code><p className="text-xs text-ink-soft">POST JSON with an Authorization: Bearer header. Keep keys on the connected software’s server, never in browser code.</p><a className="text-sm font-semibold text-brand inline-flex items-center gap-1" href="https://assistant.deepusiva.com" target="_blank" rel="noopener noreferrer">Open DS Assistant <ExternalLink size={14}/></a></div>
  <div className="flex gap-2 border-b border-[var(--rm-border)] overflow-x-auto">{[['keys','API keys'],['logs','Request monitor'],['external','External keys'],['guide','API guide']].map(([id,label])=><button type="button" key={id} onClick={()=>{setTab(id);setSecret(null)}} className={'px-3 py-3 font-semibold whitespace-nowrap text-sm '+(tab===id?'border-b-2 border-brand text-brand':'text-ink-soft')}>{label}</button>)}</div>
  {secret&&<section className="rm-card p-4 border-amber-400 space-y-3" role="status"><h2 className="font-bold">Copy your new key now</h2><p className="text-sm">The full secret is shown only once. Keep it in the destination server’s secret store.</p><textarea aria-label="New API key" className={control+' font-mono break-all'} readOnly rows={3} value={secret.token}/><div className="flex flex-wrap gap-2"><button type="button" onClick={()=>copy(secret.token)} className="rm-hero-button px-4 py-2">Copy key</button><button type="button" onClick={()=>setSecret(null)} className="rm-secondary-button px-4 py-2">Done</button></div></section>}
  {tab==='keys'&&<>
   {form&&<form onSubmit={save} className="rm-card p-4 sm:p-5 space-y-4"><h2 className="font-bold text-lg">{editId?'Edit permissions':'Create integration key'}</h2><label className="block text-sm font-semibold">Software / key name<input className={control+' mt-1'} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="DS Assistant" required maxLength={80}/></label>
    <fieldset className="space-y-2"><legend className="font-semibold text-sm mb-1">Allowed apartments</legend>{properties.map(p=><label key={p.id} className="flex items-center gap-3 text-sm p-2 rounded-lg bg-paper"><input type="checkbox" checked={form.propertyIds.includes(p.id)} onChange={()=>toggle('propertyIds',p.id)}/><span className="break-words">{p.name}</span></label>)}</fieldset>
    <fieldset className="space-y-2"><legend className="font-semibold text-sm mb-1">Permissions</legend>{permissions.map(([id,label,desc])=><label key={id} className="flex items-start gap-3 p-3 border border-[var(--rm-border)] rounded-xl"><input type="checkbox" className="mt-1 shrink-0" checked={form.scopes.includes(id)} onChange={()=>toggle('scopes',id)}/><span className="min-w-0"><strong className="text-sm">{label}</strong><small className="block text-ink-soft mt-1">{desc}</small></span></label>)}</fieldset>
    <label className="block text-sm font-semibold">Expiration<select className={control+' mt-1'} value={form.expiryMode} onChange={e=>setForm({...form,expiryMode:e.target.value})}>{editId&&<option value="keep">Keep current expiration</option>}<option value="minutes">Temporary (minutes)</option><option value="days">Temporary (number of days)</option><option value="date">Through a specific date (India time)</option><option value="permanent">Permanent until revoked</option></select></label>
    {form.expiryMode==='minutes'&&<label className="block text-sm font-semibold">Number of minutes<input className={control+' mt-1'} type="number" min="5" max="1440" required value={form.minutes} onChange={e=>setForm({...form,minutes:e.target.value})}/></label>}
    {form.expiryMode==='days'&&<label className="block text-sm font-semibold">Number of days<input className={control+' mt-1'} type="number" min="1" max="3650" required value={form.days} onChange={e=>setForm({...form,days:e.target.value})}/><div className="flex flex-wrap gap-2 mt-2">{[1,7,30,40,90].map(d=><button type="button" key={d} className="rm-secondary-button px-3 py-2 text-xs" onClick={()=>setForm({...form,days:d})}>{d} days</button>)}</div></label>}
    {form.expiryMode==='date'&&<label className="block text-sm font-semibold">Valid through<input className={control+' mt-1'} type="date" required value={form.expiryDate} onChange={e=>setForm({...form,expiryDate:e.target.value})}/></label>}
    <div className="flex flex-wrap gap-2"><button disabled={busy||!form.scopes.length||!form.propertyIds.length} className="rm-hero-button px-4 py-2.5 disabled:opacity-50">{busy?'Saving…':editId?'Save access':'Generate key'}</button><button type="button" disabled={busy} className="rm-secondary-button px-4 py-2.5" onClick={()=>setForm(null)}>Cancel</button></div>
   </form>}
   <div className="flex items-center justify-between"><h2 className="font-bold">Your keys ({keys.length})</h2><button type="button" onClick={refresh} aria-label="Refresh keys" disabled={loading} className="rm-secondary-button p-2"><RefreshCw size={16}/></button></div>
   {error&&<p role="alert" className="text-red-700 text-sm">{error}</p>}{loading&&<p className="text-sm">Loading…</p>}
   {!loading&&!keys.length&&!error&&<div className="rm-card p-5 text-sm">No keys yet. Create a separate key for each connected application.</div>}
   {keys.map(k=><article key={k.id} className="rm-card p-4 space-y-3"><div className="flex items-start gap-2"><div className="min-w-0 flex-1"><h3 className="font-bold break-words">{k.name}</h3><p className="text-xs text-ink-soft break-all">ID {k.id}</p></div><span className={'text-xs font-semibold px-2 py-1 rounded-full '+statusClass(k.status)}>{k.status}</span></div><div className="flex flex-wrap gap-1.5">{k.scopes.map(s=><span key={s} className="bg-paper rounded-md text-xs py-1 px-2 break-all">{s}</span>)}</div><p className="text-sm break-words">{k.propertyIds.map(labels).join(', ')}</p><div className="grid gap-2 sm:grid-cols-2 text-xs text-ink-soft"><span>Expires: {k.expiresAt===null?'Never':formatTime(k.expiresAt)}</span><span>Last request: {formatTime(k.lastUsedAt)}</span></div><div className="flex flex-wrap gap-2"><button type="button" className="rm-secondary-button px-3 py-2 text-xs" onClick={()=>{setLogKey(k.id);setTab('logs')}}>View requests</button>{!k.revokedAt&&<><button type="button" className="rm-secondary-button px-3 py-2 text-xs flex items-center gap-1" onClick={()=>start(k)}><Pencil size={14}/> Edit</button><button type="button" disabled={busy} className="rounded-lg border border-red-300 text-red-700 px-3 py-2 text-xs flex items-center gap-1" onClick={()=>revoke(k)}><Ban size={14}/> Revoke</button></>}</div></article>)}
  </>}
  {tab==='logs'&&<section className="space-y-3"><div className="rm-card p-4 space-y-2"><label className="block text-sm font-semibold">API key<select aria-label="Monitor API key" className={control+' mt-1'} value={logKey} onChange={e=>setLogKey(e.target.value)}><option value="">Choose key</option>{keys.map(k=><option key={k.id} value={k.id}>{k.name} ({k.id.slice(0,8)})</option>)}</select></label><button type="button" onClick={()=>loadLogs(logKey)} disabled={logLoading||!logKey} className="rm-secondary-button px-3 py-2">Refresh log</button><p className="text-xs text-ink-soft">Shows verified requests, failures, key changes and financial write results. Secrets and raw request payloads are not logged.</p></div>{logError&&<p role="alert" className="text-sm text-red-700">{logError}</p>}{logLoading&&<p className="text-sm">Loading requests…</p>}{!logs.length&&!logLoading&&<p className="rm-card p-4 text-sm">No requests for this key.</p>}{logs.map(l=><article key={l.id} className="rm-card p-4 space-y-2 min-w-0"><div className="flex justify-between gap-2"><h3 className="font-semibold break-all">{l.action}</h3><span className={'rounded-full px-2 py-1 text-xs '+(l.outcome==='success'?'bg-emerald-100 text-emerald-900':l.outcome==='failed'?'bg-red-100 text-red-900':'bg-amber-100 text-amber-900')}>{l.status??'Started'}</span></div><p className="text-xs text-ink-soft">{formatTime(l.createdAt)} · {l.outcome}</p><p className="text-xs break-words">{[l.propertyId&&labels(l.propertyId),l.month,l.houseId&&'House '+l.houseId,l.paymentId&&'Payment '+l.paymentId].filter(Boolean).join(' · ')}</p>{(l.changes||l.result)&&<details><summary className="text-sm font-semibold cursor-pointer">Result / changes <ChevronDown size={14} className="inline"/></summary><pre className="text-xs overflow-auto whitespace-pre-wrap break-all bg-paper p-3 rounded-lg mt-2">{JSON.stringify({changes:l.changes,result:l.result},null,2)}</pre></details>}</article>)}{cursor&&<button className="rm-secondary-button px-4 py-2" disabled={logLoading} onClick={()=>loadLogs(logKey,true)}>Load more</button>}</section>}
  {tab==='external'&&<ExternalCredentials/>}
  {tab==='guide'&&<section className="rm-card p-4 sm:p-5 space-y-3"><h2 className="font-bold flex gap-2 items-center"><ShieldCheck size={20}/> Server-to-server API v1</h2><p className="text-sm">Use one key per software. Pass a property ID selected for that key. Send only the data needed for the operation.</p>{[['connection.check','Verify key and see allowed apartments.'],['houses.list','propertyId'],['rent.list','propertyId, month (YYYY-MM)'],['rent.submit','propertyId, houseId, tenancyKey from rent.list, month, amount, dateSent, receiver, requestId (stable unique ID)'],['rent.approve','propertyId, paymentId, neighborCollectedBy (for neighbor mode)'],['rent.reject','propertyId, paymentId, reason']].map(([a,d])=><div key={a} className="border-t border-[var(--rm-border)] pt-3"><code className="font-bold text-sm break-all">{a}</code><p className="text-sm text-ink-soft break-words">{d}</p></div>)}<div className="bg-paper p-3 rounded-xl overflow-x-auto"><pre className="text-xs whitespace-pre-wrap break-all">{JSON.stringify({action:'rent.list',propertyId:'default',month:'2027-01'},null,2)}</pre></div></section>}
 </div>
}
