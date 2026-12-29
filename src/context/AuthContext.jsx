import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { watchAuthState, handleGoogleRedirectResult } from '../services/authService'
import { db, auth } from '../services/firebase'
import { invalidateCache } from '../services/performanceCache'
import { resetConfigCache } from '../services/configService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)
  const [profileRefresh, setProfileRefresh] = useState(0)
  const [sessionExpired, setSessionExpired] = useState(false)
  const hadSession = useRef(false)
  const accessScope = useRef(null)

  useEffect(() => {
    const clearSession = () => { hadSession.current = false; setSessionExpired(false) }
    window.addEventListener('rm:sign-out', clearSession)
    return () => window.removeEventListener('rm:sign-out', clearSession)
  }, [])

  useEffect(() => {
    handleGoogleRedirectResult().catch(() => {})
    let stopProfile = null
    const unsub = watchAuthState((nextUser) => {
      if (stopProfile) { stopProfile(); stopProfile = null }
      if (!nextUser) {
        accessScope.current = null
        invalidateCache()
        resetConfigCache()
        setSessionExpired(hadSession.current)
        setUser(null)
        return
      }
      if (accessScope.current?.uid !== nextUser.uid) {
        accessScope.current = { uid: nextUser.uid, signature: null }
        invalidateCache()
        resetConfigCache()
        setUser(undefined)
      }
      hadSession.current = true
      setSessionExpired(false)
      // Keep role, appMode and tenant permissions live. This means an admin can
      // change a user's access or Simple/Full mode without requiring that user
      // to sign out and back in.
      stopProfile = onSnapshot(doc(db, 'users', nextUser.uid), (snap) => {
        if (auth.currentUser?.uid !== nextUser.uid) return
        const profile = snap.exists() ? snap.data() : {}
        const signature = JSON.stringify([profile.role, profile.houseId, profile.propertyAccess, profile.appMode, profile.tenantPermissions])
        if (accessScope.current?.signature !== signature) {
          accessScope.current = { uid: nextUser.uid, signature }
          invalidateCache()
          resetConfigCache()
        }
        setUser({ ...profile, ...nextUser, email: nextUser.email || profile.email || null })
      }, () => {
        if (auth.currentUser?.uid === nextUser.uid) {
          invalidateCache()
          resetConfigCache()
          setUser(nextUser)
        }
      })
    })
    return () => { if (stopProfile) stopProfile(); unsub?.() }
  }, [profileRefresh])

  async function refreshUser() { setProfileRefresh(v => v + 1) }

  return <AuthContext.Provider value={{ user, loading: user === undefined, sessionExpired, refreshUser }}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }

