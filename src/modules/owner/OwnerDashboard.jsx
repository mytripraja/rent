import React, { Component, useEffect, useState, Suspense } from 'react'
import { useNavigate, useLocation, useParams, Routes, Route } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BadgeCheck, BarChart3, Bell, Building2, CalendarDays, CircleUserRound, Droplets, FileText,
  History, Home, IndianRupee, LayoutDashboard, Menu, Megaphone, MessageSquareWarning,
  MessagesSquare, Phone, Settings, Users, Wallet, Wrench, Zap, ZapOff
} from 'lucide-react'

const MessagesWorkspace = React.lazy(() => import('../shared/MessagesWorkspace'))
const OwnerHome = React.lazy(() => import('./OwnerHome'))
const HouseManager = React.lazy(() => import('./HouseManager'))
const TenantsSection = React.lazy(() => import('./TenantsSection'))
const RentApprovalQueue = React.lazy(() => import('./RentApprovalQueue'))
const OwnerUtilityOverview = React.lazy(() => import('./OwnerUtilityOverview'))
const EBBillCreator = React.lazy(() => import('./EBBillCreator'))
const EBApprovalQueue = React.lazy(() => import('./EBApprovalQueue'))
const WaterBillCreator = React.lazy(() => import('./WaterBillCreator'))
const WaterApprovalQueue = React.lazy(() => import('./WaterApprovalQueue'))
const NoticeManager = React.lazy(() => import('./NoticeManager'))
const ComplaintInbox = React.lazy(() => import('./ComplaintInbox'))
const ServiceContactsManager = React.lazy(() => import('./ServiceContactsManager'))
const ManualEntryForTenant = React.lazy(() => import('./ManualEntryForTenant'))
const PaymentReminders = React.lazy(() => import('./PaymentReminders'))
const OwnerPaymentHistory = React.lazy(() => import('./OwnerPaymentHistory'))
const MonthlyReport = React.lazy(() => import('./MonthlyReport'))
const DocumentVerification = React.lazy(() => import('./DocumentVerification'))
const ExpenseTracker = React.lazy(() => import('./ExpenseTracker'))
const CommunityBoard = React.lazy(() => import('../shared/CommunityBoard'))
const AnalyticsDashboard = React.lazy(() => import('./AnalyticsDashboard'))
const PaymentCalendar = React.lazy(() => import('./PaymentCalendar'))
const OwnerSettings = React.lazy(() => import('./OwnerSettings'))
const MoreMenu = React.lazy(() => import('./MoreMenu'))
import LoadingScreen from '../shared/LoadingScreen'
import AppStatusPage from '../shared/AppStatusPage'
import NotFoundPage from '../public/NotFoundPage'
import DadLiteDashboard from './DadLiteDashboard'
import SearchBar from '../shared/SearchBar'
import WorkspaceAccount from '../shared/WorkspaceAccount'
import '../shared/workspace.css'
import UserSettingsModal from '../shared/UserSettingsModal'
import NotificationBell from '../shared/ui/NotificationBell'
import InstallAppPrompt from '../shared/ui/InstallAppPrompt'
import PropertySwitcher from './PropertySwitcher'

import { useAuth } from '../../context/AuthContext'

const TABS = [
  { id: 'home', route: 'home', label: 'Dashboard', mobileLabel: 'Dashboard', icon: LayoutDashboard },
  { id: 'messages', route: 'messages', label: 'Messages', icon: MessagesSquare },
  { id: 'houses', route: 'houses', label: 'Houses', mobileLabel: 'Houses', icon: Home },
  { id: 'tenants', route: 'tenants', label: 'Tenants', mobileLabel: 'Tenants', icon: Users },
  { id: 'approvals', route: 'approvals', label: 'Rent Approvals', mobileLabel: 'Approvals', icon: BadgeCheck },
  { id: 'manualEntry', route: 'manual-entry', label: 'Manual Payments', icon: Wallet },
  { id: 'eb', route: 'eb-bill', label: 'EB Bills', icon: Zap },
  { id: 'ebApprovals', route: 'eb-approvals', label: 'EB approvals', icon: ZapOff },
  { id: 'water', route: 'water-bill', label: 'Water Bills', icon: Droplets },
  { id: 'waterApprovals', route: 'water-approvals', label: 'Water approvals', icon: Droplets },
  { id: 'expenses', route: 'expenses', label: 'Expenses', icon: IndianRupee },
  { id: 'calendar', route: 'calendar', label: 'Payment calendar', icon: CalendarDays },
  { id: 'complaints', route: 'complaints', label: 'Complaints', icon: MessageSquareWarning },
  { id: 'notices', route: 'notices', label: 'Announcements', icon: Megaphone },
  { id: 'reminders', route: 'reminders', label: 'Reminders', icon: Bell },
  { id: 'documents', route: 'documents', label: 'Documents', icon: FileText },
  { id: 'contacts', route: 'contacts', label: 'Service contacts', icon: Phone },
  { id: 'community', route: 'community', label: 'Community', icon: MessagesSquare },
  { id: 'paymentHistory', route: 'payment-history', label: 'Payment History', icon: History },
  { id: 'reports', route: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'analytics', route: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'addBill', route: 'bills', label: 'Add bill', icon: Droplets },
  { id: 'settings', route: 'settings', label: 'Settings', icon: Settings },
  { id: 'more', route: 'more', label: 'More tools', mobileLabel: 'More', icon: Menu },
]

const MOBILE_PRIMARY = ['home', 'houses', 'messages', 'approvals', 'more']
const SIDEBAR = [
  ['home', 'houses', 'tenants', 'messages'],
  ['approvals', 'manualEntry', 'water', 'eb', 'paymentHistory'],
  ['notices', 'maintenance', 'documents'],
  ['reports', 'settings', 'more'],
]
const EXTRA_DESTINATIONS = {
  maintenance: { label: 'Maintenance', icon: Wrench },
}

export default function OwnerDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const pathSegment = location.pathname.split('/')[2] || 'home'
  const activeTabObj = TABS.find(t => t.route === pathSegment) || TABS[0]
  const tab = activeTabObj.id
  const [searchHouseId, setSearchHouseId] = useState(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [propertyVersion, setPropertyVersion] = useState(0)
  const [propertyName, setPropertyName] = useState('')
  const [propertyReady, setPropertyReady] = useState(false)
  const [pendingCount, setPendingCount] = useState(null)

  useEffect(() => {
    const refresh = () => { setPendingCount(null); setPropertyVersion(version => version + 1) }
    window.addEventListener('rm:property-changed', refresh)
    window.addEventListener('rm:property-created', refresh)
    return () => {
      window.removeEventListener('rm:property-changed', refresh)
      window.removeEventListener('rm:property-created', refresh)
    }
  }, [])

  // Warm the most-used lazily-loaded screens once the dashboard is idle so
  // moving between sections feels instant instead of showing a loader.
  useEffect(() => {
    const warm = () => {
      import('./OwnerHome')
      import('./HouseManager')
      import('./TenantsSection')
      import('./RentApprovalQueue')
      import('./PaymentCalendar')
      import('./MoreMenu')
    }
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(warm, { timeout: 3000 })
      return () => window.cancelIdleCallback?.(id)
    }
    const timer = setTimeout(warm, 1500)
    return () => clearTimeout(timer)
  }, [])

  function go(tab, options = {}) {
    if (['maintenance', 'activity'].includes(tab)) return navigate('/owner/more?tool=' + tab, { state: options })
    if (tab === 'addBill') return navigate('/owner/bills')
    const target = TABS.find(item => item.id === tab)?.route || 'home'
    const state = tab === 'tenants' ? { ...options, resetTenantsAt: Date.now() } : options
    navigate(target === 'home' ? '/owner' : '/owner/' + target, { state })
  }

  function handleSearchSelect(houseId) {
    setSearchHouseId(houseId)
    navigate('/owner/tenants', { state: { houseId } })
  }

  if (user?.appMode === 'dad-lite') return <DadLiteDashboard />

  return (
    <div className="rm-workspace min-h-screen">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <header className="rm-workspace-toolbar">
        <div className="rm-workspace-context">
          <Building2 className="rm-workspace-mobile" size={20} aria-hidden="true" />
          <div className="min-w-0">
            <PropertySwitcher onPropertyName={setPropertyName} onReady={() => setPropertyReady(true)} />
            <small className="rm-workspace-mobile truncate">{user?.name} · Owner workspace</small>
          </div>
        </div>
        <div className="rm-workspace-toolbar-actions">
          {propertyReady && <div className="hidden md:block"><SearchBar key={propertyVersion} onSelectHouse={handleSearchSelect} /></div>}
          <NotificationBell userId={user?.uid} />
          <WorkspaceAccount user={user} onSettings={() => setSettingsOpen(true)} />
        </div>
      </header>

      <aside className="rm-workspace-sidebar">
        <div className="rm-workspace-brand"><img src="/icon-192.png" width="26" height="26" alt="" />Rental Manager</div>
        <div className="rm-workspace-identity"><small>OWNER WORKSPACE</small><strong>{propertyName || 'Select apartment'}</strong></div>
        <nav className="rm-workspace-destinations" aria-label="Owner workspace">
          {SIDEBAR.map(group => <div key={group[0]}>
            {group.map(id => {
              const item = TABS.find(entry => entry.id === id) || EXTRA_DESTINATIONS[id]
              const active = id === 'maintenance' ? location.search === '?tool=maintenance' : tab === id
              return <button key={id} type="button" onClick={() => go(id)} aria-current={active ? 'page' : undefined}>
                <item.icon size={17} aria-hidden="true" /><span>{item.label}</span>{id === 'approvals' && pendingCount > 0 && <span className="rm-workspace-badge">{pendingCount}</span>}
              </button>
            })}
          </div>)}
        </nav>
        <button type="button" className="rm-workspace-profile" onClick={() => setSettingsOpen(true)}>
          <CircleUserRound size={20} aria-hidden="true" /><span><strong>{user?.name}</strong><small>Property owner</small></span>
        </button>
      </aside>

      <main id="main-content" tabIndex={-1} className="rm-workspace-main">
        <div className="max-w-[1400px] mx-auto">
            {!propertyReady ? <LoadingScreen /> : <AnimatePresence mode="wait">
              <motion.div key={(pathSegment === 'messages' ? 'messages' : location.key) + ':' + propertyVersion} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: .16 }}>
                <Suspense fallback={<LoadingScreen />}>
                  <RouteErrorBoundary>
                    <Routes location={location}>
                    <Route index element={<OwnerHome onNavigate={go} onPendingCount={setPendingCount} />} />
                    <Route path="home" element={<OwnerHome onNavigate={go} onPendingCount={setPendingCount} />} />
                    <Route path="messages/:threadId?" element={<OwnerMessages user={user} />} />
                    <Route path="houses" element={<HouseManager openHouseId={location.state?.houseId} assigning={location.state?.assign} />} />
                    <Route path="tenants" element={<TenantsSection openHouseId={searchHouseId || location.state?.houseId} onOpenHouseHandled={() => setSearchHouseId(null)} />} />
                    <Route path="calendar" element={<PaymentCalendar />} />
                    <Route path="approvals" element={<RentApprovalQueue onPendingCount={setPendingCount} />} />
                    <Route path="eb-bill" element={<OwnerUtilityOverview utility="eb" />} /><Route path="eb-bill/create" element={<EBBillCreator />} />
                    <Route path="eb-approvals" element={<EBApprovalQueue />} />
                    <Route path="water-bill" element={<OwnerUtilityOverview utility="water" />} /><Route path="water-bill/create" element={<WaterBillCreator />} />
                    <Route path="water-approvals" element={<WaterApprovalQueue />} />
                    <Route path="notices" element={<NoticeManager />} />
                    <Route path="complaints" element={<ComplaintInbox />} />
                    <Route path="contacts" element={<ServiceContactsManager />} />
                    <Route path="manual-entry" element={<ManualEntryForTenant />} />
                    <Route path="documents" element={<DocumentVerification />} />
                    <Route path="expenses" element={<ExpenseTracker />} />
                    <Route path="reminders" element={<PaymentReminders />} />
                    <Route path="settings" element={<OwnerSettings admin={user?.role === 'admin'} onAccountSettings={() => setSettingsOpen(true)} />} />
                    <Route path="payment-history" element={<OwnerPaymentHistory />} />
                    <Route path="reports" element={<MonthlyReport />} />
                    <Route path="analytics" element={<AnalyticsDashboard />} />
                    <Route path="community" element={<CommunityBoard user={user} canModerate />} />
                    <Route path="bills" element={<div className="space-y-4"><h1 className="rm-workspace-heading">Add bill</h1><div className="flex flex-wrap gap-3"><button className="rm-secondary-button" onClick={() => go('water')}>Water bill</button><button className="rm-secondary-button" onClick={() => go('eb')}>Electricity bill</button></div></div>} />
                    <Route path="more" element={<><details className="mb-4 bg-paper-raised rounded-xl border border-[var(--rm-border)] p-3"><summary className="font-semibold">Workspace shortcuts</summary><div className="my-3 md:hidden"><SearchBar key={propertyVersion} onSelectHouse={handleSearchSelect} /></div><div className="grid grid-cols-2 gap-1 mt-2">{TABS.filter(item => !MOBILE_PRIMARY.includes(item.id)).map(item => <button key={item.id} className="min-h-11 text-left px-2 text-sm" onClick={() => go(item.id)}>{item.label}</button>)}</div></details><MoreMenu /></>} />
                    <Route path="*" element={<NotFoundPage inline />} />
                    </Routes>
                  </RouteErrorBoundary>
                </Suspense>
              </motion.div>
            </AnimatePresence>}
          </div>
      </main>

      <nav className="rm-workspace-nav" aria-label="Primary">
        {MOBILE_PRIMARY.map(id => {
          const item = TABS.find(entry => entry.id === id)
          return <button type="button" key={id} onClick={() => go(id)} aria-current={tab === id ? 'page' : undefined}>
            <item.icon size={20} aria-hidden="true" /><span>{item.mobileLabel || item.label}{id === 'approvals' && pendingCount > 0 && ' · ' + pendingCount}</span>
          </button>
        })}
      </nav>

      <InstallAppPrompt />
      <UserSettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  )
}


function OwnerMessages({ user }) {
  const { threadId } = useParams()
  return <MessagesWorkspace user={user} threadId={threadId} />
}

class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Owner screen error:', error, info)
  }

  render() {
    if (!this.state.error) return this.props.children
    return <AppStatusPage state="server" inline onPrimary={() => this.setState({ error: null })} onSecondary={() => window.location.assign('/owner')} />
  }
}
