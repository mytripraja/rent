import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import { ToastProvider } from './modules/shared/ui/Toast'
import LoginPage from './modules/shared/LoginPage'
import ProtectedRoute from './modules/shared/ProtectedRoute'
import LoadingScreen from './modules/shared/LoadingScreen'
import OwnerDashboard from './modules/owner/OwnerDashboard'
import TenantDashboard from './modules/tenant/TenantDashboard'
import PublicHome from './modules/public/PublicHome'
import LegalPage from './modules/public/LegalPage'
import NotFoundPage from './modules/public/NotFoundPage'
import PublicNotice from './modules/public/PublicNotice'
import PublicBill from './modules/public/PublicBill'
import LanguagePreferenceGate from './modules/shared/LanguagePreferenceGate'
import AppLockGate from './modules/shared/AppLockGate'
import { GlobalErrorBoundary, OfflineStatus } from './modules/shared/AppResilience'
import AccountProfile from './modules/shared/AccountProfile'
import OnboardingTour, { FirstLoginGuide } from './modules/shared/OnboardingTour'
import { NotificationProvider, NotificationInbox, NotificationPreferences } from './modules/shared/Notifications'
import AppUpdateBanner from './modules/shared/AppUpdateBanner'

function RootRedirect() {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!user) {
    const visited = typeof window !== 'undefined' && localStorage.getItem('rm_public_visited') === '1'
    return <Navigate to={visited ? '/login' : '/welcome'} replace />
  }
  return <Navigate to={user.role === 'owner' || user.role === 'admin' ? '/owner' : '/tenant'} replace />
}

export default function App() {
  return (
    <GlobalErrorBoundary>
      <AuthProvider>
      <LanguageProvider>
        <ToastProvider>
          <BrowserRouter>
            <NotificationProvider>
            <LanguagePreferenceGate />
            <FirstLoginGuide />
            <Routes>
              <Route path="/welcome" element={<PublicHome />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/profile" element={<ProtectedRoute><AppLockGate><AccountProfile /></AppLockGate></ProtectedRoute>} />
              <Route path="/profile/edit" element={<ProtectedRoute><AppLockGate><AccountProfile editing /></AppLockGate></ProtectedRoute>} />
              <Route path="/guide" element={<ProtectedRoute><AppLockGate><OnboardingTour /></AppLockGate></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><AppLockGate><NotificationInbox /></AppLockGate></ProtectedRoute>} />
              <Route path="/notifications/preferences" element={<ProtectedRoute><AppLockGate><NotificationPreferences /></AppLockGate></ProtectedRoute>} />
              <Route path="/privacy" element={<LegalPage type="privacy" />} />
              <Route path="/terms" element={<LegalPage type="terms" />} />
              <Route path="/acceptable-use" element={<LegalPage type="acceptable-use" />} />
              <Route path="/notice/:noticeId" element={<PublicNotice />} />
              <Route path="/bill/:billType/:billId" element={<PublicBill />} />
              <Route path="/data-policy" element={<LegalPage type="data-policy" />} />
              <Route
                path="/owner/*"
                element={
                  <ProtectedRoute role="owner">
                    <AppLockGate><OwnerDashboard /></AppLockGate>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/tenant/*"
                element={
                  <ProtectedRoute role="tenant">
                    <AppLockGate><TenantDashboard /></AppLockGate>
                  </ProtectedRoute>
                }
              />
              <Route path="/" element={<RootRedirect />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            </NotificationProvider>
          </BrowserRouter>
        </ToastProvider>
      </LanguageProvider>
      <OfflineStatus />
      <AppUpdateBanner />
      </AuthProvider>
    </GlobalErrorBoundary>
  )
}
