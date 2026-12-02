import { useLocation, useNavigate } from 'react-router-dom'
import React, { useEffect, useState, Suspense } from 'react'
import { Building2, CalendarDays, CircleUserRound, FileText, Home, Map, Megaphone, Menu, MessagesSquare, ReceiptText, Settings, Wallet, Wrench } from 'lucide-react'
import { getProperties } from '../../services/configService'
import { getTenantHouseProfile } from '../../services/houseService'
import NotFoundPage from '../public/NotFoundPage'
import WorkspaceAccount from '../shared/WorkspaceAccount'
import TenantHomePanels from './TenantHomePanels'
import '../shared/workspace.css'

const MessagesWorkspace = React.lazy(() => import('../shared/MessagesWorkspace'))
const RentSubmission = React.lazy(() => import('./RentSubmission'))
const RentHistory = React.lazy(() => import('./RentHistory'))
const EBBillShare = React.lazy(() => import('./EBBillShare'))
const WaterBillShare = React.lazy(() => import('./WaterBillShare'))
const NoticeFeed = React.lazy(() => import('./NoticeFeed'))
const RaiseComplaint = React.lazy(() => import('./RaiseComplaint'))
const RentAgreementView = React.lazy(() => import('./RentAgreementView'))
const Directory = React.lazy(() => import('./Directory'))
const ServiceContacts = React.lazy(() => import('./ServiceContacts'))
const RentRevisionBanner = React.lazy(() => import('./RentRevisionBanner'))
const DocumentUpload = React.lazy(() => import('./DocumentUpload'))
const TenantRentHero = React.lazy(() => import('./TenantRentHero'))
const CommunityBoard = React.lazy(() => import('../shared/CommunityBoard'))
const MaintenanceRequest = React.lazy(() => import('./MaintenanceRequest'))
const VisitorLog = React.lazy(() => import('./VisitorLog'))
const BookCommonArea = React.lazy(() => import('./BookCommonArea'))
const FamilyAccounts = React.lazy(() => import('./FamilyAccounts'))
const IndiaCalendar = React.lazy(() => import('../shared/IndiaCalendar'))
const WifiShareBoard = React.lazy(() => import('../shared/WifiShareBoard'))
const WasteSchedule = React.lazy(() => import('../shared/WasteSchedule'))
const BlueprintManager = React.lazy(() => import('../owner/BlueprintManager'))
import LoadingScreen from '../shared/LoadingScreen'
import PullToRefresh from '../shared/ui/PullToRefresh'
import InstallAppPrompt from '../shared/ui/InstallAppPrompt'
import UserSettingsModal from '../shared/UserSettingsModal'
import NotificationBell from '../shared/ui/NotificationBell'
import { useAuth } from '../../context/AuthContext'
import { tenantCan } from '../../services/tenantAccountService'

export default function TenantDashboard() {
  const { user } = useAuth()
  const [refreshKey, setRefreshKey] = useState(0)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [context, setContext] = useState({})
  const location = useLocation()
  const navigate = useNavigate()
  const messageRoute = /^\/tenant\/messages(?:\/([^/]+))?\/?$/.exec(location.pathname)
  const currentSection = messageRoute ? 'messages' : null
  const [section, setSection] = useState(location.state?.section || 'home')
  useEffect(() => { if (location.state?.section) setSection(location.state.section) }, [location.key])
  const [tool, setTool] = useState('calendar')

  useEffect(() => {
    let current = true
    Promise.allSettled([getTenantHouseProfile(), getProperties({ recoverLegacy: false })]).then(([profile, properties]) => {
      if (current) setContext({
        house: profile.value?.internalDoorNumber,
        propertyId: profile.value?.propertyId,
        property: properties.value?.find(property => property.id === profile.value?.propertyId)?.name || properties.value?.[0]?.name,
      })
    })
    return () => { current = false }
  }, [user?.uid, user?.houseId])

  const can = permission => tenantCan(user, permission)
  const canPay = can('rentSubmit') || can('rentDetails') || can('rentStatus')
  const destinations = [
    ['home', 'Home', Home, true, true], ['rent', 'Payments', Wallet, canPay, true],
    ['bills', 'Bills', ReceiptText, can('bills'), true], ['notices', 'Notices', Megaphone, can('notices'), true],
    ['maintenance', 'Maintenance', Wrench, can('maintenance'), false], ['agreement', 'Agreement', FileText, can('rentDetails'), false],
    ['messages', 'Messages', MessagesSquare, can('community'), true], ['settings', 'Settings', Settings, true, false], ['more', 'More', Menu, true, true],
  ]

  function go(next, nextTool) {
    if (next === 'settings') return setSettingsOpen(true)
    if (next === 'messages') return navigate('/tenant/messages')
    if (messageRoute) navigate('/tenant', { state: { section: next } })
    setSection(next)
    if (nextTool) setTool(nextTool)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  // Preload the screens a resident is most likely to open next, once the app
  // is idle, so tab switches do not wait on a network round-trip.
  useEffect(() => {
    const warm = () => {
      import('./TenantRentHero')
      import('./RentSubmission')
      import('./RentHistory')
      import('./NoticeFeed')
      import('./EBBillShare')
    }
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(warm, { timeout: 3000 })
      return () => window.cancelIdleCallback?.(id)
    }
    const timer = setTimeout(warm, 1500)
    return () => clearTimeout(timer)
  }, [])

  async function handleRefresh() { setRefreshKey(k => k + 1); await new Promise(r => setTimeout(r, 500)) }

  if (!messageRoute && !['/tenant', '/tenant/'].includes(location.pathname)) return <NotFoundPage />
  const activeSection = currentSection || section

  return <div className="rm-workspace min-h-screen">
    <a href="#main-content" className="skip-link">Skip to main content</a>
    <header className="rm-workspace-toolbar">
      <div className="rm-workspace-context">
        <Building2 className="rm-workspace-mobile" size={20} aria-hidden="true" />
        <div className="min-w-0"><strong className="text-sm block truncate">{context.property || 'Rental Manager'}</strong><small className="rm-workspace-mobile truncate">{context.house ? context.house + ' · ' : ''}Tenant workspace</small></div>
      </div>
      <div className="rm-workspace-toolbar-actions">
        <NotificationBell userId={user?.uid} />
        <WorkspaceAccount user={user} onSettings={() => setSettingsOpen(true)} />
      </div>
    </header>

    <aside className="rm-workspace-sidebar">
      <div className="rm-workspace-brand"><img src="/icon-192.png" width="26" height="26" alt="" />Rental Manager</div>
      <div className="rm-workspace-identity"><small>TENANT WORKSPACE</small><strong>{context.property || 'Rental Manager'}</strong><small>{context.house ? context.house + ' · ' : ''}{user?.name}</small></div>
      <nav className="rm-workspace-destinations" aria-label="Tenant workspace"><div>
        {destinations.filter(([, , , allowed]) => allowed).map(([id, label, Icon]) => <button key={id} type="button" aria-current={activeSection === id ? 'page' : undefined} onClick={() => go(id, id === 'more' ? 'calendar' : undefined)}><Icon size={17} aria-hidden="true" />{label}</button>)}
      </div></nav>
      <button type="button" className="rm-workspace-profile" onClick={() => setSettingsOpen(true)}><CircleUserRound size={20} aria-hidden="true" /><span><strong>{user?.name}</strong><small>Tenant{context.house && ' · ' + context.house}</small></span></button>
    </aside>

    <PullToRefresh onRefresh={handleRefresh}>
      <main id="main-content" tabIndex={-1} className="rm-workspace-main space-y-4">
        <Suspense fallback={<LoadingScreen />}>
          {messageRoute && (can('community') ? <MessagesWorkspace user={user} threadId={messageRoute[1]} tenantPropertyId={context.propertyId} /> : <NotFoundPage inline />)}
          {activeSection === 'home' && <>
            <header><h1 className="rm-workspace-heading">Welcome home{user?.name && ', ' + user.name.split(' ')[0]}</h1><p className="rm-workspace-subtitle hidden lg:block">{[context.house, context.property, 'Your home workspace'].filter(Boolean).join(' · ')}</p></header>
            <TenantHomePanels user={user} key={refreshKey} go={go} rentHistory={can('rentDetails') && <section className="rm-workspace-card hidden lg:flex items-center justify-between gap-2"><h2 className="font-semibold">Rent history</h2><button className="ov-link" onClick={() => go('rent', 'history')}>All payments →</button></section>}>
              {can('rentStatus') && <TenantRentHero canSubmit={can('rentSubmit')} showDetails={can('rentDetails')} onPayNow={() => go('rent', 'submit')} onHistory={() => go('rent', 'history')} />}
              {can('rentDetails') && <RentRevisionBanner />}
            </TenantHomePanels>
          </>}
          {activeSection === 'rent' && canPay && <section className="space-y-4">
            <h1 className="rm-workspace-heading">Payments</h1>
            <div className="flex gap-2">
              {can('rentSubmit') && <ToolTab active={tool!=='history'} onClick={() => setTool('submit')} icon={Wallet} label="Submit a payment" />}
              {can('rentDetails') && <ToolTab active={tool==='history' || !can('rentSubmit')} onClick={() => setTool('history')} icon={ReceiptText} label="Rent history" />}
            </div>
            {can('rentSubmit') && (tool !== 'history' || !can('rentDetails')) && <RentSubmission onSubmitted={() => setRefreshKey(value => value + 1)} />}
            {can('rentDetails') && (tool === 'history' || !can('rentSubmit')) && <RentHistory key={refreshKey} />}
          </section>}
          {activeSection === 'bills' && can('bills') && <section className="space-y-4">
            <h1 className="rm-workspace-heading">Bills</h1><div className="flex gap-2">
              <ToolTab active={tool!=='eb'} onClick={() => setTool('water')} icon={ReceiptText} label="Water" />
              <ToolTab active={tool==='eb'} onClick={() => setTool('eb')} icon={ReceiptText} label="Electricity / EB" />
            </div>
            {tool === 'eb' ? <EBBillShare key={refreshKey} /> : <WaterBillShare key={refreshKey} />}
          </section>}
          {activeSection === 'notices' && can('notices') && <section className="space-y-4"><h1 className="rm-workspace-heading">Notices</h1><NoticeFeed key={refreshKey} /></section>}
          {activeSection === 'maintenance' && can('maintenance') && <section className="space-y-4"><h1 className="rm-workspace-heading">Maintenance</h1><div className="rm-workspace-card"><MaintenanceRequest key={refreshKey} /></div></section>}
          {activeSection === 'agreement' && can('rentDetails') && <section className="space-y-4"><h1 className="rm-workspace-heading">Agreement</h1><RentAgreementView /></section>}
          {activeSection === 'more' && <section className="space-y-4">
            <h1 className="rm-workspace-heading">More services</h1>
            <div className="flex flex-wrap gap-2">
              {can('maintenance') && <button className="rm-filter" onClick={() => go('maintenance')}>Maintenance</button>}
              {can('rentDetails') && <button className="rm-filter" onClick={() => go('agreement')}>Rental agreement</button>}
              <button className="rm-filter" onClick={() => go('settings')}>Settings</button>
              {can('calendar') && <ToolTab active={tool==='calendar'} onClick={()=>setTool('calendar')} icon={CalendarDays} label="Calendar" />}
              {can('community') && <ToolTab active={tool==='community'} onClick={()=>setTool('community')} icon={MessagesSquare} label="Community" />}
              {can('blueprint') && <ToolTab active={tool==='blueprint'} onClick={()=>setTool('blueprint')} icon={Map} label="Blueprint" />}
            </div>
            {tool==='calendar' && can('calendar') && <div className="grid gap-4 lg:grid-cols-2"><div className="rm-workspace-card"><IndiaCalendar compact /></div><div className="rm-workspace-card"><WasteSchedule /></div></div>}
            {tool==='community' && can('community') && <><CommunityBoard user={user} /><WifiShareBoard /></>}
            {tool==='blueprint' && can('blueprint') && <BlueprintManager />}
            <div className="grid gap-4 md:grid-cols-2">
              {can('complaints') && <RaiseComplaint />}{can('directory') && <Directory />}{can('serviceContacts') && <ServiceContacts />}
              {can('documents') && <DocumentUpload />}{can('visitors') && <div className="rm-workspace-card"><VisitorLog /></div>}
              {can('commonArea') && <div className="rm-workspace-card"><BookCommonArea /></div>}
              {isPrimary(user) && can('family') && <FamilyAccounts />}{isSubAccount(user) && <FamilyAccessNotice />}
            </div>
          </section>}
        </Suspense>
      </main>
    </PullToRefresh>
    <nav className="rm-workspace-nav" aria-label="Tenant quick navigation">
      {destinations.filter(([, , , allowed, mobile]) => allowed && mobile).map(([id, label, Icon]) => <button key={id} type="button" aria-current={activeSection === id ? 'page' : undefined} onClick={() => go(id, id === 'more' ? 'calendar' : undefined)}><Icon size={20} aria-hidden="true" />{label}</button>)}
    </nav>
    <InstallAppPrompt />
    <UserSettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
  </div>
}

function ToolTab({ active, icon: Icon, label, onClick }) { return <button onClick={onClick} className={`shrink-0 inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold border ${active?'bg-brand text-white border-brand':'bg-paper-raised text-ink-soft border-[var(--rm-border)]'}`}><Icon size={14}/>{label}</button> }
function isSubAccount(user) { return user?.role === 'tenant' && user?.accountType === 'sub' }
function isPrimary(user) { return user?.role === 'tenant' && user?.accountType !== 'sub' }
function FamilyAccessNotice() { return <div className="rounded-2xl border border-brand/10 bg-brand/5 p-4 text-sm text-ink-soft">Some household tools are hidden by the main tenant. Ask the main account holder to enable access in Family accounts.</div> }
