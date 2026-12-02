import React from 'react'
import './app-surfaces.css'

export function BrandMark({ variant = 'mark', className = '' }) {
  const base = '/brand-refresh/' + variant
  return <span className={'rm-brand-art ' + className} aria-hidden="true">
    <img src={base + '.svg'} alt="" />
    <img className="rm-brand-glyph" src={base + '-symbol.svg'} alt="" />
  </span>
}

export function SurfaceHeader({ title, onBack, action }) {
  return <header className="rm-surface-header">
    {onBack && <button type="button" className="rm-surface-icon" onClick={onBack} aria-label="Go back"><img src="/brand-refresh/back.svg" alt="" /></button>}
    <strong>{title}</strong>
    {action && <span className="rm-surface-header-action">{action}</span>}
  </header>
}

const states = {
  missing: { label: '404', title: 'This page has moved', body: 'The link may be out of date, or this page no longer exists. Your properties are still right here.', hint: 'Page not found · 404', primary: 'Go to dashboard', secondary: 'Go back' },
  server: { label: '500', title: 'A small setback. We’re on it.', body: 'We couldn’t load this page. Please try again in a moment.', hint: 'Service unavailable · 500', primary: 'Try again', secondary: 'Go to dashboard' },
  offline: { label: 'Offline', title: 'Let’s reconnect', body: 'Check your Wi-Fi or mobile data. You can keep viewing information already loaded on this device.', primary: 'Try reconnecting', secondary: 'View saved information' },
  session: { label: 'Security', title: 'Welcome back', body: 'Your session has expired. Sign in again to keep your property information secure.', primary: 'Sign in again', secondary: 'Use a different account' },
}

export default function AppStatusPage({ state, onPrimary, onSecondary, onBack, inline = false }) {
  const details = states[state]
  return <div className={'rm-app-surface rm-status-page' + (inline ? ' rm-status-inline' : '')}>
    {!inline && <SurfaceHeader title="Rental Manager" onBack={onBack} />}
    <div className="rm-status-copy">
      <span className="rm-status-art"><img src={'/brand-refresh/' + state + '.svg'} alt="" /></span>
      <p className="rm-surface-label">{details.label}</p>
      <h1>{details.title}</h1>
      <p>{details.body}</p>
    </div>
    <div className="rm-surface-actions">
      <button type="button" className="rm-surface-primary" onClick={onPrimary}>{details.primary}</button>
      {onSecondary && <button type="button" className="rm-surface-secondary" onClick={onSecondary}>{details.secondary}</button>}
      {details.hint && <small>{details.hint}</small>}
    </div>
  </div>
}
