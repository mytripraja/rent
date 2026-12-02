import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { AlertTriangle, CalendarClock, CheckCircle2, CreditCard, FileText, Home, LockKeyhole, Wallet } from 'lucide-react'
import LoadingScreen from '../shared/LoadingScreen'

function money(value) { return `₹${Number(value || 0).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}` }

export default function PublicBill() {
  const { billType, billId } = useParams()
  const [searchParams] = useSearchParams()
  const [bill, setBill] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const token = searchParams.get('token') || ''
  const showPayment = bill?.paymentEnabled === true

  useEffect(() => {
    let alive = true
    setError('')
    setBill(null)
    setLoading(true)
    fetch(`/api/public-bill?type=${encodeURIComponent(billType || '')}&id=${encodeURIComponent(billId || '')}&token=${encodeURIComponent(token)}`, { headers: { Accept: 'application/json' }, cache: 'no-store' })
      .then(async response => {
        const raw = await response.text()
        let data
        try { data = raw ? JSON.parse(raw) : {} } catch { throw new Error('Bill service is unavailable. Please try again later.') }
        if (!response.ok) throw new Error(data.error || 'Bill not found')
        return data.bill
      })
      .then(data => { if (alive) setBill(data) })
      .catch(err => { if (alive) setError(err.message || 'Bill not found') })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [billType, billId, token])

  if (loading) return <LoadingScreen />
  if (error || !bill) return <main className="min-h-screen bg-paper grid place-items-center p-6"><div className="rm-card p-6 max-w-md text-center"><AlertTriangle className="mx-auto text-stamp-amber"/><h1 className="font-semibold text-ink mt-3">Bill link unavailable</h1><p className="text-sm text-ink-soft mt-2">{error || 'This bill could not be found.'}</p><Link to="/login" className="inline-flex mt-4 rounded-xl bg-brand text-white px-4 py-2 text-sm font-semibold">Sign in</Link></div></main>

  const returnTo = `/tenant?billType=${bill.type}&billId=${encodeURIComponent(bill.id)}`
  const payUrl = `/login?returnTo=${encodeURIComponent(returnTo)}`
  return <main className="min-h-screen bg-paper text-ink p-4 sm:p-8"><article className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-brass/20 bg-paper-raised shadow-xl">
    <header className="bg-slate-900 p-6 sm:p-8 text-white"><p className="text-xs uppercase tracking-[.18em] text-emerald-300 font-semibold">Rental Manager · {bill.type === 'eb' ? 'EB Bill' : 'Water Bill'}</p><h1 className="mt-2 text-2xl sm:text-3xl font-bold">{bill.title}</h1><p className="mt-2 text-sm text-white/70">{bill.paymentEnabled === false ? 'Bill details and recorded unit usage' : 'Bill details and payment information'}</p></header>
    <div className="space-y-5 p-5 sm:p-8">
      <section className="grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-brass/20 bg-paper p-4"><p className="text-xs text-ink-soft">Total bill amount</p><p className="mt-1 text-2xl font-bold">{money(bill.totalAmount)}</p></div><div className="rounded-2xl border border-brass/20 bg-paper p-4"><p className="text-xs text-ink-soft flex items-center gap-2"><CalendarClock size={14}/> Last date to pay</p><p className="mt-1 text-lg font-semibold">{bill.dueDate || 'Not specified'}</p></div></section>
      {bill.note && <section className="rounded-2xl border border-blue-200 bg-blue-50 p-4"><h2 className="font-semibold text-sm flex items-center gap-2"><FileText size={16}/> Note from property manager</h2><p className="mt-2 text-sm whitespace-pre-wrap">{bill.note}</p></section>}
      {showPayment && <section className="rounded-2xl border border-brass/20 p-4"><div className="flex items-start gap-3"><LockKeyhole className="mt-0.5 text-brand" size={20}/><div><h2 className="font-semibold">Pay your share</h2><p className="mt-1 text-sm text-ink-soft">Sign in to view your house's exact amount. Your amount may differ from other houses. The payment form will keep the calculated amount fixed and let you submit proof for owner verification.</p></div></div><a href={payUrl} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 font-semibold text-white"><CreditCard size={17}/> Sign in to view amount & pay</a></section>}
      {!showPayment && <Link to={payUrl} className="text-brand font-semibold">Sign in to view your house bill</Link>}
      <p className="border-t border-brass/15 pt-4 text-xs text-ink-soft">This is a bill detail link. Payment is not confirmed until the property manager verifies the payment proof.</p>
    </div>
  </article></main>
}
