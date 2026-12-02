import React from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import AppStatusPage from './AppStatusPage'
import LoadingScreen from './LoadingScreen'

export default function ProtectedRoute({ role, children }) {
  const { user, loading, sessionExpired } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const isOwner = user?.role === 'owner' || user?.role === 'admin'
  const authorized = isOwner || user?.role === 'tenant'

  if (loading) return <LoadingScreen />
  const target = '/login?returnTo=' + encodeURIComponent(location.pathname + location.search)
  if (!user && sessionExpired) return <AppStatusPage state="session" onPrimary={() => navigate(target, { replace: true })} onSecondary={() => navigate('/login', { replace: true })} />
  if (!user) return <Navigate to={target} replace />
  if (role === 'owner' && !isOwner || role === 'tenant' && user.role !== 'tenant') return <Navigate to="/" replace />
  if (!authorized) return <AppStatusPage state="session" onPrimary={async () => {
    const { logout } = await import('../../services/authService')
    await logout()
    navigate('/login', { replace: true })
  }} />
  return children
}
