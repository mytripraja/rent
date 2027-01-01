import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import RentReceipt from '../shared/RentReceipt'
import { listHouses } from '../../services/houseService'
import { listRentPaymentsForHouses } from '../../services/rentService'
import { listEbBillCycles, listEbPaymentsForHouse } from '../../services/ebBillService'
import { listWaterPaymentsForHouse } from '../../services/waterBillService'

const TYPES = [['all', 'All'], ['rent', 'Rent'], ['water', 'Water'], ['eb', 'Electricity / EB']]
const STATUS = { approved: 'Approved', waiting_approval: 'Pending Approval', rejected: 'Rejected', corrected: 'Corrected', provider: 'Informational' }
const money = value => '₹' + Number(value || 0).toLocaleString('en-IN')

function dateKey(value) {
  if (!value) return ''
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-CA')
}

export default function OwnerPaymentHistory() {
  const [receipt, setReceipt] = useState(null)
  const [records, setRecords] = useState(null)
  const [houses, setHouses] = useState([])
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [filters, setFilters] = useState({ kind: 'all', query: '', month: '', house: '', method: '', status: '', from: '', through: '' })

  useEffect(() => {
    let current = true
    setError(false)
    async function load() {
      const propertyHouses = await listHouses()
      const ids = propertyHouses.map(house => house.id)
      const [rent, water, eb, ebCycles] = await Promise.all([
        listRentPaymentsForHouses(ids),
        Promise.all(ids.map(listWaterPaymentsForHouse)),
        Promise.all(ids.map(listEbPaymentsForHouse)),
        listEbBillCycles(),
      ])
      const directCycles = ebCycles.filter(cycle => cycle.paymentEnabled === false || cycle.billingMode === 'individual-house')
      const direct = directCycles.flatMap(cycle => (cycle.shares || []).filter(share => ids.includes(share.houseId)).map(share => ({
        kind: 'eb', id: cycle.id + '-' + share.houseId, houseId: share.houseId,
        amount: share.shareAmount, status: 'provider', method: 'provider',
        date: dateKey(cycle.createdAt), label: cycle.cycleLabel || 'Provider-direct bill',
      })))
      const mapped = [
        ['rent', rent], ['water', water.flat()], ['eb', eb.flat().filter(entry => !directCycles.some(cycle => cycle.id === entry.billId))],
      ].flatMap(([kind, rows]) => rows.map(row => ({
        ...row, kind, method: row.mode, date: dateKey(row.dateSent || row.submittedAt),
        label: row.applicationNumber || row.id, status: row.status,
      })))
      if (current) {
        setHouses(propertyHouses)
        setRecords([...mapped, ...direct].sort((a, b) => b.date.localeCompare(a.date)))
      }
    }
    load().catch(() => { if (current) setError(true) })
    return () => { current = false }
  }, [attempt])

  const units = new Map(houses.map(house => [house.id, house]))
  const visible = (records || []).filter(row => {
    const house = units.get(row.houseId)
    return (filters.kind === 'all' || row.kind === filters.kind)
      && (!filters.month || (row.month || row.date.slice(0, 7)) === filters.month)
      && (!filters.house || row.houseId === filters.house)
      && (!filters.method || row.method === filters.method)
      && (!filters.status || row.status === filters.status)
      && (!filters.from || row.date >= filters.from)
      && (!filters.through || row.date <= filters.through)
      && [row.label, house?.internalDoorNumber, house?.tenantName].some(value => String(value || '').toLowerCase().includes(filters.query.trim().toLowerCase()))
  })
  const update = (key, value) => setFilters(previous => ({ ...previous, [key]: value }))

  return <div className="space-y-4">
    <header className="flex flex-wrap items-center justify-between gap-2">
      <div><h1 className="rm-workspace-heading">Payment history</h1><p className="rm-workspace-subtitle">Rent, water and electricity records for the selected property</p></div>
      <Link to="/owner/reports" className="ov-link">View monthly reports →</Link>
    </header>
    <input type="search" aria-label="Search payment records" placeholder="Transaction, unit or tenant" className="w-full max-w-md" value={filters.query} onChange={event => update('query', event.target.value)} />
    <div className="flex flex-wrap gap-2">
      {TYPES.map(([kind, label]) => <button type="button" key={kind} className="rm-filter" aria-pressed={filters.kind === kind} onClick={() => update('kind', kind)}>{label}</button>)}
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {[['from', 'From', 'date'], ['through', 'Through', 'date'], ['month', 'Period', 'month']].map(([key, label, type]) =>
        <label key={key} className="min-w-0 text-sm font-medium">{label}<input type={type} className="mt-1 w-full" value={filters[key]} onChange={event => update(key, event.target.value)} /></label>
      )}
      <label className="min-w-0 text-sm font-medium">House / tenant<select className="mt-1 w-full" value={filters.house} onChange={event => update('house', event.target.value)}>
        <option value="">All houses</option>{houses.map(house => <option key={house.id} value={house.id}>{[house.internalDoorNumber, house.tenantName].filter(Boolean).join(' · ')}</option>)}
      </select></label>
      <label className="min-w-0 text-sm font-medium">Method<select className="mt-1 w-full" value={filters.method} onChange={event => update('method', event.target.value)}>
        <option value="">All methods</option>{[...new Set((records || []).map(row => row.method).filter(Boolean))].map(method => <option key={method}>{method}</option>)}
      </select></label>
      <label className="min-w-0 text-sm font-medium">Status<select className="mt-1 w-full" value={filters.status} onChange={event => update('status', event.target.value)}>
        <option value="">All statuses</option>{Object.entries(STATUS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select></label>
    </div>
    {error ? <p role="alert">Could not load payment history. <button className="ov-link" onClick={() => setAttempt(value => value + 1)}>Retry</button></p>
      : !records ? <p role="status">Loading payment history…</p> : <div className="rm-record-list">
      <div className="rm-record-row rm-record-heading"><span>Payment record</span><span>Date</span><span>Method</span><span>Status</span><span>Amount</span></div>
      {visible.map(row => {
        const house = units.get(row.houseId)
        const title = [house?.internalDoorNumber || row.houseId, TYPES.find(([type]) => type === row.kind)?.[1]].join(' · ')
        const status = STATUS[row.status] || row.status || 'Unknown status'
        return <div className="rm-record-row" key={row.kind + row.id}>
          <span><strong>{title}</strong><small className="block text-ink-soft">{row.label}</small><small className="rm-record-mobile" data-status={status}>{[status, row.date].filter(Boolean).join(' · ')}</small></span>
          <span>{row.date || '—'}</span><span>{row.method || '—'}</span><span data-status={status}>{status}</span><span><strong>{money(row.amount)}</strong>{row.kind === 'rent' && row.status === 'approved' && <button className="block ov-link text-xs mt-1" onClick={()=>setReceipt(row)}>View receipt</button>}</span>
        </div>
      })}
      {!visible.length && <p className="p-4 text-sm text-ink-soft">No records match these filters.</p>}
    </div>}
    {receipt && <RentReceipt payment={receipt} house={units.get(receipt.houseId)} onClose={()=>setReceipt(null)}/>}
    <p className="rm-workspace-subtitle">Owner collections include approved receipts. Provider-direct bills are shown for reference.</p>
  </div>
}

