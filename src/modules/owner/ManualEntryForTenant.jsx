import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { listHouses } from '../../services/houseService'
import { currentMonthStr, submitRentPayment, approvePayment, invalidateRentApprovalCache, listPendingApprovals, listRentHistory } from '../../services/rentService'
import { getCashReceivers } from '../../services/configService'
import { useAuth } from '../../context/AuthContext'
import { loadOwnerRentLedger, summarizeOwnerRent } from '../../services/ownerRentLedger'
import { useToast } from '../shared/ui/Toast'

export default function ManualEntryForTenant() {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [reviewing, setReviewing] = useState(false)
  const [ledger, setLedger] = useState(null)
  const inFlight = useRef(false)
  const { showToast } = useToast()
  const [houses, setHouses] = useState([])
  const currentMonth = location.state?.month || currentMonthStr()
  const [form, setForm] = useState({
    houseId: '', month: currentMonth, amount: '', dateSent: '', mode: 'cash', cashReceivedBy: '', paidBy: '', notes: '',
  })
  const [proofFile, setProofFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(null)
  const [cashReceivers, setCashReceivers] = useState([])
  const [existingEntries, setExistingEntries] = useState([])
  const [historyLoading, setHistoryLoading] = useState(false)

  useEffect(() => {
    let current = true
    listHouses().then(all => {
      if (current) setHouses(all.filter(house => house.status === 'occupied'))
      loadOwnerRentLedger(all).then(rows => { if (current) setLedger(rows) }).catch(() => {})
    }).catch((err) => {
      console.error(err)
      showToast({ message: "Failed to load houses", type: "error" })
    })

    getCashReceivers().then((receivers) => {
      setCashReceivers(receivers)
      if (receivers.length > 0) {
        setForm((prev) => ({ ...prev, cashReceivedBy: receivers[0] }))
      }
    }).catch((err) => {
      console.error(err)
      showToast({ message: "Failed to load cash receivers", type: "error" })
    })
    return () => { current = false }
  }, [showToast])

  const selectedHouse = houses.find((h) => h.id === form.houseId)

  useEffect(() => {
    const requestedHouse = location.state?.houseId
    if (requestedHouse) setForm(prev => ({ ...prev, houseId: requestedHouse }))
  }, [location.state?.houseId])

  useEffect(() => {
    let live = true
    if (!form.houseId || !form.month) { setExistingEntries([]); return () => { live = false } }
    setHistoryLoading(true)
    listRentHistory(form.houseId).then(rows => { if (live) setExistingEntries(rows.filter(row => row.month === form.month)) })
      .catch(err => { console.warn('Could not check existing rent entries', err); if (live) setExistingEntries([]) })
      .finally(() => { if (live) setHistoryLoading(false) })
    return () => { live = false }
  }, [form.houseId, form.month])

  async function submit(e) {
    e.preventDefault()
    if (!reviewing || !selectedHouse || inFlight.current) return
    inFlight.current = true
    setSaving(true)
    try {
      const applicationNumber = await submitRentPayment({
        houseId: form.houseId,
        tenantId: selectedHouse.currentTenantId,
        month: form.month,
        amount: Number(form.amount),
        dateSent: form.dateSent,
        mode: form.mode,
        cashReceivedBy: form.mode === 'cash' ? form.cashReceivedBy : null,
        paidBy: form.paidBy.trim(),
        notes: form.notes.trim(),
        proofFile: form.mode === 'cash' ? null : proofFile,
        uploadedByOwner: true,
        recordedBy: { uid: user.uid, name: user.name },
      })
      invalidateRentApprovalCache()
      setDone({ applicationNumber, submittedAt: Date.now() })
      setReviewing(false)
      showToast({ message: "Entry submitted successfully", type: "success" })
    } catch (err) {
      console.error(err)
      showToast({ message: err.message || "Failed to submit entry", type: "error" })
    } finally {
      inFlight.current = false; setSaving(false)
    }
  }

  async function approveNow(applicationNumber) {
    if (inFlight.current) return
    inFlight.current = true
    setSaving(true)
    try {
      // Owner just entered this themself on the tenant's behalf, so approving
      // immediately (rather than going through the approval queue) is expected.
      let match = null
      for (let attempt = 0; attempt < 5; attempt++) {
        const pending = await listPendingApprovals(houses.map((h) => h.id))
        match = pending.find((p) => p.applicationNumber === applicationNumber)
        if (match) break
        await new Promise(resolve => setTimeout(resolve, 1000))
      }
      
      if (match) {
        await approvePayment(match.id, { actionedBy: { uid: user.uid, name: user.name } })
        showToast({ message: "Approved successfully", type: "success" })
      } else {
        showToast({ message: "Payment found but took too long to appear in pending list. Please approve from the dashboard later.", type: "warning" })
      }
      setDone(null)
      const defaultReceiver = cashReceivers.length > 0 ? cashReceivers[0] : ''
      setForm({ houseId: '', month: currentMonth, amount: '', dateSent: '', mode: 'cash', cashReceivedBy: defaultReceiver, paidBy: '', notes: '' })
    } catch (err) {
      console.error(err)
      showToast({ message: "Failed to approve payment", type: "error" })
    } finally { inFlight.current = false; setSaving(false) }
  }

  if (done) {
    return (
      <div className="bg-paper-raised rounded-2xl border border-brass/20 shadow-sm p-6 max-w-md text-center space-y-3">
        <p className="text-xs uppercase tracking-wider text-ink-soft">Rent entry reference number</p>
        <p className="text-xl font-bold tracking-wide text-brand">{done.applicationNumber}</p>
        <p className="text-xs text-ink-soft">Submitted on {new Date(done.submittedAt).toLocaleString('en-IN')} · Save this number to track the entry.</p>
        <p className="text-xs text-ink-soft">It'll show on the tenant's page as "Uploaded by Owner" once approved.</p>
        <button disabled={saving} onClick={() => approveNow(done.applicationNumber)} className="w-full bg-green-600 text-white py-2 rounded-lg text-sm font-medium">
          Approve immediately
        </button>
        <button disabled={saving} onClick={() => setDone(null)} className="w-full bg-paper text-ink-soft py-2 rounded-lg text-sm font-medium">
          Enter another
        </button>
      </div>
    )
  }

  const rent = ledger && form.month ? summarizeOwnerRent(ledger, form.month) : null
  const unit = rent?.rows.find(row => row.id === form.houseId)
  const money = amount => '₹' + Number(amount || 0).toLocaleString('en-IN')
  const projected = unit ? Math.max(0, unit.outstanding - (Number(form.amount) || 0)) : null
  const field = key => ({
    value: form[key],
    onChange: event => {
      const nextValue = event.target.value
      setForm(value => ({ ...value, [key]: nextValue }))
    },
    className: 'w-full min-h-11',
  })

  return <div className="space-y-4">
    <header>
      <h1 className="rm-workspace-heading">{reviewing ? 'Confirm manual payment' : 'Manual rent entry'}</h1>
      <p className="rm-workspace-subtitle">Owner only · No payment recorded yet</p>
    </header>
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2.2fr)_minmax(220px,1fr)]">
      {reviewing ? <section className="rm-workspace-card space-y-4">
        <h2 className="font-semibold">{selectedHouse?.internalDoorNumber} · {selectedHouse?.tenantName}</h2>
        <strong className="text-2xl">{money(form.amount)}</strong>
        <p className="rm-workspace-subtitle">{form.mode.toUpperCase()} · {form.dateSent} · {form.month}</p>
        {form.cashReceivedBy && form.mode === 'cash' && <p>Received by {form.cashReceivedBy}</p>}
        {form.paidBy && <p>Paid by {form.paidBy}</p>}
        {form.notes && <p className="text-sm [overflow-wrap:anywhere]">{form.notes}</p>}
        {form.mode !== 'cash' && proofFile && <p className="text-sm [overflow-wrap:anywhere]">Attachment · {proofFile.name}</p>}
        <form onSubmit={submit} className="space-y-2 border-t border-[var(--rm-border)] pt-4">
          <h3 className="font-semibold">Confirm actual receipt</h3>
          <p className="rm-workspace-subtitle">Check the house, month, and amount before recording.</p>
          <button type="submit" disabled={saving || !selectedHouse} className="ov-primary w-full">{saving ? 'Recording…' : 'Confirm and record ' + money(form.amount)}</button>
          <button type="button" disabled={saving} className="ov-outline w-full" onClick={() => setReviewing(false)}>Back to edit</button>
        </form>
      </section> : <form className="rm-workspace-card grid gap-3 sm:grid-cols-2" onSubmit={event => { event.preventDefault(); if (selectedHouse) setReviewing(true) }}>
        <h2 className="font-semibold sm:col-span-2">Payment details</h2>
        <label className="text-sm font-semibold">House
          <select aria-label="House" required {...field('houseId')}><option value="">Select house</option>{houses.map(house => <option key={house.id} value={house.id}>{house.internalDoorNumber} · {house.tenantName}</option>)}</select>
        </label>
        <label className="text-sm font-semibold">Rent month<input type="month" required {...field('month')} /></label>
        <label className="text-sm font-semibold">Amount received (₹)<input type="number" required min="1" {...field('amount')} /></label>
        <label className="text-sm font-semibold">Date received<input type="date" required {...field('dateSent')} /></label>
        <label className="text-sm font-semibold">Method<select {...field('mode')}><option value="cash">Cash</option><option value="upi">UPI</option><option value="bank">Bank transfer</option></select></label>
        {form.mode === 'cash' && <label className="text-sm font-semibold">Received by<select {...field('cashReceivedBy')}>{cashReceivers.map(receiver => <option key={receiver} value={receiver}>{receiver}</option>)}<option value="others">Others</option></select></label>}
        <label className="text-sm font-semibold">Paid by (optional)<input type="text" maxLength={100} {...field('paidBy')} /></label>
        <label className="text-sm font-semibold">Note or reference (optional)<textarea rows={2} maxLength={1000} {...field('notes')} /></label>
        {(form.mode === 'upi' || form.mode === 'bank') && <label className="sm:col-span-2 text-sm font-semibold">Add receipt or attachment (optional)
          <input type="file" accept="image/*" onChange={event => setProofFile(event.target.files[0])} className="w-full min-h-11" />
        </label>}
        <div className="sm:col-span-2 flex flex-wrap gap-2 pt-2">
          <button type="button" className="ov-outline" onClick={() => navigate('/owner')}>Cancel</button>
          <button type="submit" className="ov-primary flex-1">Review before recording</button>
        </div>
      </form>}
      <div className="space-y-4">
        {selectedHouse && <section className="rm-workspace-card space-y-2">
          <h2 className="font-semibold">{selectedHouse.internalDoorNumber} · {selectedHouse.tenantName}</h2>
          {unit && <p className="text-sm">Received {money(unit.collected)} · Outstanding {money(unit.outstanding)}</p>}
          {projected != null && <p className="text-sm ov-accent">Projected outstanding {money(projected)} after approval</p>}
          <p className="text-xs text-ink-soft">{historyLoading ? 'Checking existing entries…' : 'Existing entries for this month'}</p>
          {existingEntries.map(row => <p className="text-sm [overflow-wrap:anywhere]" key={row.id}>{money(row.amount)} · {row.status.replaceAll('_', ' ')} · {row.applicationNumber || row.id}</p>)}
        </section>}
        <section className="rm-workspace-card space-y-2">
          <h2 className="font-semibold">Current property ledger</h2>
          {rent ? <dl className="space-y-2 text-sm">
            {[['Expected rent', rent.expected], ['Received', rent.received], ['Outstanding', rent.outstanding], ['Pending approval', rent.pending]].map(([label, value]) => <div className="flex justify-between gap-2 border-b border-[var(--rm-border)] pb-2" key={label}><dt className="text-ink-soft">{label}</dt><dd className="font-semibold">{money(value)}</dd></div>)}
          </dl> : <p className="rm-workspace-subtitle">Ledger totals are unavailable.</p>}
        </section>
      </div>
    </div>
  </div>
}
