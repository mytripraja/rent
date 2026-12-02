import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { listHouses } from '../../services/houseService'
import { listWaterBillCycles, listWaterPaymentsForHouse } from '../../services/waterBillService'
import { listEbBillCycles, listEbPaymentsForHouse } from '../../services/ebBillService'
import ManualUtilityPaymentEntry from './ManualUtilityPaymentEntry'
import BillShareTools from './BillShareTools'

const money = value => '₹' + Number(value || 0).toLocaleString('en-IN')
const isDirect = bill => bill.paymentEnabled === false || bill.billingMode === 'individual-house'

export default function OwnerUtilityOverview({ utility }) {
  const water = utility === 'water'
  const heading = water ? 'Water bills' : 'Electricity / EB bills'
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const [version, setVersion] = useState(0)
  const [cycleId, setCycleId] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [record, setRecord] = useState(null)
  const [details, setDetails] = useState(null)

  useEffect(() => {
    let current = true
    const listCycles = water ? listWaterBillCycles : listEbBillCycles
    const listPayments = water ? listWaterPaymentsForHouse : listEbPaymentsForHouse
    async function load() {
      setError(false)
      const [houses, cycles] = await Promise.all([listHouses(), listCycles()])
      const selected = cycles.find(cycle => cycle.id === cycleId) || cycles[0]
      const related = selected ? cycles.filter(cycle => cycle.id === selected.id || (cycle.cycleLabel && cycle.cycleLabel === selected.cycleLabel)) : []
      const houseIds = [...new Set(related.filter(cycle => !isDirect(cycle)).flatMap(cycle => (cycle.shares || []).map(share => share.houseId)))]
        .filter(id => houses.some(house => house.id === id))
      const payments = (await Promise.all(houseIds.map(listPayments))).flat()
      const bills = related.map(cycle => ({
        ...cycle,
        payments: isDirect(cycle) ? [] : payments.filter(payment => payment.billId === cycle.id),
      }))
      if (current) setData({ houses, cycles, bills, selected })
    }
    load().catch(() => { if (current) setError(true) })
    return () => { current = false }
  }, [water, cycleId, version])

  const houses = new Map(data?.houses.map(house => [house.id, house]))
  const rows = (data?.bills || []).flatMap(bill => (bill.shares || []).map(share => {
    const direct = isDirect(bill)
    const house = houses.get(share.houseId)
    const payments = bill.payments.filter(payment => payment.houseId === share.houseId)
    const amount = Number(share.shareAmount) || 0
    const paid = payments.filter(payment => payment.status === 'approved').reduce((total, payment) => total + (Number(payment.amount) || 0), 0)
    const balance = direct ? 0 : Math.max(0, amount - paid)
    const overdue = balance > 0 && bill.dueDate && new Date(bill.dueDate + 'T23:59:59') < new Date()
    const status = direct ? 'Provider direct' : balance === 0 ? 'Paid' : payments.some(payment => payment.status === 'waiting_approval') ? 'Pending Approval' : overdue ? 'Overdue' : 'Unpaid'
    return {
      house, houseId: share.houseId, bill, amount, paid, balance, direct, status,
      label: [house?.internalDoorNumber || share.internalDoorNumber || share.houseLabel || share.houseId, share.residentName || house?.tenantName].filter(Boolean).join(' · '),
    }
  }))
  const totals = rows.reduce((total, row) => ({
    billed: total.billed + row.amount,
    collectible: total.collectible + (row.direct ? 0 : row.amount),
    paid: total.paid + row.paid,
    balance: total.balance + row.balance,
  }), { billed: 0, collectible: 0, paid: 0, balance: 0 })
  const filters = water ? ['all', 'unpaid', 'paid', 'overdue'] : ['all', 'unpaid', 'direct']
  const matches = (row, status) => status === 'all' || (status === 'unpaid' ? row.balance > 0 : status === 'direct' ? row.direct : row.status.toLowerCase() === status)
  const visible = rows.filter(row => matches(row, filter) && row.label.toLowerCase().includes(query.trim().toLowerCase()))
  const cycleChoices = (data?.cycles || []).filter((cycle, index, cycles) => !cycle.cycleLabel || cycles.findIndex(item => item.cycleLabel === cycle.cycleLabel) === index)

  return <div className="space-y-4">
    <header className="flex flex-wrap justify-between items-center gap-2">
      <div><h1 className="rm-workspace-heading">{heading}</h1><p className="rm-workspace-subtitle">{data?.selected?.cycleLabel || (water ? 'Building bill and house allocations' : 'Owner collections and provider-direct bills')}</p></div>
      <button className="ov-primary" onClick={() => navigate('/owner/' + (water ? 'water' : 'eb') + '-bill/create')}>{water ? 'Create water bill' : 'Create EB bill'}</button>
    </header>
    {error ? <p role="alert">Couldn’t load utility balances. <button className="ov-link" onClick={() => setVersion(value => value + 1)}>Retry</button></p> : !data ? <p role="status">Loading bills…</p> : <>
      <div className="ov-metrics">
        {(water ? [['Building total billed', totals.billed], ['Payments recorded', totals.paid], ['Owner outstanding', totals.balance]]
          : [['All recorded bills', totals.billed], ['Owner collectible', totals.collectible], ['Owner received', totals.paid]]).map(([label, value]) =>
          <section className="rm-workspace-card" key={label}><p className="text-xs text-ink-soft">{label}</p><strong>{money(value)}</strong></section>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input type="search" aria-label="Search unit or tenant" placeholder="Search unit or tenant" className="w-full sm:w-64" value={query} onChange={event => setQuery(event.target.value)} />
        {filters.map(value => <button type="button" className="rm-filter capitalize" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value === 'direct' ? 'Provider direct' : value} {rows.filter(row => matches(row, value)).length}</button>)}
        {!!cycleChoices.length && <select aria-label="Bill cycle" className="max-w-full" value={data.selected?.id || ''} onChange={event => { setData(null); setCycleId(event.target.value); setRecord(null) }}>{cycleChoices.map(cycle => <option key={cycle.id} value={cycle.id}>{cycle.cycleLabel || cycle.id}</option>)}</select>}
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,2.7fr)_minmax(220px,1fr)]">
        <div className="rm-record-list">
          <div className="rm-record-row rm-record-heading"><span>House / tenant</span><span>Allocation</span><span>Paid</span><span>Status</span><span>{water ? 'Outstanding' : 'Action'}</span></div>
          {visible.map(row => <button key={row.bill.id + row.houseId} type="button" className="rm-record-row"
            onClick={() => row.direct || !row.balance ? setDetails(row.bill) : setRecord(row)}>
            <span><strong>{row.label}</strong><small className="rm-record-mobile">{money(row.amount)} · {row.status}</small></span>
            <span>{money(row.amount)}</span><span>{row.direct ? '—' : money(row.paid)}</span><span data-status={row.status}>{row.status}</span>
            <span><strong>{money(water ? row.balance : row.amount)}</strong><small className="block ov-link">{row.direct || !row.balance ? 'Details →' : 'Record →'}</small></span>
          </button>)}
          {!visible.length && <p className="p-4 text-sm text-ink-soft">No bills match these filters.</p>}
        </div>
        <aside className="rm-workspace-card space-y-3">
          <h2 className="font-semibold">{water ? 'Building bill' : 'Owner collections'}</h2>
          <p className="text-sm text-ink-soft">Owner outstanding · {money(totals.balance)}</p>
          {water && data.selected?.dueDate && <p className="text-sm text-ink-soft">Due {data.selected.dueDate}</p>}
          {data.selected && <button className="ov-outline w-full" onClick={() => setDetails(data.selected)}>Inspect bill</button>}
          <button className="ov-outline w-full" onClick={() => navigate('/owner/' + (water ? 'water' : 'eb') + '-approvals')}>Payment approvals</button>
        </aside>
      </div>
      {record && <ManualUtilityPaymentEntry key={record.bill.id + record.houseId} utility={utility} initialEntry={{ houseId: record.houseId, billId: record.bill.id, amount: record.balance }} onSaved={() => { setRecord(null); setVersion(value => value + 1) }} />}
      {details && <BillShareTools bill={details} houses={data.houses} billType={water ? 'Water' : 'EB'} onClose={() => setDetails(null)} />}
    </>}
  </div>
}
