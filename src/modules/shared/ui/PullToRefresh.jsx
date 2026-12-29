import { useState, useRef } from 'react'
import { RefreshCw } from 'lucide-react'

export default function PullToRefresh({ onRefresh, children }) {
  const gesture = useRef(null)
  const inFlight = useRef(false)
  const [pullDistance, setPullDistance] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const MAX_PULL = 100
  const THRESHOLD = 60

  const atTop = target => {
    for (let node = target; node instanceof Element; node = node.parentElement) {
      if (node.scrollTop > 0) return false
    }
    return window.scrollY <= 0
  }
  const cancel = () => {
    gesture.current = null
    if (!inFlight.current) setPullDistance(0)
  }
  const handleTouchStart = e => {
    if (inFlight.current || e.touches.length !== 1 || !atTop(e.target) || e.target.closest?.('input, select, textarea, button')) return
    gesture.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, distance: 0 }
  }
  const handleTouchMove = e => {
    const start = gesture.current
    if (!start || inFlight.current) return
    if (e.touches.length !== 1 || !atTop(e.target)) return cancel()
    const diff = e.touches[0].clientY - start.y
    if (Math.abs(e.touches[0].clientX - start.x) > Math.abs(diff) || diff < 0) return cancel()
    start.distance = Math.min(diff * 0.4, MAX_PULL)
    setPullDistance(start.distance)
  }
  const handleTouchEnd = async () => {
    const distance = gesture.current?.distance || 0
    gesture.current = null
    if (inFlight.current) return
    if (distance < THRESHOLD) { setPullDistance(0); return }
    inFlight.current = true
    setRefreshing(true)
    setPullDistance(THRESHOLD)
    try { await onRefresh() }
    catch (error) { console.warn('Refresh failed', error) }
    finally {
      inFlight.current = false
      setRefreshing(false)
      setPullDistance(0)
    }
  }

  return <div onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} onTouchCancel={cancel}>
    <div role={refreshing ? 'status' : undefined} aria-label={refreshing ? 'Refreshing' : undefined} style={{
      height: pullDistance + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: gesture.current ? 'none' : 'height 0.3s ease', overflow: 'hidden',
    }}>
      <RefreshCw aria-hidden="true" className={'text-brass w-6 h-6 ' + (refreshing ? 'animate-spin' : '')}
        style={{ transform: gesture.current ? 'rotate(' + pullDistance * 3 + 'deg)' : 'none' }} />
    </div>
    {children}
  </div>
}
