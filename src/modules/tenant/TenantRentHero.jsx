import { useEffect, useState } from 'react'
import { getTenantHouseProfile } from '../../services/houseService'
import { getTenantRentStatus, listRentHistory, currentMonthStr } from '../../services/rentService'
import { useAuth } from '../../context/AuthContext'
import ApprovalStatusBadge from '../shared/ApprovalStatusBadge'

const money = amount => '₹' + Number(amount).toLocaleString('en-IN')

export default function TenantRentHero({ onPayNow, onHistory, canSubmit = true, showDetails = true }) {
  const { user } = useAuth()
  const [result, setResult] = useState(null)
  const month = currentMonthStr()

  useEffect(() => {
    if (!user?.houseId) return
    let active = true
    Promise.allSettled([
      showDetails ? getTenantHouseProfile() : null,
      getTenantRentStatus(month),
      showDetails ? listRentHistory(user.houseId) : null,
    ]).then(([profile, status, history]) => {
      if (active) setResult({ house: profile.value, status: status.value?.status, history: history.value })
    })
    return () => { active = false }
  }, [user?.houseId, month, showDetails])

  const monthLabel = new Date(month + '-01T12:00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
  const payments = result?.history?.filter(payment => payment.month === month && payment.status === 'approved')
  const received = payments?.reduce((total, payment) => total + (Number(payment.amount) || 0), 0)
  const expected = result?.house?.rentAmount
  const tracked = result?.status && result.status !== 'not_tracked'
  const outstanding = tracked && expected != null && received != null ? Math.max(0, expected - received) : null
  const lastPayment = payments?.[0]
  const partial = result?.status === 'paid' && outstanding > 0

  return <section className="tenant-rent-summary rm-workspace-card" aria-label="Current rent summary">
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-semibold">{monthLabel} rent</h2>
      {partial ? <span className="rm-status-warning rounded px-2 py-1 text-xs">Partially paid</span> : result?.status && <ApprovalStatusBadge status={result.status} />}
    </div>
    {!result ? <p role="status" className="rm-workspace-subtitle mt-2">Loading rent summary…</p> : <>
      {!result.status && <p role="status" className="rm-workspace-subtitle mt-2">Rent status is unavailable.</p>}
      {showDetails && <div className="mt-3 grid grid-cols-2 gap-4">
        <div>
          <strong className="text-[1.625rem] font-semibold break-words">{received == null ? '—' : money(received)}</strong>
          <p className="text-xs text-ink-soft">{lastPayment?.approvedAt ? 'Approved ' + new Date(lastPayment.approvedAt).toLocaleDateString('en-IN') : 'Approved rent received'}{lastPayment?.mode ? ' · ' + lastPayment.mode.toUpperCase() : ''}</p>
        </div>
        <div>
          <strong className="text-[1.625rem] font-semibold break-words">{outstanding == null ? '—' : money(outstanding)}</strong>
          <p className="text-xs text-ink-soft">Rent outstanding</p>
        </div>
      </div>}
      <div className="mt-2 flex flex-wrap justify-between gap-2">
        {showDetails && <button className="ov-link" onClick={onHistory}>View rent history →</button>}
        {canSubmit && tracked && (result.status !== 'paid' || partial) && <button className="ov-primary" onClick={onPayNow}>{result.status === 'waiting_approval' ? 'View payment status' : 'Pay rent'}</button>}
      </div>
    </>}
  </section>
}
