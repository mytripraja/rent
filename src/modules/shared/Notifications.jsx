import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Bell, Check, MessageCircle, Settings, Wallet, Wrench, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { markAllAsRead, markAsRead, subscribeToNotifications } from '../../services/notificationService'
import { isQuietTime, notificationCategory, readNotificationPreferences, saveNotificationPreferences } from '../../services/notificationPreferences'
import { requestNotificationPermission, showBrowserNotification } from '../../services/pushService'
import { useToast } from './ui/Toast'
import { SurfaceHeader } from './AppStatusPage'

const NotificationContext = createContext({ rows: [], error: false })
const time = timestamp => timestamp ? new Date(timestamp).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : ''
const icons = { rent: Wallet, messages: MessageCircle, maintenance: Wrench, general: Bell }

export function useNotificationInbox() { return useContext(NotificationContext) }

function activityLink(row, user) {
  const owner = user?.role === 'owner' || user?.role === 'admin'
  const category = notificationCategory(row.type)
  const conversationId = row.metadata?.conversationId
  if (conversationId && /^\w[\w-]{0,119}$/.test(conversationId)) return { to: (owner ? '/owner' : '/tenant') + '/messages/' + conversationId, label: 'Reply' }
  if (category === 'rent') {
    if (!owner) return { to: '/tenant', state: { section: /eb_|water_/.test(row.type) ? 'bills' : 'rent' }, label: 'View payments' }
    const to = row.type === 'rent_submitted' ? '/owner/approvals' : /eb_/.test(row.type) ? '/owner/eb-bill' : /water_/.test(row.type) ? '/owner/water-bill' : '/owner/payment-history'
    return { to, label: row.type === 'rent_submitted' ? 'Review payment' : 'View payment' }
  }
  if (category === 'maintenance' && row.type !== 'complaint_received') return owner
    ? { to: '/owner/more?tool=maintenance', label: 'View requests' } : { to: '/tenant', state: { section: 'maintenance' }, label: 'View requests' }
  if (row.type === 'notice_posted') return owner ? { to: '/owner/notices', label: 'View notices' } : { to: '/tenant', state: { section: 'notices' }, label: 'View notices' }
  return null
}

export function NotificationProvider({ children }) {
  const { user } = useAuth()
  return <NotificationSubscription key={user?.uid || 'guest'} user={user}>{children}</NotificationSubscription>
}

function NotificationSubscription({ user, children }) {
  const [rows, setRows] = useState([])
  const [error, setError] = useState(false)
  const [prefs, setPrefs] = useState(readNotificationPreferences)
  const [received, setReceived] = useState(null)
  const seen = useRef(null)
  const isMuted = row => {
    if (!row.metadata?.conversationId) return false
    try { return Boolean(JSON.parse(localStorage.getItem('rm_conversations_' + user?.uid) || '{}')[row.metadata.conversationId]?.muted) }
    catch { return false }
  }
  const location = useLocation()

  useEffect(() => {
    const refresh = () => setPrefs(readNotificationPreferences())
    window.addEventListener('rm:notification-preferences', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('rm:notification-preferences', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  useEffect(() => {
    if (!user?.uid) return
    return subscribeToNotifications(user.uid, next => {
      const current = readNotificationPreferences()
      const latest = seen.current && next.find(row => !row.read && !seen.current.has(row.id) && current[notificationCategory(row.type)] && !isMuted(row))
      seen.current = new Set(next.map(row => row.id))
      setRows(next)
      if (latest && !isQuietTime(current)) {
        if (current.inApp) setReceived(latest)
        if (current.browser && document.hidden) showBrowserNotification(latest.title, latest.message)
      }
    }, 75, () => setError(true))
  }, [user?.uid])

  const visible = rows.filter(row => prefs[notificationCategory(row.type)])
  const item = received && visible.find(row => row.id === received.id && !row.read && !isMuted(row))
  return <NotificationContext.Provider value={{ rows: visible, error }}>
    {children}
    {item && prefs.inApp && !location.pathname.startsWith('/notifications') && <ReceivedBanner row={item} user={user} dismiss={() => setReceived(null)} />}
  </NotificationContext.Provider>
}

function ReceivedBanner({ row, user, dismiss }) {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const action = activityLink(row, user)
  async function mark() {
    try { await markAsRead(row.id); dismiss() }
    catch { showToast({ message: 'Could not mark the notification as read.', type: 'error' }) }
  }
  return <aside className="rm-received-banner" role="status">
    <header><span className="rm-surface-label"><Bell size={16} /> Rental Manager</span><button type="button" aria-label="Dismiss notification" onClick={dismiss}><X size={18} /></button></header>
    <strong>{row.title}</strong><p>{row.message}</p>
    <div><button type="button" className="rm-surface-primary" onClick={() => { dismiss(); navigate(action?.to || '/notifications', { state: action?.state }) }}>{action?.label || 'Open notifications'}</button><button type="button" className="rm-surface-secondary" onClick={mark}>Mark read</button></div>
  </aside>
}

export function NotificationInbox() {
  const { user } = useAuth()
  const { rows, error } = useNotificationInbox()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [onlyUnread, setOnlyUnread] = useState(false)
  const [working, setWorking] = useState(false)
  const unread = rows.filter(row => !row.read)
  const shown = onlyUnread ? unread : rows
  const today = new Date().toDateString()
  const sections = [['Today', shown.filter(row => new Date(row.createdAt).toDateString() === today)], ['Earlier', shown.filter(row => new Date(row.createdAt).toDateString() !== today)]]

  async function mark(id) {
    try { await (id ? markAsRead(id) : markAllAsRead(user.uid)) }
    catch { showToast({ message: 'Could not update notifications.', type: 'error' }) }
  }

  return <div className="rm-app-surface">
    <SurfaceHeader title="Notifications" onBack={() => navigate('/')} action={<Link className="rm-surface-icon" to="/notifications/preferences" aria-label="Notification preferences"><Settings size={20} /></Link>} />
    <div className="rm-surface-stack">
      <h1>{unread.length ? <>You’re up to date.<br />Almost.</> : 'You’re up to date.'}</h1>
      <div className="rm-surface-tabs"><button type="button" aria-pressed={!onlyUnread} onClick={() => setOnlyUnread(false)}>All</button><button type="button" aria-pressed={onlyUnread} onClick={() => setOnlyUnread(true)}>Unread · {unread.length}</button></div>
      {error && <p role="alert">Could not load notifications.</p>}
      {!shown.length && !error && <p>No {onlyUnread ? 'unread ' : ''}notifications.</p>}
      {sections.filter(([, items]) => items.length).map(([label, items]) => <section className="rm-surface-stack" key={label}>
        <h2 className="rm-surface-label">{label}</h2>
        {items.map(row => {
          const Icon = icons[notificationCategory(row.type)]
          const action = activityLink(row, user)
          return <article key={row.id} className="rm-notification-card" data-unread={!row.read}>
            <Icon size={21} aria-hidden="true" /><div className="min-w-0"><h3>{row.title}</h3><p>{row.message}</p><small>{time(row.createdAt)}</small>
              {action && <Link to={action.to} state={action.state} onClick={() => { if (!row.read) void mark(row.id) }}>{action.label} →</Link>}
              {!action && !row.read && <button type="button" onClick={() => mark(row.id)}><Check size={14} /> Mark read</button>}
            </div>
          </article>
        })}
      </section>)}
      {unread.length > 0 && <button className="rm-surface-secondary" type="button" disabled={working} onClick={async () => { setWorking(true); try { await mark() } finally { setWorking(false) } }}>Mark all as read</button>}
    </div>
  </div>
}

export function PreferenceSwitch({ title, description, checked, onChange }) {
  return <label className="rm-surface-row"><span><strong>{title}</strong><small>{description}</small></span><input className="rm-surface-switch" type="checkbox" role="switch" checked={checked} onChange={event => onChange(event.target.checked)} /></label>
}

export function NotificationPreferences() {
  const [prefs, setPrefs] = useState(readNotificationPreferences)
  const [feedback, setFeedback] = useState('')
  const navigate = useNavigate()
  const set = (key, value) => setPrefs(previous => ({ ...previous, [key]: value }))
  const controls = [
    ['browser', 'Browser notifications', 'Alerts on this device while Rental Manager is open'],
    ['inApp', 'In-app banners', 'Show newly received activity inside Rental Manager'],
    ['rent', 'Payments & reminders', 'Rent, utilities and approval updates'],
    ['messages', 'Messages & mentions', 'New conversations, replies and notices'],
    ['maintenance', 'Maintenance', 'Requests, visits and status changes'],
    ['general', 'Other updates', 'General property activity'],
  ]
  async function save(event) {
    event.preventDefault()
    saveNotificationPreferences(prefs)
    let permission
    if (prefs.browser) {
      try { permission = await requestNotificationPermission() } catch {}
    }
    setFeedback(permission === 'denied' ? 'Preferences saved. Browser notifications are blocked on this device.' : 'Preferences saved.')
  }
  return <form className="rm-app-surface" onSubmit={save}>
    <SurfaceHeader title="Notification preferences" onBack={() => navigate('/notifications')} />
    <div className="rm-surface-stack">
      <h1>Only what matters.</h1><p>Choose what reaches you and when.</p>
      {controls.map(([key, title, description], i) => <React.Fragment key={key}>
        {i === 0 && <h2 className="rm-surface-label">Delivery</h2>}{i === 2 && <h2 className="rm-surface-label">Activity</h2>}
        <PreferenceSwitch title={title} description={description} checked={prefs[key]} onChange={value => set(key, value)} />
      </React.Fragment>)}
      <PreferenceSwitch title="Quiet hours" description="Pause new banners and browser alerts on this device" checked={Boolean(prefs.quietEnabled)} onChange={value => set('quietEnabled', value)} />
      {prefs.quietEnabled && <div className="grid grid-cols-2 gap-3 rm-surface-info">
        {[['quietFrom', 'From', '22:00'], ['quietTo', 'To', '08:00']].map(([key, label, fallback]) => <label key={key} className="rm-surface-field">{label}<input type="time" required value={prefs[key] || fallback} onChange={event => set(key, event.target.value)} /></label>)}
      </div>}
      <button type="submit" className="rm-surface-primary">Save preferences</button>
      {feedback && <p role="status">{feedback}</p>}
    </div>
  </form>
}
