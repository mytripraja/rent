import { useEffect, useState } from 'react'
import { FileText, Megaphone, Wrench } from 'lucide-react'
import { tenantCan } from '../../services/tenantAccountService'
import { listEbBillCycles, listEbPaymentsForHouse } from '../../services/ebBillService'
import { listWaterBillCycles, listWaterPaymentsForHouse } from '../../services/waterBillService'
import { listRequestsForHouse } from '../../services/maintenanceService'
import { subscribeToActiveNotices } from '../../services/noticeService'

function money(amount) {
  return '₹' + (Number(amount) || 0).toLocaleString('en-IN')
}

async function loadBill(houseId, listCycles, listPayments) {
  const [cycles, payments] = await Promise.all([listCycles(houseId), listPayments(houseId).catch(() => null)])
  const bill = cycles[0]
  const share = bill?.shares?.find(row => row.houseId === houseId)
  if (!share) return null
  const direct = bill.paymentEnabled === false || bill.billingMode === 'individual-house'
  const forBill = (payments || []).filter(row => row.billId === bill.id)
  const received = forBill.filter(row => row.status === 'approved').reduce((total, row) => total + (Number(row.amount) || 0), 0)
  return {
    amount: share.shareAmount,
    name: bill.cycleLabel,
    status: direct ? 'Provider-direct · informational' : payments === null ? 'Payment status unavailable' : received >= share.shareAmount ? 'Paid' : forBill.some(row => row.status === 'waiting_approval') ? 'Pending Approval' : 'Unpaid',
  }
}

export default function TenantHomePanels({ user, go, rentHistory, children }) {
  const [notices, setNotices] = useState([])
  const [details, setDetails] = useState({})
  useEffect(() => {
    if (!user.houseId) return
    let current = true
    const stop = tenantCan(user, 'notices') ? subscribeToActiveNotices(setNotices, user.houseId) : null
    async function load() {
      const bills = tenantCan(user, 'bills')
      const [water, eb, requests] = await Promise.allSettled([
        bills ? loadBill(user.houseId, listWaterBillCycles, listWaterPaymentsForHouse) : undefined,
        bills ? loadBill(user.houseId, listEbBillCycles, listEbPaymentsForHouse) : undefined,
        tenantCan(user, 'maintenance') ? listRequestsForHouse(user.houseId) : [],
      ])
      if (current) setDetails({ water, eb, request: requests.value?.[0] })
    }
    load()
    return () => { current = false; stop?.() }
  }, [user])

  return <div className="tenant-home-grid">
    <div className="tenant-home-rent">{children}</div>
    {tenantCan(user, 'bills') && <section className="rm-workspace-card tenant-home-bills space-y-3">
      <header className="flex justify-between gap-2"><h2 className="font-semibold">Your bills</h2><button className="ov-link" onClick={() => go('bills')}>View all →</button></header>
      {[['Water', details.water, 'water'], ['Electricity / EB', details.eb, 'eb']].map(([label, result, tab]) =>
        <button key={label} className="tenant-home-row" onClick={() => go('bills', tab)}>
          <span><strong>{label}</strong><small>{!result ? 'Loading…' : result.status === 'rejected' ? 'View bills for details' : result.value ? [result.value.name, result.value.status].filter(Boolean).join(' · ') : 'No bill recorded'}</small></span>
          <span>{result?.value ? money(result.value.amount) : 'View →'}</span>
        </button>
      )}
    </section>}
    {(tenantCan(user, 'notices') || tenantCan(user, 'maintenance') || tenantCan(user, 'rentDetails')) && <section className="rm-workspace-card tenant-home-around space-y-3">
      <h2 className="font-semibold">Around your home</h2>
      {tenantCan(user, 'notices') && <button className="tenant-home-row" onClick={() => go('notices')}><Megaphone size={18} /><span><strong>{notices[0]?.title || 'Notices'}</strong><small>View announcements →</small></span></button>}
      {tenantCan(user, 'maintenance') && <button className="tenant-home-row" onClick={() => go('maintenance')}><Wrench size={18} /><span><strong>{details.request?.description || 'Maintenance'}</strong><small>{details.request?.status?.replaceAll('_', ' ') || 'View requests →'}</small></span></button>}
      {tenantCan(user, 'rentDetails') && <button className="tenant-home-row" onClick={() => go('agreement')}><FileText size={18} /><span><strong>Rental agreement</strong><small>View agreement →</small></span></button>}
    </section>}
    {rentHistory && <div className="tenant-home-history">{rentHistory}</div>}
    {tenantCan(user, 'rentSubmit') && <section className="rm-workspace-card tenant-home-submit space-y-2">
      <h2 className="font-semibold">Already made a payment?</h2>
      <button className="ov-outline w-full" onClick={() => go('rent')}>Submit a payment</button>
    </section>}
  </div>
}
