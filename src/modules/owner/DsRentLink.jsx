import React, { useEffect, useRef, useState } from 'react'
import { auth } from '../../services/firebase'
import { getActivePropertyId } from '../../services/configService'
import { listHouses } from '../../services/houseService'
import { listRentPaymentsForHouses } from '../../services/rentService'

const target = 'https://assistant.deepusiva.com'
export default function DsRentLink() {
  const session = useRef(null)
  const [status, setStatus] = useState('')
  const [connected, setConnected] = useState(false)
  function stop(message) {
    const link = session.current
    if (link) {
      clearInterval(link.timer)
      window.removeEventListener('message', link.receive)
      if (!link.tab.closed) link.tab.postMessage({ type: 'ds-rent-end' }, target)
    }
    session.current = null
    if (message) { setStatus(message); setConnected(false) }
  }
  useEffect(() => () => stop(), [])
  function start() {
    const uid = auth.currentUser?.uid
    const property = getActivePropertyId() || 'default'
    if (!uid || location.origin !== 'https://rent.deepusiva.com') {
      setStatus('Sign in at rent.deepusiva.com first.')
      return
    }
    if (!window.confirm('Share payment months, amounts and statuses from the selected property with DS for up to 15 minutes? Close other DS tabs first. Reading payments uses Firebase reads.')) return
    const tab = window.open(target + '/#rent-link', '_blank')
    if (!tab) { setStatus('Allow pop-ups for Rental Manager and try again.'); return }
    const link = { tab, expires: Date.now()+900000, next: 0 }
    session.current = link
    setConnected(true)
    setStatus('Unlock the new DS tab and choose Start report. Keep this screen open.')
    function valid() {
      return session.current === link && !tab.closed && Date.now()<link.expires &&
        auth.currentUser?.uid===uid && (getActivePropertyId() || 'default')===property
    }
    link.receive = async e => {
      if (e.origin!==target || e.source!==tab || e.data?.type!=='ds-rent-read' || !valid() || link.busy || Date.now()<link.next) return
      link.busy=true
      link.next=Date.now()+10000
      try {
        const houses=await listHouses(property)
        if (!valid()) return
        const ids=new Set(houses.map(h=>h.id))
        const payments=await listRentPaymentsForHouses([...ids])
        if (!valid()) return
        const rows=payments.filter(p=>ids.has(p.houseId)).map(p=>({
          period:String(p.month || ''), amount:Number(p.amount ?? NaN), status:String(p.status || '')
        }))
        if (rows.length>5000) throw Error()
        tab.postMessage({type:'ds-rent-report',rows},target)
        setStatus('Last report shared at '+new Date().toLocaleTimeString()+'. Keep this screen open to refresh.')
      } catch {
        if(valid()) { tab.postMessage({type:'ds-rent-error'},target); setStatus('Payment read failed. Check access or use CSV.') }
      } finally { link.busy=false }
    }
    window.addEventListener('message',link.receive)
    link.timer=setInterval(()=>{if(!valid())stop('Connection ended. Reconnect to start a new session.')},2000)
  }
  return <section className="bg-paper-raised p-5 rounded-xl border border-brass/20 space-y-3">
    <h3 className="font-semibold">DS Assistant</h3>
    <p className="text-sm">Read-only payment totals for the selected property. Close other DS tabs first. Leave Data Backup to disconnect.</p>
    <button type="button" className="px-4 py-2 border rounded-lg" onClick={connected?()=>stop('Disconnected.'):start}>{connected?'Disconnect DS':'Connect DS Assistant'}</button>
    <p role="status" className="text-sm">{status}</p>
  </section>
}
