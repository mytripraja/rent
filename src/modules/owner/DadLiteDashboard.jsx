import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, CircleDollarSign, LogOut, RotateCcw, Search, Send, Clock3, X, AlertCircle, Building2 } from 'lucide-react'
import { currentMonthStr } from '../../services/rentService'
import { authedFetch } from '../../services/firebase'
import { useAuth } from '../../context/AuthContext'
import { logout } from '../../services/authService'
import { useToast } from '../shared/ui/Toast'
import { isRentMonth, shiftRentMonth } from '../../../lib/rentBalance.js'

const STATUS = {
  paid: { label:'Paid', className:'bg-green-100 text-green-800' },
  waiting_approval: { label:'Waiting approval', className:'bg-amber-100 text-amber-900' },
  partial: { label:'Part paid', className:'bg-orange-100 text-orange-900' },
  not_paid: { label:'Not paid', className:'bg-red-50 text-red-800' },
  rejected: { label:'Rejected', className:'bg-red-100 text-red-800' },
  not_tracked: { label:'Not tracked', className:'bg-slate-100 text-slate-700' },
  no_due: { label:'No rent due', className:'bg-slate-100 text-slate-700' },
  vacant: { label:'No rent due', className:'bg-slate-100 text-slate-700' },
  review: { label:'Owner review', className:'bg-slate-100 text-slate-700' },
}
const money = value => '₹'+Number(value||0).toLocaleString('en-IN',{maximumFractionDigits:2})
const todayStr = () => {
  const parts = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date())
  return ['year','month','day'].map(type=>parts.find(p=>p.type===type).value).join('-')
}
const monthLabel = month => new Date(month+'-01T12:00:00').toLocaleDateString('en-IN',{month:'long',year:'numeric'})
const newRequestId = () => typeof crypto.randomUUID==='function' ? crypto.randomUUID() : [...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('')

function classify(row) {
  return ['review','not_tracked','no_due','vacant'].includes(row.balance?.status) ? 'review' : row.balance?.canSubmit ? 'due' : row.balance?.status === 'paid' ? 'paid' : row.balance?.pendingCount ? 'waiting' : 'review'
}

export default function DadLiteDashboard() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [month,setMonth] = useState(currentMonthStr)
  const [snapshot,setSnapshot] = useState(null)
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState('')
  const [property,setProperty] = useState('all')
  const [filter,setFilter] = useState('all')
  const [query,setQuery] = useState('')
  const [selected,setSelected] = useState(null)
  const [form,setForm] = useState(null)
  const [saving,setSaving] = useState(false)
  const [entryError,setEntryError] = useState('')
  const [confirmation,setConfirmation] = useState(null)
  const loadSeq=useRef(0), savingLock=useRef(false)
  const scope=JSON.stringify([user?.uid,user?.propertyAccess,user?.appMode,user?.disabled,month])
  const activeScope=useRef(scope); activeScope.current=scope
  const data = snapshot?.scope===scope ? snapshot.data : null

  async function load({quiet=false}={}) {
    const seq=++loadSeq.current
    setLoading(true); setError('')
    try {
      const result=await authedFetch('/api/dad-lite',{action:'roster',month})
      if(loadSeq.current!==seq || activeScope.current!==scope) return
      if(!Array.isArray(result.houses)||result.houses.some(h=>!h.balance)) throw new Error('The rent list is updating. Refresh shortly.')
      setSnapshot({scope,data:result})
      if(property!=='all'&&!result.properties?.some(p=>p.id===property))setProperty('all')
    } catch(err) {
      if(loadSeq.current===seq&&activeScope.current===scope) {
        setError(err?.message||'Could not load the rent list.')
        if(quiet)showToast({message:'Could not refresh. Try again.',type:'error'})
      }
    } finally { if(loadSeq.current===seq&&activeScope.current===scope)setLoading(false) }
  }
  useEffect(()=>{
    setSelected(null);setForm(null);setEntryError('');setConfirmation(null);setFilter('all')
    load()
    return ()=>{loadSeq.current++}
  },[scope])

  const houses=data?.houses||[]
  const properties=data?.properties||[]
  const receivers=data?.receivers||[]
  const names=new Map(properties.map(p=>[p.id,p.name]))
  const propertyRows=houses.filter(h=>property==='all'||h.propertyId===property)
  const counts=propertyRows.reduce((a,h)=>{a[classify(h)]++;return a},{paid:0,waiting:0,due:0,review:0})
  const visible=useMemo(()=>propertyRows.filter(h=>{
    const q=query.trim().toLowerCase()
    return (filter==='all'||classify(h)===filter)&&(!q||[h.tenantName,h.internalDoorNumber,h.govtDoorNumber].some(v=>String(v||'').toLowerCase().includes(q)))
  }),[propertyRows,query,filter])

  function changeMonth(value){
    if(!savingLock.current&&isRentMonth(value)&&value<=currentMonthStr()&&value!==month){setSelected(null);setMonth(value)}
  }
  function openPayment(house) {
    if(!house.balance?.canSubmit||savingLock.current||loading||error)return
    const receiver=receivers.find(r=>r.toLowerCase()===String(user?.name||'').trim().toLowerCase())||''
    setEntryError('');setSelected(house)
    setForm({amount:String(house.balance.outstanding),dateSent:todayStr(),receiver,otherReceiver:'',requestId:newRequestId()})
  }
  function closePayment(){if(!savingLock.current){setSelected(null);setEntryError('')}}
  async function submit(event){
    event.preventDefault()
    if(!selected||!form||savingLock.current)return
    const amount=Number(form.amount)
    if(!Number.isFinite(amount)||amount<=0||amount>selected.balance.outstanding||Math.abs(amount*100-Math.round(amount*100))>1e-6){setEntryError('Enter an amount up to the remaining rent.');return}
    if(!form.receiver||(form.receiver==='Others'&&!form.otherReceiver.trim())){setEntryError('Choose who received the rent.');return}
    savingLock.current=true;setSaving(true);setEntryError('')
    try {
      const result=await authedFetch('/api/dad-lite',{
        action:'submit-rent',houseId:selected.id,tenancyKey:selected.tenancyKey,month,amount,
        dateSent:form.dateSent,cashReceivedBy:form.receiver,otherReceiver:form.otherReceiver.trim(),requestId:form.requestId,
      })
      if(activeScope.current!==scope)return
      const received=Number(result.amount||amount)
      setConfirmation({tenant:selected.tenantName,door:selected.internalDoorNumber||selected.govtDoorNumber,amount:received,reference:result.applicationNumber,status:result.status||'waiting_approval'})
      setSnapshot(previous=>{
        if(previous?.scope!==scope)return previous
        return {...previous,data:{...previous.data,houses:previous.data.houses.map(h=>h.id!==selected.id?h:{
          ...h,balance:{...h.balance,status:result.status==='waiting_approval'?'waiting_approval':'review',
            pending:result.status==='waiting_approval'?received:h.balance.pending,pendingCount:result.status==='waiting_approval'?1:0,canSubmit:false},
          latest:{status:result.status||'waiting_approval',applicationNumber:result.applicationNumber,dateSent:form.dateSent,cashReceivedBy:form.receiver==='Others'?form.otherReceiver:form.receiver},
        })}}
      })
      setSelected(null);showToast({message:result.alreadySubmitted?'Entry already recorded':'Rent entry sent for approval',type:'success'})
      load({quiet:true})
    } catch(err) {
      if(activeScope.current===scope){
        setEntryError(err?.message||'Could not submit. Retry with the same entry.')
        if(err?.status===409)load({quiet:true})
      }
    } finally {savingLock.current=false;setSaving(false)}
  }

  return <div className="min-h-screen -m-4 sm:-m-6 lg:-m-8 bg-[#f4f7f3] text-[#182b24]">
    <header className="sticky top-0 z-40 bg-[#123b2c] text-white shadow">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0"><p className="text-xs text-white/75">Rental Manager · Lite</p><h1 className="text-xl font-bold truncate">Rent collection</h1></div>
        <div className="flex gap-2">
          <button type="button" onClick={()=>load({quiet:true})} disabled={loading||saving} className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center disabled:opacity-50" aria-label="Refresh rent list"><RotateCcw size={20} className={loading?'animate-spin':''}/></button>
          <button type="button" onClick={logout} disabled={saving} className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center" aria-label="Log out"><LogOut size={20}/></button>
        </div>
      </div>
    </header>
    <main className="max-w-3xl mx-auto px-3 sm:px-4 py-4 pb-12 space-y-4">
      <section className="bg-white rounded-2xl border border-[#dce5dc] p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2"><div><p className="text-sm text-[#63736a]">Signed in as</p><h2 className="font-bold text-lg break-words">{user?.name||'Rent collector'}</h2></div><span className="text-xs font-medium text-[#38744f] bg-green-50 px-2.5 py-1 rounded-full">Rent entry only</span></div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <button type="button" onClick={()=>changeMonth(shiftRentMonth(month,-1))} disabled={saving} className="w-12 h-12 border border-[#dce5dc] rounded-xl flex items-center justify-center" aria-label="Previous month"><ChevronLeft size={24}/></button>
          <div className="text-center"><p className="font-bold text-lg">{monthLabel(month)}</p><input type="month" aria-label="Rent month" value={month} max={currentMonthStr()} onChange={e=>changeMonth(e.target.value)} className="mt-1 rounded-lg px-2 py-1 text-sm border border-[#dce5dc] bg-white text-[#182b24]"/></div>
          <button type="button" onClick={()=>changeMonth(shiftRentMonth(month,1))} disabled={month>=currentMonthStr()||saving} className="w-12 h-12 border border-[#dce5dc] rounded-xl flex items-center justify-center disabled:opacity-35" aria-label="Next month"><ChevronRight size={24}/></button>
        </div>
        {data&&<div className="mt-4 grid grid-cols-3 gap-2">{[['due','To collect','bg-red-50 text-red-800'],['waiting','Waiting','bg-amber-50 text-amber-900'],['paid','Paid','bg-green-50 text-green-800']].map(([key,label,cls])=><button key={key} type="button" aria-pressed={filter===key} onClick={()=>setFilter(filter===key?'all':key)} className={'rounded-xl p-3 text-left border '+cls+(filter===key?' border-current':' border-transparent')}><p className="text-xs font-semibold">{label}</p><p className="text-2xl font-bold">{counts[key]}</p></button>)}</div>}
      </section>
      {confirmation&&<section role="status" className="rounded-2xl border border-green-200 bg-green-50 p-4 flex gap-3 items-start"><Check className="text-green-800 shrink-0" size={23}/><div className="min-w-0 flex-1"><p className="font-bold text-green-900">{confirmation.status==='waiting_approval'?'Entry submitted for approval':'Entry already recorded'}</p><p className="text-sm mt-1">{confirmation.door||confirmation.tenant} · {money(confirmation.amount)}</p><p className="text-xs mt-1 break-all">Reference: {confirmation.reference}</p></div><button type="button" onClick={()=>setConfirmation(null)} aria-label="Dismiss confirmation"><X size={19}/></button></section>}
      {error&&<div role="alert" className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-2"><AlertCircle className="shrink-0 text-red-700" size={20}/><div><p className="text-sm">{error}</p><button type="button" onClick={()=>load({quiet:!!data})} className="font-semibold underline mt-2">Retry</button></div></div>}
      {loading&&!data ? <p role="status" className="bg-white border border-[#dce5dc] rounded-xl p-7 text-center text-sm">Loading rent list…</p> : data&&<>
        <section className="space-y-2">
          {properties.length>1&&<label className="flex gap-2 items-center bg-white border border-[#dce5dc] p-3 rounded-xl"><Building2 size={20} className="text-[#63736a]"/><select aria-label="Apartment" value={property} onChange={e=>setProperty(e.target.value)} className="w-full bg-white text-[#182b24]"><option value="all">All assigned apartments</option>{properties.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>}
          <div className="flex items-center gap-2 rounded-xl bg-white border border-[#dce5dc] px-3"><Search size={20} className="text-[#63736a] shrink-0"/><input aria-label="Search house or tenant" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search house or tenant" className="min-w-0 w-full py-3 border-0 bg-white text-[#182b24]"/></div>
          <div className="flex justify-between items-center gap-2"><p className="text-sm text-[#63736a]">{visible.length} of {propertyRows.length} houses</p><div className="flex gap-2">{counts.review>0&&<button type="button" aria-pressed={filter==='review'} onClick={()=>setFilter(filter==='review'?'all':'review')} className="text-sm underline">Review ({counts.review})</button>}{filter!=='all'&&<button type="button" onClick={()=>setFilter('all')} className="text-sm font-semibold underline">Show all</button>}</div></div>
        </section>
        {!visible.length&&<p className="rounded-xl bg-white border border-[#dce5dc] p-6 text-center text-sm">No houses match. {houses.length?'Clear the filters.':'Contact the owner if your apartment is missing.'}</p>}
        <div className="space-y-3">
          {visible.map(h=>{
            const b=h.balance, status=STATUS[b.status]||STATUS.review
            return <article key={h.id} className="bg-white border border-[#dce5dc] rounded-2xl shadow-sm p-4">
              <div className="flex gap-3 items-start"><div className="min-w-12 px-2 h-12 flex items-center justify-center rounded-xl bg-[#eaf3e9] font-bold text-[#205538]">{h.internalDoorNumber||h.govtDoorNumber||'—'}</div><div className="min-w-0 flex-1"><h3 className="font-bold text-base break-words">{h.tenantName}</h3>{properties.length>1&&<p className="text-xs text-[#63736a] break-words">{names.get(h.propertyId)||h.propertyId}</p>}<p className={'inline-block mt-1 rounded-full px-2.5 py-1 text-xs font-semibold '+status.className}>{status.label}</p></div>{b.status==='paid'&&<Check size={23} className="text-green-700 shrink-0"/>}</div>
              {b.expected>0&&b.status!=='review'&&<div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#e3e9e2] pt-3"><div><p className="text-xs text-[#63736a]">Rent for month</p><p className="font-semibold">{money(b.expected)}</p></div><div><p className="text-xs text-[#63736a]">Still outstanding</p><p className="font-bold text-lg">{money(b.outstanding)}</p></div>{(b.collected>0||b.pendingCount>0)&&<><div><p className="text-xs text-[#63736a]">Approved received</p><p className="font-semibold">{money(b.collected)}</p></div><div><p className="text-xs text-[#63736a]">Waiting approval</p><p className="font-semibold">{money(b.pending)}</p></div></>}</div>}
              {h.latest&&<div className="mt-3 text-xs text-[#63736a] break-words">{h.latest.dateSent&&'Last entry: '+h.latest.dateSent}{h.latest.cashReceivedBy&&' · Received by '+h.latest.cashReceivedBy}{b.status==='rejected'&&h.latest.rejectionReason&&<p className="text-red-700 mt-1">{h.latest.rejectionReason}</p>}</div>}
              {b.canSubmit?<button type="button" onClick={()=>openPayment(h)} disabled={loading||saving||!!error} className="mt-3 w-full min-h-14 rounded-xl bg-[#17653c] text-white font-bold flex items-center justify-center gap-2 disabled:opacity-55"><CircleDollarSign size={22}/>{b.status==='partial'?'Record remaining rent':'Record rent received'}</button>:b.pendingCount>0?<p className="mt-3 bg-amber-50 text-amber-900 rounded-xl px-3 py-3 text-sm flex items-center gap-2"><Clock3 size={18}/> Waiting for owner approval</p>:b.status==='review'?<p className="mt-3 bg-slate-100 rounded-xl p-3 text-sm">Ask the owner to review this month.</p>:null}
            </article>
          })}
        </div>
      </>}
    </main>
    {selected&&form&&<div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-label="Record rent received">
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[92dvh] overflow-y-auto p-5 pb-7">
        <div className="flex items-start justify-between gap-3 mb-4"><div><h2 className="text-xl font-bold break-words">{selected.tenantName}</h2><p className="text-sm text-[#63736a]">House {selected.internalDoorNumber||selected.govtDoorNumber} · {monthLabel(month)}</p><p className="text-sm font-medium mt-1">Outstanding: {money(selected.balance.outstanding)}</p></div><button type="button" onClick={closePayment} disabled={saving} aria-label="Close entry" className="p-3 rounded-xl bg-slate-100"><X size={20}/></button></div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm font-semibold">Amount actually received (₹)<input type="number" min="0.01" max={selected.balance.outstanding} step="0.01" inputMode="decimal" required value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} disabled={saving} className="mt-1 w-full rounded-xl border border-[#dce5dc] bg-white py-3 px-3 text-xl font-bold text-[#182b24]"/></label>
          <label className="block text-sm font-semibold">Payment date<input type="date" required max={todayStr()} value={form.dateSent} onChange={e=>setForm({...form,dateSent:e.target.value})} disabled={saving} className="mt-1 w-full rounded-xl border border-[#dce5dc] bg-white py-3 px-3 text-base text-[#182b24]"/></label>
          <label className="block text-sm font-semibold">Received by<select required value={form.receiver} onChange={e=>setForm({...form,receiver:e.target.value,otherReceiver:e.target.value==='Others'?form.otherReceiver:''})} disabled={saving} className="mt-1 w-full rounded-xl border border-[#dce5dc] bg-white py-3 px-3 text-base text-[#182b24]"><option value="">Choose person</option>{receivers.map(name=><option key={name}>{name}</option>)}<option>Others</option></select></label>
          {form.receiver==='Others'&&<label className="block text-sm font-semibold">Receiver name<input required maxLength={80} value={form.otherReceiver} onChange={e=>setForm({...form,otherReceiver:e.target.value})} disabled={saving} className="mt-1 w-full rounded-xl border border-[#dce5dc] bg-white py-3 px-3 text-base text-[#182b24]"/></label>}
          {entryError&&<p role="alert" className="bg-red-50 rounded-xl p-3 text-sm text-red-800">{entryError}</p>}
          <p className="bg-slate-50 rounded-xl py-3 px-3 text-sm">Cash rent entry only. It becomes approved rent after the owner verifies it.</p>
          <button disabled={saving} className="w-full min-h-14 rounded-xl bg-[#17653c] text-white font-bold flex items-center justify-center gap-2 disabled:opacity-60"><Send size={19}/>{saving?'Submitting…':'Submit for approval'}</button>
        </form>
      </div>
    </div>}
  </div>
}
