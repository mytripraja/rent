import React, { useEffect, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../services/firebase'
import { listHouses } from '../../services/houseService'
import { currentMonthStr, listRentHistory } from '../../services/rentService'
import { listActiveNoticesForHouses } from '../../services/noticeService'
import { listAllComplaints } from '../../services/complaintService'
import { activeInMonth } from '../../utils/rentPeriod'
import { useAuth } from '../../context/AuthContext'
import './ownerOverview.css'

const currency = n => '₹' + n.toLocaleString('en-IN')
function periods() {
  const now = new Date()
  return Array.from({ length: 18 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    return { id: d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0'), label: d.toLocaleDateString('en-IN',{month:'long',year:'numeric'}), short: d.toLocaleDateString('en-IN',{month:'short'}) }
  })
}
function summarize(rows, month) {
  let expected = 0, received = 0, pending = 0, submissions = 0
  const overdue = []
  for (const house of rows) {
    const active = house.history.filter(entry => entry.month == null && activeInMonth(entry,month)).sort((a,b)=>Number(b.movedInAt || 0)-Number(a.movedInAt || 0))[0]
    const rent = Number(active?.rentAmount ?? (month === currentMonthStr() && house.status === 'occupied' ? house.rentAmount : 0)) || 0
    let approved = 0
    for (const p of house.payments.filter(p => p.month === month)) {
      if (p.status === 'approved') approved += Number(p.amount) || 0
      if (p.status === 'waiting_approval') { pending += Number(p.amount) || 0; submissions++ }
    }
    expected += rent
    received += approved
    if (rent > approved) overdue.push({id:house.id, door:house.internalDoorNumber || house.govtDoorNumber || house.id, balance:rent-approved})
  }
  return { expected, received, pending, submissions, overdue, outstanding:overdue.reduce((sum,h)=>sum+h.balance,0) }
}
export default function OwnerHome({onNavigate}) {
  const {user} = useAuth()
  const [data,setData] = useState(null), [failure,setFailure] = useState(false), [retry,setRetry] = useState(0)
  const [month,setMonth] = useState(currentMonthStr)
  useEffect(()=>{
    let current = true
    async function load() {
      const houses = await listHouses(), ids = houses.map(h=>h.id)
      const [rows,notices,issues] = await Promise.all([
        Promise.all(houses.map(async house=>{
          const [payments,snapshot] = await Promise.all([listRentHistory(house.id),getDocs(collection(db,'houses',house.id,'history'))])
          return {...house,payments,history:snapshot.docs.map(d=>d.data())}
        })),
        listActiveNoticesForHouses(ids), listAllComplaints(ids,houses[0]?.propertyId || null)
      ])
      if(current) setData({rows,notices,issues})
    }
    load().catch(()=>{if(current)setFailure(true)})
    return ()=>{current=false}
  },[retry])
  if(failure) return <p role="alert">Couldn’t load the dashboard. <button onClick={()=>{setFailure(false);setRetry(retry+1)}}>Retry</button></p>
  if(!data) return <p role="status">Loading your property dashboard…</p>
  const months = periods(), index = months.findIndex(p=>p.id===month)
  const chart = months.slice(index,index+7).reverse().map(p=>({...p,...summarize(data.rows,p.id)}))
  const summary = chart[chart.length-1], occupied = data.rows.filter(h=>h.status==='occupied').length
  const hour = new Date().getHours(), greeting = hour<12?'Good morning':hour<17?'Good afternoon':'Good evening'
  const link = (text,tab,primary=false) => <button className={primary?'ov-primary':'ov-link'} onClick={()=>onNavigate(tab)}>{text}</button>
  return <div className="owner-overview">
    <div className="ov-intro"><div><h2>{greeting}{user?.name && ', '+user.name.split(' ')[0]}</h2><p>Your property, at a glance. {data.rows.length} houses · {occupied} occupied · {data.rows.length-occupied} vacant</p></div>
    <label className="ov-period"><CalendarDays size={16}/><select aria-label="Rent period" value={month} onChange={e=>setMonth(e.target.value)}>{months.slice(0,12).map(p=><option key={p.id} value={p.id}>{p.label}</option>)}</select></label></div>
    <div className="ov-metrics">{[['Expected rent',summary.expected,summary.label],['Rent received',summary.received,'Approved receipts only'],['Outstanding rent',summary.outstanding,currency(summary.pending)+' pending approval']].map(([title,value,note])=><section key={title}><p>{title}</p><strong>{currency(value)}</strong><small>{note}</small></section>)}</div>
    <div className="ov-row"><section><header><h3>Rent collection</h3>{link('View report →','reports')}</header><p>Received as a share of expected rent</p><div className="ov-chart">{chart.map(p=>{
      const rate=p.expected?Math.round(p.received/p.expected*100):null
      return <div key={p.id} aria-label={p.label+' · '+currency(p.received)+' received'}><small>{rate===null?'—':rate+'%'}</small><span className="ov-track"><i style={{height:Math.min(rate||0,100)+'%'}}/></span><small>{p.short}</small></div>
    })}</div></section>
    <section><h3>Needs your attention</h3><div className="ov-line"><div><b>{summary.submissions} rent submissions · {currency(summary.pending)}</b><p>Awaiting approval</p></div>{link('Approve rent','approvals',true)}</div>{summary.overdue.slice(0,3).map(h=><div key={h.id} className="ov-line"><span>{h.door} · {currency(h.balance)} outstanding</span>{link('Review →','tenants')}</div>)}<div className="ov-line">{link('Water bills →','water')}{link('Electricity bills →','eb')}</div></section></div>
    <div className="ov-row"><section><header><h3>Recent activity</h3>{link('Announcements →','notices')}</header>{data.notices.slice(0,3).map(n=><div className="ov-line" key={n.id}><span>{n.title || n.message}</span>{link('View →','notices')}</div>)}<div className="ov-line"><span>{data.issues.filter(i=>i.status==='open').length} open maintenance requests</span>{link('View →','complaints')}</div></section>
    <section><h3>Quick actions</h3><div className="ov-actions">{link('Add payment','manualEntry',true)}{link('Add bill','eb')}{link('Add tenant','houses')}{link('Payment calendar','calendar')}</div></section></div>
  </div>
}
