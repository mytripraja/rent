import { useEffect, useMemo, useState } from 'react'
import { Search, ReceiptText, RefreshCw } from 'lucide-react'
import { getTenantRentHistory } from '../../services/rentService'
import { sumMoney } from '../../../lib/rentBalance.js'
import ApprovalStatusBadge from '../shared/ApprovalStatusBadge'
import { useAuth } from '../../context/AuthContext'
import RentReceipt from '../shared/RentReceipt'

const money = amount => '₹' + Number(amount).toLocaleString('en-IN')

export default function RentHistory() {
  const { user } = useAuth()
  const [result, setResult] = useState(null)
  const [receiptPayment, setReceiptPayment] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [query, setQuery] = useState('')
  const [monthFilter, setMonthFilter] = useState('')
  const scope = JSON.stringify([user?.uid, user?.houseId, user?.tenantPermissions?.rent, user?.tenantPermissions?.rentDetails])

  useEffect(() => {
    let active = true
    setReceiptPayment(null); setResult(null)
    if (user?.houseId) getTenantRentHistory().then(data => {
      if (active) setResult({ scope, data })
    }).catch(error => { if (active) setResult({ scope, error: error.message || 'Could not load rent history.' }) })
    return () => { active = false }
  }, [scope, attempt, user?.houseId])

  const current = result?.scope === scope ? result : null
  const payments = current?.data?.payments || []
  const house = current?.data?.house
  const grouped = useMemo(() => {
    const map = new Map()
    const search = query.trim().toLowerCase()
    payments.filter(p => (!monthFilter || p.month === monthFilter) && (!search || [p.applicationNumber, p.id, p.mode, p.status].some(v => String(v || '').toLowerCase().includes(search)))).forEach(p => {
      if (!map.has(p.month)) map.set(p.month, [])
      map.get(p.month).push(p)
    })
    return [...map.entries()].sort(([a],[b])=>b.localeCompare(a))
  }, [payments, monthFilter, query])
  if (!current) return <p role="status" className="p-4 text-ink-soft">Loading rent history…</p>
  if (current.error) return <div role="alert" className="rm-workspace-card"><p>{current.error}</p><button className="ov-link mt-2" onClick={()=>setAttempt(n=>n+1)}>Retry</button></div>

  return <section className="space-y-4">
    <header className="rm-workspace-card space-y-3">
      <div className="flex items-center justify-between gap-2"><div><h2 className="font-semibold">Rent history</h2><p className="text-xs text-ink-soft">{payments.length} payments · Approved entries have downloadable receipts.</p></div><button className="rm-secondary-button" aria-label="Refresh history" onClick={()=>setAttempt(n=>n+1)}><RefreshCw size={18}/></button></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <label className="relative"><Search size={16} className="absolute left-3 top-3.5 text-ink-soft"/><input aria-label="Search rent history" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Reference, method or status" className="w-full pl-9"/></label>
        <select aria-label="Filter history month" value={monthFilter} onChange={e=>setMonthFilter(e.target.value)}><option value="">All months</option>{[...new Set(payments.map(p=>p.month))].sort().reverse().map(m=><option key={m}>{m}</option>)}</select>
      </div>
    </header>
    {grouped.map(([month, entries])=>{
      const approved = sumMoney(entries.filter(p=>p.status==='approved').map(p=>p.amount))
      const pending = sumMoney(entries.filter(p=>p.status==='waiting_approval').map(p=>p.amount))
      return <article key={month} className="rounded-xl overflow-hidden border border-[var(--rm-border)] bg-paper-raised">
        <header className="bg-paper p-4 border-b border-[var(--rm-border)]">
          <h3 className="font-semibold">{month}{house?.rentTrackingStartMonth && month < house.rentTrackingStartMonth && <small className="ml-2 text-ink-soft font-normal">Historic · not tracked</small>}</h3>
          <div className="grid grid-cols-2 gap-3 mt-2"><div><p className="text-xs text-ink-soft">Approved received</p><strong>{money(approved)}</strong></div><div><p className="text-xs text-ink-soft">Awaiting approval</p><strong>{money(pending)}</strong></div></div>
        </header>
        {entries.map(p=><div key={p.id} className="p-4 border-b last:border-0 border-[var(--rm-border)]">
          <div className="flex justify-between gap-2 items-start"><div className="min-w-0"><p className="font-bold">{money(p.amount)}</p><p className="text-xs text-ink-soft break-words">{p.mode || 'Method unavailable'} · {p.applicationNumber || p.id}</p></div><ApprovalStatusBadge status={p.status}/></div>
          {p.rejectionReason && p.status==='rejected' && <p className="text-xs text-ink-soft mt-2 break-words">Reason: {p.rejectionReason}</p>}
          {p.status==='approved' && <button type="button" className="rm-secondary-button mt-3 inline-flex items-center gap-2" onClick={()=>setReceiptPayment(p)}><ReceiptText size={16}/> View / download receipt</button>}
        </div>)}
      </article>
    })}
    {!grouped.length && <p className="rm-workspace-card text-sm text-ink-soft">No payments match. Contact your owner if an older payment is missing.</p>}
    {receiptPayment && payments.some(p=>p.id===receiptPayment.id && p.status==='approved') && <RentReceipt payment={receiptPayment} house={house} onClose={()=>setReceiptPayment(null)}/>}
  </section>
}
