import React, { useEffect, useState } from 'react'
import { BadgeCheck, CalendarDays, ChevronRight, CircleAlert, CircleCheck, CirclePlus, Megaphone, PencilLine, Receipt, Upload, UserPlus, Wrench } from 'lucide-react'
import { listActiveNoticesForHouses } from '../../services/noticeService'
import { listAllRequests } from '../../services/maintenanceService'
import { listEbBillCycles, listEbPaymentsForHouse } from '../../services/ebBillService'
import { listWaterBillCycles, listWaterPaymentsForHouse } from '../../services/waterBillService'
import { currentMonthStr } from '../../services/rentService'
import { loadOwnerRentLedger, summarizeOwnerRent } from '../../services/ownerRentLedger'
import { getActivePropertyId } from '../../services/configService'
import { useAuth } from '../../context/AuthContext'
import './ownerOverview.css'

const currency = n => '₹' + n.toLocaleString('en-IN')
const dateLabel = date => new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

function periods() {
  const now = new Date()
  return Array.from({ length: 18 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
    return {
      id: date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0'),
      label: date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
      short: date.toLocaleDateString('en-IN', { month: 'short' }),
    }
  })
}

async function loadUtilityBalances(listCycles, listPaymentsForHouse, houseIds) {
  const [propertyCycles, paymentsByHouse] = await Promise.all([
    listCycles(), Promise.all(houseIds.map(listPaymentsForHouse)),
  ])
  const propertyPayments = paymentsByHouse.flat()
  const cycles = propertyCycles.filter(cycle => cycle.paymentEnabled !== false && cycle.billingMode !== 'individual-house')
  return cycles.map(cycle => {
    const payments = propertyPayments.filter(payment => payment.billId === cycle.id)
    const approvedByHouse = new Map()
    for (const payment of payments) {
      if (payment.status === 'approved') approvedByHouse.set(payment.houseId, (approvedByHouse.get(payment.houseId) || 0) + (Number(payment.amount) || 0))
    }
    const balance = (cycle.shares || []).reduce((total, share) => total + Math.max(0, (Number(share.shareAmount) || 0) - (approvedByHouse.get(share.houseId) || 0)), 0)
    return { balance, month: cycle.createdAt ? new Date(cycle.createdAt).toISOString().slice(0, 7) : null }
  })
}

function recentActivity(data) {
  const notices = (data.notices || []).map(notice => ({
    id: 'notice-' + notice.id, icon: Megaphone, title: notice.title || notice.message, date: notice.createdAt, target: 'notices', detail: 'Announcements', options: { noticeId: notice.id },
  }))
  const requests = (data.requests || []).map(request => ({
    id: 'maintenance-' + request.id, icon: Wrench, title: request.title || request.description, date: request.createdAt, target: 'maintenance', detail: request.status?.replaceAll('_', ' '), options: { requestId: request.id },
  }))
  const payments = data.houses.flatMap(house => house.payments.filter(payment => ['approved', 'waiting_approval'].includes(payment.status)).map(payment => {
    const approved = payment.status === 'approved'
    const door = house.internalDoorNumber || house.govtDoorNumber || house.id
    return {
      id: 'payment-' + payment.id, icon: approved ? CircleCheck : Upload, title: door + (approved ? ' · Rent approved' : ' · Payment proof submitted'),
      date: approved ? payment.approvedAt || payment.submittedAt : payment.submittedAt, target: approved ? 'reports' : 'approvals', detail: currency(Number(payment.amount) || 0),
      options: approved ? { month: payment.month } : { month: payment.month, paymentId: payment.id },
    }
  }))
  return [...notices, ...requests, ...payments].filter(item => item.date && item.title).sort((a, b) => b.date - a.date).slice(0, 4)
}

export default function OwnerHome({ onNavigate, onPendingCount }) {
  const { user } = useAuth()
  const [state, setState] = useState({ status: 'loading' })
  const [retry, setRetry] = useState(0)
  const [month, setMonth] = useState(currentMonthStr)

  useEffect(() => {
    let current = true
    async function load() {
      const houses = await loadOwnerRentLedger()
      if (!current) return
      setState({ status: 'ready', data: { houses } })
      onPendingCount?.(summarizeOwnerRent(houses, currentMonthStr()).submissions)
      const ids = houses.map(house => house.id)
      const propertyId = getActivePropertyId() || 'default'
      const [notices, requests, water, eb] = await Promise.allSettled([
        ids.length ? listActiveNoticesForHouses(ids, propertyId) : [],
        ids.length ? listAllRequests('all', ids) : [],
        loadUtilityBalances(listWaterBillCycles, listWaterPaymentsForHouse, ids),
        loadUtilityBalances(listEbBillCycles, listEbPaymentsForHouse, ids),
      ])
      if (current) setState({ status: 'ready', data: { houses, notices: notices.value, requests: requests.value, water: water.value, eb: eb.value, activityFailed: notices.status === 'rejected' || requests.status === 'rejected' } })
    }
    load().catch(() => { if (current) setState({ status: 'error' }) })
    return () => { current = false }
  }, [retry, onPendingCount])

  if (state.status === 'error') return <p role="alert">Couldn’t load the dashboard. <button className="ov-link" onClick={() => { setState({ status: 'loading' }); setRetry(attempt => attempt + 1) }}>Retry</button></p>
  if (state.status === 'loading') return <p role="status">Loading your property dashboard…</p>

  const { data } = state
  const months = periods()
  const index = months.findIndex(period => period.id === month)
  const period = months[index]
  const summary = summarizeOwnerRent(data.houses, month)
  const chart = months.slice(index, index + 7).reverse().map(item => ({ ...item, ...summarizeOwnerRent(data.houses, item.id) }))
  const occupied = data.houses.filter(house => house.status === 'occupied').length
  const occupancy = data.houses.length + ' houses · ' + occupied + ' occupied · ' + (data.houses.length - occupied) + ' vacant'
  const rate = summary.rate === null ? '—' : summary.rate + '%'
  const attention = summary.rows.filter(row => row.outstanding && !row.awaiting.length).sort((a, b) => b.outstanding - a.outstanding)[0]
  const activity = recentActivity(data)
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  function open(tab, options = {}) {
    onNavigate(tab, options)
  }

  return <div className="owner-overview">
    <header className="ov-intro">
      <div className="ov-desktop"><h1>{greeting}{user?.name && ', ' + user.name.split(' ')[0]}</h1><p>Your property, at a glance. {occupancy}</p></div>
      <h1 className="ov-mobile">Overview</h1>
      <label className="ov-period">
        <select aria-label="Rent period" value={month} onChange={event => setMonth(event.target.value)}>
          {months.slice(0, 12).map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
        <CalendarDays size={16} aria-hidden="true" />
      </label>
    </header>

    <div className="ov-metrics ov-desktop">
      <section><p>Expected rent</p><strong>{currency(summary.expected)}</strong><small>{period.short} · {summary.rows.filter(row => row.expected > 0).length} houses billed</small></section>
      <section><p>Rent received</p><strong>{currency(summary.received)}</strong><small>Approved receipts only · {rate} collected</small></section>
      <section><p>Outstanding rent</p><strong>{currency(summary.outstanding)}</strong><small>{currency(summary.pending)} pending approval</small></section>
    </div>
    <section className="ov-mobile ov-mobile-summary" aria-label="Monthly rent summary">
      <div><small>RENT RECEIVED</small><b>{rate} collected</b></div>
      <div><strong>{currency(summary.received)}</strong><small>of {currency(summary.expected)} expected</small></div>
      <progress aria-label="Rent collection percentage" value={Math.min(summary.rate || 0, 100)} max="100" />
      <div><span>{currency(summary.outstanding)} outstanding</span><small>{occupancy}</small></div>
    </section>

    <div className="ov-row ov-rent-row">
      <section className="ov-desktop ov-collection">
        <header><h2>Rent collection</h2><button className="ov-link" onClick={() => open('reports', { month })}>View report →</button></header>
        <header><small>Received as a share of expected rent</small><small className="ov-accent">{period.short} · {rate}</small></header>
        <div className="ov-chart">
          {chart.map(item => <div key={item.id} aria-label={item.label + ' · ' + currency(item.received) + ' received'} title={item.label + ' · ' + (item.rate === null ? 'No expected rent' : item.rate + '% collected')}>
            <span className="ov-track" data-selected={item.id === month}><i style={{ height: Math.min(item.rate || 0, 100) + '%' }} /></span><small>{item.short}</small>
          </div>)}
        </div>
      </section>
      <section className="ov-attention">
        <h2 className="ov-desktop">Needs your attention</h2>
        <div className="ov-approval ov-desktop">
          <div><strong>{summary.submissions} rent submissions · {currency(summary.pending)}</strong><p>Awaiting approval</p></div>
          <button className="ov-primary" onClick={() => open('approvals', { month })}>Approve rent</button>
        </div>
        <button className="ov-mobile ov-mobile-approval" onClick={() => open('approvals', { month })}>
          <BadgeCheck size={20} /><span><strong>Approve rent · {summary.submissions} submissions</strong><small>{currency(summary.pending)} pending approval</small></span><ChevronRight size={18} />
        </button>
        {attention && <button className="ov-balance" onClick={() => open('houses', { houseId: attention.id })}>
          <CircleAlert size={18} /><span><strong>{attention.door}{attention.tenant && ' · ' + attention.tenant}</strong><small>{currency(attention.outstanding)} rent outstanding</small></span><ChevronRight size={18} />
        </button>}
        <div className="ov-utilities">
          {[['Water', 'water', data.water], ['Owner-collectible EB', 'eb', data.eb]].map(([label, tab, cycles]) => <button key={tab} onClick={() => open(tab)}>
            <small>{label}</small><strong>{cycles ? currency(cycles.filter(cycle => cycle.month === month).reduce((total, cycle) => total + cycle.balance, 0)) + ' unpaid' : 'View bills →'}</strong>
          </button>)}
        </div>
      </section>
    </div>

    <div className="ov-row ov-lower">
      <section className="ov-activity">
        <header><h2>Recent activity</h2><button className="ov-link" onClick={() => open('activity')}>View all →</button></header>
        {activity.map(({ id, icon: Icon, title, date, detail, target, options }) => <button className="ov-activity-item" key={id} onClick={() => open(target, options)}>
          <Icon size={17} /><span><strong>{title}</strong><small>{dateLabel(date)}{detail && ' · ' + detail}</small></span><ChevronRight size={16} />
        </button>)}
        {!activity.length && <p>{data.activityFailed ? 'Some activity is unavailable.' : 'No recent activity.'}</p>}
      </section>
      <section className="ov-quick">
        <h2>Quick actions</h2>
        <div className="ov-actions">
          {[
            ['Add payment', 'manualEntry', CirclePlus, { month }],
            ['Approve rent', 'approvals', BadgeCheck, { month }],
            ['Manual entry', 'manualEntry', PencilLine, { month }],
            ['Add bill', 'addBill', Receipt],
            ['Add tenant', 'houses', UserPlus, { assign: true }],
          ].map(([label, tab, Icon, options], i) => <button className={i === 0 ? 'ov-primary' : i === 1 ? 'ov-mobile' : 'ov-outline'} key={label} onClick={() => open(tab, options)}>
            <Icon className="ov-mobile" size={20} aria-hidden="true" /><span>{label}</span>
          </button>)}
        </div>
      </section>
    </div>
  </div>
}
