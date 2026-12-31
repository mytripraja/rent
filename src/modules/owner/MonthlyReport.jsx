import React, { useEffect, useState } from 'react'
import { Printer, Download } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { currentMonthStr } from '../../services/rentService'
import { loadOwnerRentLedger, summarizeOwnerRent } from '../../services/ownerRentLedger'
import { listEbBillCycles, listEbPaymentsForHouse } from '../../services/ebBillService'
import { listWaterBillCycles, listWaterPaymentsForHouse } from '../../services/waterBillService'
import { listExpenses } from '../../services/expenseService'
import { indiaMonth, isRentMonth } from '../../../lib/rentBalance.js'
import { downloadRentReport } from '../../utils/rentReportCsv'
import { useToast } from '../shared/ui/Toast'


function money(value) { return `₹${(Number(value) || 0).toLocaleString('en-IN')}` }

export default function MonthlyReport() {
  const { state } = useLocation()
  const [month, setMonth] = useState(() => isRentMonth(state?.month) ? state.month : currentMonthStr())
  const [loading, setLoading] = useState(true)
  const [report, setReport] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const { showToast } = useToast()

  useEffect(() => {
    let current = true
    loadReport(() => current)
    return () => { current = false }
  }, [month, attempt])

  async function loadReport(isCurrent) {
    setLoading(true)
    try {
      const rent = summarizeOwnerRent(await loadOwnerRentLedger(), month)
      const [ebCycles, waterCycles, expenses] = await Promise.all([
        listEbBillCycles(), listWaterBillCycles(), listExpenses(month)
      ])
      const monthCycles = cycles => cycles.filter(c => c.createdAt && indiaMonth(c.createdAt) === month)
      const ebMonthCycles = monthCycles(ebCycles)
      const waterMonthCycles = monthCycles(waterCycles)
      const [ebPaymentRows, waterPaymentRows] = await Promise.all([
        Promise.all(rent.rows.map(row => listEbPaymentsForHouse(row.id))),
        Promise.all(rent.rows.map(row => listWaterPaymentsForHouse(row.id))),
      ])
      const ebTotal = ebMonthCycles.reduce((sum, c) => sum + (Number(c.totalAmount) || 0), 0)
      const waterTotal = waterMonthCycles.reduce((sum, c) => sum + (Number(c.totalAmount) || 0), 0)
      const ebCollected = ebPaymentRows.flat().filter(p => p.status === 'approved' && ebMonthCycles.some(cycle => cycle.id === p.billId && cycle.paymentEnabled !== false && cycle.billingMode !== 'individual-house')).reduce((sum, p) => sum + (Number(p.amount) || 0), 0)
      const waterCollected = waterPaymentRows.flat().filter(p => p.status === 'approved' && waterMonthCycles.some(cycle => cycle.id === p.billId)).reduce((sum, p) => sum + (Number(p.amount) || 0), 0)
      const expenseTotal = expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0)

      if (!isCurrent()) return
      setReport({
        month,
        expectedRent: rent.expected, collectedRent: rent.received,
        pendingRent: rent.outstanding, pendingApproval: rent.pending, collectionRate: rent.rate, excessRent: rent.excess,
        houseBreakdown: rent.rows, ebTotal, ebCollected, waterTotal, waterCollected, expenseTotal,
        netIncome: rent.received - expenseTotal,
      })
    } catch (err) {
      if (!isCurrent()) return
      setReport(null)
      console.error(err)
      showToast({ message: 'Could not generate the report. Please try again.', type: 'error' })
    } finally { if (isCurrent()) setLoading(false) }
  }

  if (loading || (report && report.month !== month)) return <div className="p-4 text-sm text-ink-soft">Loading report…</div>
  if (!report) return <p role="alert">Could not load the selected report. <button className="ov-link" onClick={() => setAttempt(value => value + 1)}>Retry</button></p>

  return (
    <div className="space-y-6 print:space-y-4 max-w-4xl mx-auto">
      <style>{`@media print { body * { visibility:hidden } #printable-report,#printable-report * { visibility:visible } #printable-report { position:absolute;left:0;top:0;width:100%;padding:20px }.no-print{display:none!important} }`}</style>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 bg-paper-raised p-4 rounded-xl border border-brass/20 shadow-sm no-print">
        <div><h2 className="font-semibold text-ink">Monthly report</h2><p className="text-xs text-ink-soft mt-0.5">Rent, utilities and expenses for the selected month.</p></div>
        <div className="flex flex-wrap gap-2"><input aria-label="Report month" type="month" value={month} max={currentMonthStr()} onChange={e => { if (isRentMonth(e.target.value)) setMonth(e.target.value) }} className="border border-brass/30 rounded-lg px-3 py-2 text-sm bg-paper"/><button onClick={() => downloadRentReport(month,report.houseBreakdown)} className="rm-secondary-button flex items-center gap-1"><Download size={16}/> Rent CSV</button><button onClick={() => window.print()} className="bg-cover text-white px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1"><Printer size={16}/> Print</button></div>
      </div>

      <div id="printable-report" className="space-y-6">
        <div className="text-center hidden print:block mb-6"><h1 className="text-2xl font-bold text-ink">MONTHLY REPORT</h1><p className="text-ink-soft mt-1">{month}</p></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[['Expected rent',report.expectedRent,'text-ink'],['Rent collected',report.collectedRent,'text-stamp-green'],['Outstanding rent',report.pendingRent,'text-stamp-red'],['Pending approval',report.pendingApproval,'text-ink'],['Collection rate',report.collectionRate == null ? '—' : `${report.collectionRate}%`,'text-ink'],['Excess / unallocated',report.excessRent,'text-ink']].map(([label,value,cls]) => <div key={label} className="bg-paper-raised p-4 rounded-xl border border-brass/20"><p className="text-xs text-ink-soft uppercase tracking-wider">{label}</p><p className={`text-2xl font-bold ${cls} mt-1`}>{typeof value === 'string' ? value : money(value)}</p></div>)}
        </div>

        <div className="bg-paper-raised rounded-xl border border-brass/20 overflow-hidden"><div className="p-4 border-b border-brass/20"><h3 className="font-semibold text-ink">House-wise rent</h3></div><div className="overflow-x-auto"><table className="w-full text-sm text-left"><thead className="text-xs text-ink-soft uppercase bg-paper"><tr>{['Door','Tenant','Expected','Collected','Pending approval','Outstanding','Status','Paid'].map(h=><th key={h} className="px-4 py-3">{h}</th>)}</tr></thead><tbody className="divide-y divide-brass/10">{report.houseBreakdown.map(h=><tr key={h.id}><td className="px-4 py-3 font-medium">{h.door}</td><td className="px-4 py-3">{h.tenant || "—"}</td><td className="px-4 py-3">{money(h.expected)}</td><td className="px-4 py-3">{money(h.collected)}</td><td className="px-4 py-3">{money(h.pending)}</td><td className="px-4 py-3">{money(h.outstanding)}</td><td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs font-medium ${h.status==='Paid'?'bg-green-100 text-green-800':h.status==='Unpaid'?'bg-red-100 text-red-800':'bg-gray-100 text-gray-600'}`}>{h.status}</span>{h.needsReview && <p className="text-xs text-ink-soft">Review tenancy allocation</p>}</td><td className="px-4 py-3">{h.date ? new Date(h.date).toLocaleDateString('en-IN') : '—'}</td></tr>)}</tbody></table></div></div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-paper-raised p-4 rounded-xl border border-brass/20 space-y-3"><h3 className="font-semibold text-ink border-b border-brass/20 pb-2">Utilities</h3><div className="flex justify-between text-sm"><span className="text-ink-soft">EB billed / collected</span><span className="font-medium">{money(report.ebTotal)} / {money(report.ebCollected)}</span></div><div className="flex justify-between text-sm"><span className="text-ink-soft">Water billed / collected</span><span className="font-medium">{money(report.waterTotal)} / {money(report.waterCollected)}</span></div><div className="flex justify-between text-sm"><span className="text-ink-soft">Expenses</span><span className="font-medium text-stamp-red">− {money(report.expenseTotal)}</span></div></div>
          <div className="bg-paper-raised p-4 rounded-xl border border-brass/20 flex flex-col justify-center"><p className="text-xs text-center text-ink-soft uppercase tracking-wider">Operating result</p><p className="text-4xl font-display font-bold text-center text-cover mt-1">{money(report.netIncome)}</p><p className="text-xs text-center text-ink-soft mt-1">Rent collected minus expenses. Utility collections are shown separately.</p></div>
        </div>
      </div>
    </div>
  )
}

