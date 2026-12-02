import React, { useEffect, useState } from 'react'
import { Wifi, WifiOff } from 'lucide-react'
import AppStatusPage from './AppStatusPage'

export function OfflineStatus() {
  const [online, setOnline] = useState(() => navigator.onLine)
  const [dismissed, setDismissed] = useState(false)
  const [reconnected, setReconnected] = useState(false)
  const [showRetry, setShowRetry] = useState(false)

  useEffect(() => {
    let timer
    const goOffline = () => { clearTimeout(timer); setOnline(false); setDismissed(false); setReconnected(false) }
    const goOnline = () => {
      clearTimeout(timer)
      setOnline(true)
      setShowRetry(false)
      setReconnected(true)
      timer = setTimeout(() => setReconnected(false), 3500)
    }
    window.addEventListener('offline', goOffline)
    window.addEventListener('online', goOnline)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('offline', goOffline)
      window.removeEventListener('online', goOnline)
    }
  }, [])

  if (!online && !dismissed) return <div className="rm-offline-overlay">
    <AppStatusPage state="offline" onPrimary={() => setShowRetry(true)} onSecondary={() => { setDismissed(true); setShowRetry(false) }} />
    {showRetry && <p className="rm-offline-feedback" role="status">Still offline. Reconnect your device and the app will resume automatically.</p>}
  </div>

  if (online && !reconnected) return null
  return <div className="rm-connectivity-banner" role="status">
    {online ? <><Wifi size={17} /> Back online</> : <><WifiOff size={17} /> Offline <button type="button" onClick={() => setDismissed(false)}>Connection details</button></>}
  </div>
}

export function GlobalErrorBoundary({ children }) {
  return <ErrorBoundary>{children}</ErrorBoundary>
}

class ErrorBoundary extends React.Component {
  state = { error: null }

  static getDerivedStateFromError(error) { return { error } }

  componentDidCatch(error, info) { console.error('Rental Manager render error', error, info) }

  recover = () => window.location.reload()

  render() {
    if (!this.state.error) return this.props.children
    return <AppStatusPage state="server" onPrimary={this.recover} onSecondary={() => window.location.assign('/')} />
  }
}
