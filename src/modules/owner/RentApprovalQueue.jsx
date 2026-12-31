import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { listPendingApprovals, approvePayment, rejectPayment, currentMonthStr } from '../../services/rentService'

import ConfirmDialog from '../shared/ui/ConfirmDialog'
import { useToast } from '../shared/ui/Toast'
import RentReceipt from '../shared/RentReceipt'
import { loadOwnerRentLedger, summarizeOwnerRent } from '../../services/ownerRentLedger'
import { getPaymentProofUrl } from '../../services/cloudinaryService'

import { listHouses } from '../../services/houseService'

export default function RentApprovalQueue({ onPendingCount }) {
  const { state } = useLocation()
  const [proofUrls, setProofUrls] = useState({})
  const [pending, setPending] = useState([])
  const [loadingApprovals, setLoadingApprovals] = useState(true)
  const [approvalError, setApprovalError] = useState('')
  const [rejectingId, setRejectingId] = useState(null)
  const [reason, setReason] = useState('')
  const [houseMap, setHouseMap] = useState({})
  const [collectingId, setCollectingId] = useState(null)
  const [collectorName, setCollectorName] = useState('')
  const [receivers, setReceivers] = useState([])
  const [receiptPayment, setReceiptPayment] = useState(null)
  const { showToast } = useToast()

  const [ledger, setLedger] = useState(null)
  const [search, setSearch] = useState('')
  const [reviewing, setReviewing] = useState(state?.paymentId || null)
  const [confirming, setConfirming] = useState(null)
  const [proofError, setProofError] = useState('')
  const [acting, setActing] = useState(false)
  const [view, setView] = useState(state?.view || 'pending')
  const [historyRows, setHistoryRows] = useState([])
  const [historyLoading, setHistoryLoading] = useState(false)
  const [historyError, setHistoryError] = useState('')
  const refreshSeq = useRef(0)
  const decisionLock = useRef(false)
  const decidedPayments = useRef(new Map())
  const [historyMonth, setHistoryMonth] = useState(state?.month || currentMonthStr())

  useEffect(() => { refresh(); return () => { refreshSeq.current++ } }, [])

  async function refresh() {
    if (decisionLock.current) return
    const seq = ++refreshSeq.current
    decidedPayments.current.clear()
    setLoadingApprovals(true)
    setApprovalError('')
    try {
      const { getAppConfig } = await import('../../services/configService')
      // The approval API now returns the minimal house context with each waiting
      // payment, so the page no longer waits for a separate full house query.
      const houseList = await listHouses()
      const approvals = await listPendingApprovals(houseList.map(house => house.id))
      if (refreshSeq.current !== seq) return
      const hMap = Object.fromEntries(houseList.map(house => [house.id, house]))
      approvals.forEach(p => { if (p._house) hMap[p.houseId] = { ...hMap[p.houseId], ...p._house } })
      setHouseMap(hMap)
      const selectedIds = new Set(houseList.map(house => house.id))
      const scoped = approvals.filter(payment => selectedIds.has(payment.houseId))
      setPending(scoped)
      onPendingCount?.(scoped.filter(payment => payment.month === currentMonthStr()).length)
      setLoadingApprovals(false)
      setHistoryLoading(true)
      setHistoryError('')
      setLedger(null)
      setHistoryRows([])
      loadOwnerRentLedger(houseList).then(rows => {
        if (refreshSeq.current !== seq) return
        // A decision may finish while this background history read is still
        // in flight; do not revive a pending record from the older snapshot.
        rows = rows.map(h => ({ ...h, payments: h.payments.map(p => decidedPayments.current.get(p.id) || p) }))
        setLedger(rows)
        setHistoryRows(rows.flatMap(h => h.payments.map(p => ({ ...p, _house: h }))).sort((a,b) => Number(b.submittedAt || b.approvedAt || 0) - Number(a.submittedAt || a.approvedAt || 0)))
      }).catch(() => { if (refreshSeq.current === seq) setHistoryError('Could not load payment history. Retry to refresh.') })
        .finally(() => { if (refreshSeq.current === seq) setHistoryLoading(false) })
      getAppConfig().then(config => { if (refreshSeq.current === seq) setReceivers(config.cashReceivers || []) }).catch(() => {})
    } catch (error) {
      if (refreshSeq.current !== seq) return
      console.error('Error fetching approvals', error)
      showToast({ message: 'Failed to fetch pending approvals', type: 'error' })
      setApprovalError(error.message || 'Could not load rent approvals.')
      setHistoryLoading(false)
    } finally {
      if (refreshSeq.current === seq) setLoadingApprovals(false)
    }
  }

  // Do not reload all houses, their tenancy histories and their payments after
  // every action. Change the visible data only after the transaction succeeds.
  function reflectDecision(payment, result, rejectionReason = null) {
    const decided = { ...payment, status: result.status, actionedBy: result.actionedBy || null,
      approvedAt: result.approvedAt || null, neighborCollectedBy: result.neighborCollectedBy || null,
      rejectionReason: result.alreadyDecided ? (result.rejectionReason || null) : rejectionReason }
    decidedPayments.current.set(payment.id, decided)
    const remaining = pending.filter(row => row.id !== payment.id)
    setPending(remaining)
    onPendingCount?.(remaining.filter(row => row.month === currentMonthStr()).length)
    setLedger(rows => rows?.map(h => ({ ...h, payments: h.payments.map(p => p.id === payment.id ? decided : p) })) || null)
    setHistoryRows(rows => rows.map(p => p.id === payment.id ? { ...p, ...decided } : p))
    setReviewing(null); setProofError('')
    setProofUrls(urls => { const next = {...urls}; delete next[payment.id]; return next })
    if (result.status === 'approved') setReceiptPayment(decided)
  }

  async function decide(payment, decision, extra = {}) {
    if (!payment || decisionLock.current) return false
    decisionLock.current = true
    setActing(true)
    const seq = refreshSeq.current
    try {
      const result = decision === 'approved'
        ? await approvePayment(payment.id, extra)
        : await rejectPayment(payment.id, extra.reason)
      if (refreshSeq.current !== seq) return false
      reflectDecision(payment, result, extra.reason)
      showToast({ message: decision === 'approved' ? 'Payment approved' : 'Payment rejected', type: 'success' })
      return true
    } catch (error) {
      if (refreshSeq.current === seq) showToast({ message: error.message || 'Payment decision failed. Please retry.', type: 'error' })
      return false
    } finally {
      decisionLock.current = false
      if (refreshSeq.current === seq) setActing(false)
    }
  }

  async function handleApprove(payment) {
    if (payment.mode === 'neighbor') {
      setCollectingId(payment); setCollectorName(''); setConfirming(null)
      return
    }
    if (await decide(payment, 'approved')) setConfirming(null)
  }

  async function confirmNeighborCollection() {
    if (!collectorName) return showToast({ message: 'Please select a collector', type: 'error' })
    if (await decide(collectingId, 'approved', { neighborCollectedBy: collectorName })) setCollectingId(null)
  }

  async function handleReject() {
    if (!reason.trim()) return showToast({ message: 'Please enter a reason', type: 'error' })
    if (await decide(pending.find(row => row.id === rejectingId), 'rejected', { reason: reason.trim() })) {
      setRejectingId(null); setReason('')
    }
  }

  if (loadingApprovals) return <p role="status" className="text-sm text-ink-soft py-8 text-center">Loading pending rent approvals…</p>
  if (approvalError) return <div role="alert" className="p-4 text-red-700">{approvalError} <button className="underline ml-2" onClick={refresh}>Retry</button></div>
  async function openProof(payment) {
    setProofError('')
    try {
      const url = await getPaymentProofUrl('rentPayments', payment.id)
      setProofUrls(value => ({ ...value, [payment.id]: url }))
    } catch {
      setProofError('Could not load payment proof. Try again.')
    }
  }

  const money = amount => '₹' + Number(amount || 0).toLocaleString('en-IN')
  const reviewingPayment = pending.find(entry => entry.id === reviewing)
  const reviewedMonth = reviewingPayment?.month || historyMonth
  const monthLabel = new Date(reviewedMonth + '-01T12:00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
  const rent = ledger ? summarizeOwnerRent(ledger, reviewedMonth) : null
  const monthQueue = pending.filter(payment => payment.month === historyMonth)
  const pendingAmount = monthQueue.reduce((total, payment) => total + (Number(payment.amount) || 0), 0)
  const records = (view === 'pending' ? monthQueue : historyRows.filter(payment => payment.month === historyMonth && (view === 'history' || payment.status === view)))
    .filter(payment => {
      const house = houseMap[payment.houseId]
      return [house?.internalDoorNumber, house?.tenantName, payment.month, payment.applicationNumber, payment.id]
        .some(value => String(value || '').toLowerCase().includes(search.trim().toLowerCase()))
    })
  const payment = reviewingPayment
  const house = houseMap[payment?.houseId]
  const unitRent = rent?.rows.find(row => row.id === payment?.houseId)
  const proof = payment && (proofUrls[payment.id] || payment.proofUrl)
  const title = entry => {
    const unit = houseMap[entry.houseId]
    return (unit?.internalDoorNumber || entry.houseId) + ' · ' + (entry.paidBy || (entry.tenantId && entry.tenantId === unit?.currentTenantId ? unit.tenantName : null) || (!entry.uploadedByOwner ? entry.recordedBy?.name : null) || 'House payment')
  }

  return (
    <div className="space-y-4">
      <header>
        {!payment && <button type="button" className="rm-secondary-button float-right" disabled={acting} onClick={refresh}>Refresh</button>}
        {payment && <button className="ov-link" onClick={() => { setReviewing(null); setProofError('') }}>← Rent approvals</button>}
        <h1 className="rm-workspace-heading">{payment ? 'Review rent payment' : 'Rent approvals'}</h1>
        <p className="rm-workspace-subtitle">{payment ? title(payment) + ' · ' + monthLabel : 'Owner only · ' + monthLabel}</p>
      </header>
      {payment ? <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(240px,1fr)]">
        <div className="space-y-4">
          <section className="rm-workspace-card space-y-3">
            <div className="flex items-center justify-between gap-2"><h2 className="font-semibold">Submitted payment evidence</h2>
              {proof ? <a href={proof} target="_blank" rel="noreferrer" className="ov-link">View proof ↗</a>
                : (payment.proofPublicId || payment.proofResourceType) && <button className="ov-link" onClick={() => openProof(payment)}>Load proof</button>}
            </div>
            {proofError && <p role="alert">{proofError}</p>}
            <div className="bg-paper border border-[var(--rm-border)] rounded-xl p-4 text-center">
              <strong className="text-2xl">{money(payment.amount)}</strong>
              <p className="text-sm text-ink-soft">{payment.mode || 'Method unavailable'} · {payment.dateSent || 'Date unavailable'}</p>
              <p className="text-sm text-ink-soft">Reference {payment.applicationNumber || payment.id}</p>
            </div>
            {payment.cashReceivedBy && <p className="text-sm">Received by {payment.cashReceivedBy}</p>}
            {payment.recordedBy?.name && <p className="text-sm">Recorded by {payment.recordedBy.name}</p>}
            {payment.mode === 'neighbor' && <p className="text-sm">Via house {houseMap[payment.neighborHouseId]?.internalDoorNumber || payment.neighborHouseId}</p>}
            {payment.rejectionReason && <p className="text-sm">{payment.rejectionReason}</p>}
            <p className="text-xs text-ink-soft">{payment.entrySource === 'dad_lite' ? 'Dad Lite' : payment.uploadedByOwner ? 'Owner-recorded entry' : 'Tenant submission'}</p>
          </section>
          <p className="rm-status-warning rounded-lg p-3 text-sm">Compare the proof with the actual receipt before approving.</p>
        </div>
        <div className="space-y-4">
          <section className="rm-workspace-card space-y-2">
            <h2 className="font-semibold">{house?.internalDoorNumber || 'House'} · Rent context</h2>
            {unitRent ? <dl className="space-y-2 text-sm">
              {[['Monthly rent', unitRent.expected], ['Received this month', unitRent.collected], ['Outstanding', unitRent.outstanding]].map(([label, value]) => <div key={label} className="flex justify-between gap-2 border-b border-[var(--rm-border)] pb-2"><dt className="text-ink-soft">{label}</dt><dd className="font-semibold">{money(value)}</dd></div>)}
            </dl> : <p className="text-sm text-ink-soft">{historyLoading ? 'Loading rent totals…' : 'Rent totals are unavailable.'}</p>}
          </section>
          <section className="rm-workspace-card space-y-2">
            <h2 className="font-semibold">Review decision</h2>
            <button disabled={acting} className="ov-primary w-full" onClick={() => setConfirming(payment)}>Approve {money(payment.amount)} →</button>
            <button disabled={acting} className="ov-outline w-full" onClick={() => setRejectingId(payment.id)}>Reject with reason</button>
          </section>
        </div>
      </div> : <>
        <div className="ov-metrics rm-approval-metrics">
          <section className="rm-workspace-card"><p className="text-ink-soft">Pending approval</p><strong>{money(pendingAmount)}</strong><small>{monthQueue.length} submissions</small></section>
          <section className="rm-workspace-card"><p className="text-ink-soft">Rent received</p><strong>{rent ? money(rent.received) : '—'}</strong><small>Approved receipts only</small></section>
          <section className="rm-workspace-card"><p className="text-ink-soft">Outstanding rent</p><strong>{rent ? money(rent.outstanding) : '—'}</strong><small>Includes pending rent</small></section>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input type="search" aria-label="Search payments" placeholder="Unit, tenant, month or reference" value={search} onChange={event => setSearch(event.target.value)} className="w-full sm:w-64" />
          <input type="month" aria-label="Rent approval month" value={historyMonth} onChange={event => { if (event.target.value) setHistoryMonth(event.target.value) }} />
          {[['pending', 'Pending ' + monthQueue.length], ['approved', 'Approved'], ['rejected', 'Rejected'], ['history', 'All history']].map(([id, label]) =>
            <button type="button" className="rm-filter" key={id} aria-pressed={view === id} onClick={() => setView(id)}>{label}</button>
          )}
        </div>
        <div className="rm-record-list">
          <div className="rm-record-row rm-record-heading"><span>House / tenant</span><span>Period</span><span>Method</span><span>Status</span><span>Amount</span></div>
          {records.map(entry => {
            const status = entry.status === 'waiting_approval' ? 'Pending Approval' : entry.status === 'approved' ? 'Approved' : entry.status === 'rejected' ? 'Rejected' : entry.status
            const description = <><span><strong>{title(entry)}</strong><small className="rm-record-mobile">{entry.month} · {entry.mode}</small><small className="rm-record-mobile" data-status={status}>{status}</small>{entry.rejectionReason && <small className="block text-ink-soft">{entry.rejectionReason}</small>}</span><span>{entry.month}</span><span>{entry.mode || '—'}</span><span data-status={status}>{status}</span><span><strong>{money(entry.amount)}</strong>{view === 'pending' && <small className="block ov-link">Review →</small>}{view !== 'pending' && entry.status === 'approved' && <button type="button" className="block ov-link text-xs mt-1" onClick={()=>setReceiptPayment(entry)}>View receipt</button>}</span></>
            return view === 'pending' ? <button key={entry.id} type="button" className="rm-record-row" onClick={() => setReviewing(entry.id)}>{description}</button> : <div key={entry.id} className="rm-record-row">{description}</div>
          })}
          {view !== 'pending' && historyError && <p role="alert" className="p-4 text-sm text-red-700">{historyError} <button className="underline" onClick={refresh}>Retry</button></p>}
          {!records.length && !(view !== 'pending' && historyError) && <p className="p-4 text-sm text-ink-soft">{historyLoading ? 'Loading history…' : 'No payments match these filters.'}</p>}
        </div>
        <p className="text-sm text-ink-soft">Pending submissions are excluded from rent received until approval.</p>
      </>}
      <ConfirmDialog open={!!confirming} onClose={() => setConfirming(null)}
        title="Confirm payment approval" message={confirming ? 'Confirm that you received ' + money(confirming.amount) + ' for ' + title(confirming) + '.' : ''}
        confirmText="Approve payment" busy={acting} closeOnConfirm={false}
        onConfirm={() => confirming && handleApprove(confirming)} />

      {rejectingId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-paper-raised rounded-2xl shadow-lg w-full max-w-sm p-6 space-y-3">
            <h3 className="font-semibold text-ink">Reason for rejection</h3>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} className="w-full border border-brass/30 rounded-lg px-3 py-2 text-sm" rows={3} />
            <div className="flex gap-2">
              <button disabled={acting} onClick={handleReject} className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-medium">{acting ? 'Rejecting…' : 'Reject'}</button>
              <button disabled={acting} onClick={() => setRejectingId(null)} className="flex-1 bg-paper border border-brass/30 text-ink-soft py-2 rounded-lg text-sm font-medium">Cancel</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!collectingId}
        onClose={() => setCollectingId(null)}
        onConfirm={confirmNeighborCollection}
        title="Neighbor Collection"
        message="Who actually collected this from the neighbor?"
        confirmText="Approve" busy={acting} closeOnConfirm={false}
      >
        <select
          value={collectorName}
          onChange={(e) => setCollectorName(e.target.value)}
          className="w-full border border-brass/30 rounded-lg px-3 py-2 text-sm mt-3"
        >
          <option value="">Select collector...</option>
          {receivers.map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </ConfirmDialog>

      {receiptPayment && (
        <RentReceipt 
          payment={receiptPayment} 
          house={houseMap[receiptPayment.houseId] || receiptPayment._house} 
          onClose={() => setReceiptPayment(null)} 
        />
      )}
    </div>
  )
}

