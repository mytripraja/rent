import React from 'react'
import { BrandMark, SurfaceHeader } from './AppStatusPage'

export function AppSplash() {
  return <div className="rm-app-surface rm-splash" role="status" aria-label="Loading Rental Manager">
    <div><BrandMark variant="splash" /><p>Rental<br />Manager</p><small>Every home, in good hands.</small></div>
    <span className="rm-surface-label">Property · Payments · People</span>
  </div>
}

export default function LoadingScreen({ label = 'Loading your workspace…', workspace = 'Rental Manager' }) {
  return <div className="rm-app-surface rm-loading-state" role="status" aria-live="polite" aria-busy="true">
    <SurfaceHeader title={workspace} />
    <div>
      <h1>Getting things ready</h1>
      <p>Bringing your properties and latest activity together.</p>
      <span className="rm-loading-track" aria-hidden="true"><span /></span>
      <p className="rm-surface-label">{label}</p>
      <div className="rm-loading-cards" aria-hidden="true">
        {[0, 1, 2].map(card => <div key={card}><i /><i /><i /></div>)}
      </div>
    </div>
  </div>
}
