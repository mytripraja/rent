import { useEffect, useState } from 'react'
import { getTenantRentStatus, currentMonthStr } from '../../services/rentService'
import { useAuth } from '../../context/AuthContext'
import ApprovalStatusBadge from '../shared/ApprovalStatusBadge'

const money = amount => '₹' + Number(amount).toLocaleString('en-IN')

export default function TenantRentHero({ onPayNow, onHistory, canSubmit = true, showDetails = true }) {
  const { user } = useAuth()
  const [result, setResult] = useState(null)
  const month = currentMonthStr()
  const accountKey = user?.uid + ':' + user?.houseId + ':' + month + ':' + showDetails

  useEffect(() => {
    if (!user?.houseId) return
    let active = true
    setResult(null)
    getTenantRentStatus(month).then(data => {
      if (active) setResult({ ...data, accountKey })
    }).catch(() => {
      if (active) setResult({ accountKey })
    })
    return () => { active = false }
  }, [accountKey, user?.houseId, month])

  const data = result?.accountKey === accountKey ? result : null
  const monthLabel = new Date(month + '-01T12:00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
  const balance = showDetails ? data?.balance : null
  const canPay = ['not_paid', 'partial', 'rejected'].includes(data?.status)

  return <section className="tenant-rent-summary rm-workspace-card" aria-label="Current rent summary">
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-semibold">{monthLabel} rent</h2>
      {data?.status && <ApprovalStatusBadge status={data.status} />}
    </div>
    {!data ? <p role="status" className="rm-workspace-subtitle mt-2">Loading rent summary…</p> : <>
      {!data.status && <p role="status" className="rm-workspace-subtitle mt-2">Rent status is unavailable.</p>}
      {data.status === 'review' && <p className="rm-workspace-subtitle mt-2">Please contact the owner to confirm rent for your move-in month.</p>}
      {balance && <div className="mt-3 grid grid-cols-2 gap-4">
        {[
          ['Rent due', balance.expected], ['Approved rent received', balance.collected],
          ['Awaiting approval', balance.pending], ['Rent outstanding', balance.outstanding],
        ].map(([label, amount]) => <div key={label}>
          <strong className="text-[1.4rem] font-semibold break-words">{money(amount)}</strong>
          <p className="text-xs text-ink-soft">{label}</p>
        </div>)}
      </div>}
      <div className="mt-2 flex flex-wrap justify-between gap-2">
        {showDetails && <button className="ov-link" onClick={onHistory}>{data.status === 'waiting_approval' ? 'View payment status →' : 'View rent history →'}</button>}
        {canSubmit && canPay && <button className="ov-primary" onClick={onPayNow}>Pay rent</button>}
      </div>
    </>}
  </section>
}

