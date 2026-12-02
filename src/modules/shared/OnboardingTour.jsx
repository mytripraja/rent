import React, { useEffect, useState } from 'react'
import { Bell, Check, Home, LayoutDashboard, MessageCircle, Users, Wallet } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getProperties } from '../../services/configService'
import { getTenantHouseProfile } from '../../services/houseService'
import { readNotificationPreferences, saveNotificationPreferences } from '../../services/notificationPreferences'
import { requestNotificationPermission } from '../../services/pushService'
import { BrandMark, SurfaceHeader } from './AppStatusPage'
import { PreferenceSwitch } from './Notifications'

const keyFor = uid => 'rm_workspace_guide_' + uid
const getProgress = uid => {
  try { return localStorage.getItem(keyFor(uid)) } catch { return null }
}
const saveProgress = (uid, value) => {
  try { localStorage.setItem(keyFor(uid), String(value)) } catch {}
}

export function FirstLoginGuide() {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!['/owner', '/tenant'].includes(location.pathname) || !user?.uid || !['owner', 'admin', 'tenant'].includes(user.role) || user.appMode === 'dad-lite') return
    if (getProgress(user.uid) !== 'done') navigate('/guide', { replace: true, state: { automatic: true } })
  }, [location.pathname, user?.uid, user?.role, user?.appMode, navigate])

  return null
}

export default function OnboardingTour() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { state } = useLocation()
  const owner = user.role !== 'tenant'
  const base = owner ? '/owner' : '/tenant'
  const [step, setStep] = useState(() => state?.resume || state?.automatic ? Math.min(5, Number(getProgress(user.uid)) || 0) : 0)
  const [prefs, setPrefs] = useState(readNotificationPreferences)
  const [property, setProperty] = useState(null)

  useEffect(() => {
    let current = true
    const load = owner ? getProperties({ recoverLegacy: false }).then(items => items[0]?.name) : getTenantHouseProfile().then(house => house?.internalDoorNumber)
    load.then(value => { if (current) setProperty(value || null) }).catch(() => {})
    return () => { current = false }
  }, [owner])

  function advance() {
    saveProgress(user.uid, step + 1)
    setStep(Math.min(5, step + 1))
  }

  function finish() {
    saveProgress(user.uid, 'done')
    navigate(state?.automatic ? base : '/profile', { replace: true })
  }

  function openSetup(target, routeState) {
    saveProgress(user.uid, step + 1)
    navigate(target, { state: routeState })
  }

  async function savePreferences() {
    saveNotificationPreferences(prefs)
    if (prefs.browser) {
      try { await requestNotificationPermission() } catch {}
    }
    advance()
  }

  const titles = ['Make room for simpler renting.', owner ? 'Start with a place.' : 'Find your home.', owner ? 'Invite your first tenant.' : 'Get to know your workspace.', 'Stay in the know.', 'A little setup. A lot less admin.', 'Your day, at a glance.']
  const labels = ['Welcome', owner ? 'Your first property' : 'Your home', owner ? 'Bring people in' : 'Your account', 'Make it yours', 'All set', 'A quick look around']
  const tours = [
    [LayoutDashboard, 'Your dashboard', owner ? 'See occupancy, outstanding rent and what needs attention.' : 'Find your rent status and property updates.'],
    [Wallet, 'Payments & approvals', owner ? 'Review submissions before they count as received.' : 'Submit payment information and track your receipts.'],
    [MessageCircle, 'Messages', 'Keep property conversations together.'],
  ]

  return <div className="rm-app-surface rm-guide">
    <SurfaceHeader title="Set up your workspace" onBack={step ? () => setStep(value => value - 1) : finish} action={<strong className="rm-surface-label">{step + 1}/6</strong>} />
    <div className="rm-guide-progress" aria-label={'Step ' + (step + 1) + ' of 6'}>{titles.map((title, index) => <span key={title} data-current={index <= step} />)}</div>
    <div className="rm-surface-stack">
      <span className="rm-surface-label">{step === 0 && user.name ? 'Hello, ' + user.name.split(' ')[0] : labels[step]}</span>
      <h1>{titles[step]}</h1>
      {step === 0 && <><p>A quick introduction to the tools available to your account.</p><BrandMark variant="guide" />
        <div className="rm-surface-row"><Home size={22} /><span><strong>{owner ? 'I manage properties' : 'I’m a tenant'}</strong><small>{owner ? 'Track rent, manage units and stay connected.' : 'See your home, payments and property updates.'}</small></span><Check size={20} /></div>
      </>}
      {step === 1 && <><p>{owner ? 'Add or update your property and units using the property setup tools.' : 'Your property owner links your account to your home.'}</p><div className="rm-surface-info"><strong>{property || (owner ? 'Property setup' : 'Your assigned unit')}</strong><p>{owner ? 'A space for every unit' : 'Check your home details on your dashboard.'}</p></div>{owner && <button type="button" className="rm-surface-secondary" onClick={() => openSetup('/owner/more?tool=setup')}>Open property setup</button>}</>}
      {step === 2 && <><p>{owner ? 'Choose a vacant house to add a tenant and set up their account.' : 'Review your profile so your owner has the correct contact details.'}</p><div className="rm-surface-row"><Users size={22} /><span><strong>{owner ? 'Tenant accounts' : 'Your profile'}</strong><small>{owner ? 'An account connects their rent, bills and conversations.' : 'You can update your name, phone and photo.'}</small></span></div><button type="button" className="rm-surface-secondary" onClick={() => openSetup(owner ? '/owner/houses' : '/profile/edit', owner ? { assign: true } : undefined)}>{owner ? 'Choose a vacant house' : 'Edit profile'}</button></>}
      {step === 3 && <><p>Choose useful updates. You can change these from your profile.</p>
        {[['rent', 'Payment updates'], ['messages', 'Messages & mentions'], ['maintenance', 'Maintenance updates'], ['browser', 'Browser notifications']].map(([key, title]) => <PreferenceSwitch key={key} title={title} checked={prefs[key]} onChange={value => setPrefs(previous => ({ ...previous, [key]: value }))} />)}
      </>}
      {step === 4 && <><p>You can use your dashboard to keep track of what matters.</p><div className="rm-surface-row"><Check size={20} /><span><strong>{property || 'Your workspace'}</strong><small>{owner ? 'Property and unit details' : 'Your assigned home'}</small></span></div><div className="rm-surface-row"><Bell size={20} /><span><strong>Your preferences</strong><small>Review them in Profile when you need to.</small></span></div></>}
      {step === 5 && <><p>Three places to get comfortable.</p>{tours.map(([Icon, title, description], index) => <div className="rm-surface-row" key={title}><Icon size={20} /><span><strong>0{index + 1} · {title}</strong><small>{description}</small></span></div>)}</>}
      <div className="rm-surface-actions">
        <button type="button" className="rm-surface-primary" onClick={step === 5 ? finish : step === 3 ? savePreferences : advance}>{step === 0 ? (owner ? 'Continue as property owner' : 'Continue as tenant') : step === 3 ? 'Save preferences & continue' : step === 5 ? 'Go to dashboard' : 'Continue'}</button>
        {step < 5 && <button type="button" className="rm-surface-secondary" onClick={step === 3 ? advance : finish}>{step === 3 ? 'Not now' : 'Skip guide'}</button>}
      </div>
      <small>Find this again in Profile → Help &amp; app guide.</small>
      {!state?.automatic && step === 0 && Number(getProgress(user.uid)) > 0 && <Link to="/guide" state={{ resume: true }} onClick={() => setStep(Math.min(5, Number(getProgress(user.uid))))}>Resume setup</Link>}
    </div>
  </div>
}
