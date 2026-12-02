import React from 'react'
import ThemeToggle from './ui/ThemeToggle'
import { logout } from '../../services/authService'

export default function WorkspaceAccount({ user, onSettings }) {
  const initials = user?.name?.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  return <details className="rm-workspace-avatar">
    <summary aria-label="Account options">{initials || '•'}</summary>
    <div className="rm-workspace-account">
      <button type="button" onClick={event => { event.currentTarget.closest('details').open = false; onSettings() }}>Settings</button>
      <ThemeToggle />
      <button type="button" onClick={logout}>Log out</button>
    </div>
  </details>
}
