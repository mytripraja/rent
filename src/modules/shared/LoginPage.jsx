import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react'
import { login, loginWithGoogle, loginWithCustomerId, resetPassword, getLoginGuard, recordFailedLogin, isWrongPasswordError } from '../../services/authService'
import { useLanguage } from '../../context/LanguageContext'
import { useAuth } from '../../context/AuthContext'
import TextField from './ui/TextField'
import Button from './ui/Button'
import { requestNotificationPermission } from '../../services/pushService'
import { getAppCheckHeader, auth } from '../../services/firebase'
import { getMultiFactorResolver, TotpMultiFactorGenerator } from 'firebase/auth'

const METHODS = [{ id: 'email', label: 'Email' }, { id: 'customerId', label: 'Customer ID' }, { id: 'google', label: 'Google' }]
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CUSTOMER_ID_RE = /^RM\d+$/i

export default function LoginPage() {
  const { t } = useLanguage(); const { user, loading: authLoading } = useAuth(); const navigate = useNavigate(); const location = useLocation()
  const [method, setMethod] = useState('email'); const [email, setEmail] = useState(''); const [customerId, setCustomerId] = useState(''); const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({}); const [error, setError] = useState(''); const [loading, setLoading] = useState(false); const [attemptsLeft, setAttemptsLeft] = useState(null); const [lockedUntil, setLockedUntil] = useState(0); const [legal, setLegal] = useState(false)
  const [mfaResolver, setMfaResolver] = useState(null); const [mfaCode, setMfaCode] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false); const [resetEmail, setResetEmail] = useState(''); const [resetMessage, setResetMessage] = useState(''); const [resetError, setResetError] = useState(''); const [resetLoading, setResetLoading] = useState(false)

  useEffect(() => {
    if (authLoading || !user) return
    const requested = new URLSearchParams(location.search).get('returnTo')
    const home = user.role === 'owner' || user.role === 'admin' ? '/owner' : '/tenant'
    const path = requested?.split(/[?#]/)[0]
    const shared = path && /^\/(?:profile|notifications|guide)(?:\/|$)/.test(path)
    const safe = requested && !requested.includes('\\') && (shared || path === home || path?.startsWith(home + '/'))
    navigate(safe ? requested : home, { replace: true })
  }, [authLoading, user, navigate, location.search])
  useEffect(() => { if (sessionStorage.getItem('rm_legal_ack') === '1') setLegal(true) }, [])

  const emailError = touched.email && email && !EMAIL_RE.test(email) ? 'Enter a valid email address.' : ''
  const customerIdError = touched.customerId && customerId && !CUSTOMER_ID_RE.test(customerId.trim()) ? 'Customer ID looks like RM1001.' : ''
  const passwordError = touched.password && password && password.length < 6 ? 'Password should be at least 6 characters.' : ''
  function markTouched(field) { setTouched(t => ({ ...t, [field]: true })) }
  function acknowledge() { sessionStorage.setItem('rm_legal_ack', '1'); setLegal(true) }
  async function handleResetPassword(e) { e.preventDefault(); setResetMessage(''); setResetError(''); setResetLoading(true); try { await resetPassword(resetEmail); setResetMessage('Password reset email sent. Check your inbox.') } catch (err) { setResetError(err.message || 'Failed to send reset email.') } finally { setResetLoading(false) } }
  function formatLockTime(until) {
    const minutes = Math.max(1, Math.ceil((Number(until || 0) - Date.now()) / 60000))
    return `${minutes} minute${minutes === 1 ? '' : 's'}`
  }

  async function checkLoginGuard(identifier) {
    const guard = await getLoginGuard(identifier)
    setAttemptsLeft(Number.isFinite(guard?.remaining) ? guard.remaining : 3)
    setLockedUntil(Number(guard?.lockedUntil || 0))
    if (guard?.locked && guard.lockedUntil > Date.now()) {
      throw new Error(`This sign-in is temporarily locked. Try again in ${formatLockTime(guard.lockedUntil)}.`)
    }
  }

  async function handlePasswordFailure(identifier, err, label) {
    if (!isWrongPasswordError(err)) return false
    const guard = await recordFailedLogin(identifier)
    setAttemptsLeft(Number.isFinite(guard?.remaining) ? guard.remaining : 0)
    setLockedUntil(Number(guard?.lockedUntil || 0))
    if (guard?.locked) {
      setError(`Password is wrong. Your account is temporarily locked for 15 minutes. Use Forgot password if you need to reset it.`)
    } else {
      setError(`Password is wrong. ${guard?.remaining ?? 0} attempt${guard?.remaining === 1 ? '' : 's'} left.`)
    }
    return true
  }

  async function finishMfa() {
    if (!mfaResolver || mfaCode.length !== 6) return
    setLoading(true); setError('')
    try {
      const hint = mfaResolver.hints.find(h => h.factorId === TotpMultiFactorGenerator.FACTOR_ID) || mfaResolver.hints[0]
      if (!hint || hint.factorId !== TotpMultiFactorGenerator.FACTOR_ID) throw new Error('This account uses a second factor that this browser flow does not support yet.')
      const assertion = TotpMultiFactorGenerator.assertionForSignIn(hint.uid, mfaCode)
      await mfaResolver.resolveSignIn(assertion)
      setMfaResolver(null); setMfaCode(''); requestNotificationPermission()
    } catch (e) { setError(e.message || 'The authenticator code is incorrect or expired.') } finally { setLoading(false) }
  }

  async function handleEmailSubmit(e) {
    e.preventDefault(); if (!legal) return; setError(''); setLoading(true)
    try {
      sessionStorage.setItem('rm_legal_ack','1')
      await checkLoginGuard(email)
      await login(email,password)
      setAttemptsLeft(3); setLockedUntil(0)
      requestNotificationPermission()
    } catch (err) {
      if (err?.code === 'auth/multi-factor-auth-required') { setMfaResolver(getMultiFactorResolver(auth, err)); setMfaCode(''); setError('Enter the 6-digit code from your authenticator app.') }
      else { const handled = await handlePasswordFailure(email, err, 'email'); if (!handled) setError(err.message || 'Login failed. Check your email and password.') }
    } finally { setLoading(false) }
  }

  async function handleCustomerIdSubmit(e) {
    e.preventDefault(); if (!legal) return; setError(''); setLoading(true)
    let resolvedEmail = ''
    try {
      sessionStorage.setItem('rm_legal_ack','1')
      const lookup = await fetch('/api/resolve-customer-id', { method:'POST', headers:{'Content-Type':'application/json', ...(await getAppCheckHeader())}, body:JSON.stringify({customerId:customerId.trim().toUpperCase()}) })
      const data = await lookup.json().catch(()=>({}))
      if (!lookup.ok || !data.email) throw new Error(data.error || 'No account found for that Customer ID.')
      resolvedEmail = data.email
      await checkLoginGuard(resolvedEmail)
      await loginWithCustomerId(customerId,password)
      setAttemptsLeft(3); setLockedUntil(0)
      requestNotificationPermission()
    } catch (err) {
      if (err?.code === 'auth/multi-factor-auth-required') { setMfaResolver(getMultiFactorResolver(auth, err)); setMfaCode(''); setError('Enter the 6-digit code from your authenticator app.') }
      else { const identifier = resolvedEmail || customerId.trim().toUpperCase(); const handled = await handlePasswordFailure(identifier, err, 'customerId'); if (!handled) setError(err.message || 'Login failed. Check your Customer ID and password.') }
    } finally { setLoading(false) }
  }
  async function handleGoogleClick() { if (!legal) return; setError(''); setLoading(true); sessionStorage.setItem('rm_legal_ack','1'); try { await loginWithGoogle(); requestNotificationPermission() } catch (err) { if (err?.code === 'auth/multi-factor-auth-required') { setMfaResolver(getMultiFactorResolver(auth, err)); setMfaCode(''); setError('Enter the 6-digit code from your authenticator app.') } else setError(err.message || 'Google sign-in failed.') } finally { setLoading(false) } }

  return <div className="rm-login-shell min-h-[100dvh] bg-paper text-ink"><div className="mx-auto grid min-h-[100dvh] max-w-7xl lg:grid-cols-[.9fr_1.1fr]">
    <section className="hidden lg:flex relative overflow-hidden bg-cover p-10 text-white"><div className="rm-login-grid"/><div className="relative z-10 flex flex-col justify-between"><Link to="/" className="flex items-center gap-3"><img className="rounded-xl shrink-0" src="/icon-192.png" width="40" height="40" alt="" /><span><span className="block font-display text-lg font-extrabold">Rental Manager</span><span className="text-xs text-white/50">Private property workspace</span></span></Link><div className="max-w-lg"><div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1.5 text-xs font-bold text-emerald-300"><Sparkles size={14}/> Secure access for authorised users</div><h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-[-.04em]">Everything about your property, in one calm place.</h1><p className="mt-5 max-w-md leading-7 text-white/55">Rent, utility bills, houses, residents, documents and daily operations — organised around the ledger.</p><div className="mt-8 grid grid-cols-2 gap-3"><div className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">Access</p><p className="mt-1 font-bold">Owner + Tenant</p></div><div className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">Languages</p><p className="mt-1 font-bold">English + Tamil</p></div></div></div><p className="text-xs text-white/35">Use only the account provided or authorised by your property administrator.</p></div></section>
    <section className="flex items-center justify-center px-5 py-8 sm:px-8"><div className="w-full max-w-md"><div className="mb-6 flex items-center justify-between"><Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-ink"><ArrowLeft size={16}/> Home</Link><Link to="/privacy" className="text-xs font-semibold text-ink-soft hover:text-ink">Privacy</Link></div><div className="rm-login-card"><div className="mb-7"><div className="mb-4 flex items-center gap-3"><img className="rounded-xl shrink-0" src="/icon-192.png" width="40" height="40" alt="" /><div><p className="font-display text-xl font-extrabold">Welcome back</p><p className="text-xs text-ink-soft">Sign in to {t('appName')}</p></div></div><p className="text-sm leading-6 text-ink-soft">Use the login method your property administrator gave you.</p></div>
      <div className="mb-5 flex gap-1.5 rounded-2xl bg-paper p-1" role="tablist" aria-label="Sign-in method">{METHODS.map(m=><button key={m.id} type="button" role="tab" aria-selected={method===m.id} onClick={()=>{setMethod(m.id);setError('');setTouched({})}} className={`flex-1 rounded-xl px-2 py-2.5 text-xs font-bold transition ${method===m.id?'bg-paper-raised text-ink shadow-sm':'text-ink-soft hover:text-ink'}`}>{m.label}</button>)}</div>
      {mfaResolver && <div className="rounded-2xl border border-brand/20 bg-brand/5 p-4 space-y-3" role="dialog" aria-labelledby="mfa-title"><div><p id="mfa-title" className="font-bold text-ink">Authenticator verification</p><p className="text-xs text-ink-soft mt-1">Open your authenticator app and enter the current 6-digit code.</p></div><input autoFocus inputMode="numeric" maxLength={6} value={mfaCode} onChange={e=>setMfaCode(e.target.value.replace(/\D/g,''))} className="w-full text-center tracking-[.4em] text-lg" placeholder="000000" aria-label="Authenticator code"/><button type="button" onClick={finishMfa} disabled={loading || mfaCode.length !== 6} className="flex w-full items-center justify-center rounded-xl bg-brand text-white py-3 text-sm font-bold">{loading?'Verifying…':'Verify code'}</button><button type="button" onClick={()=>{setMfaResolver(null);setMfaCode('');setError('')}} className="w-full text-xs font-semibold text-ink-soft">Cancel</button></div>}
      {!mfaResolver && method==='email' && !showForgotPassword && <form onSubmit={handleEmailSubmit} className="space-y-4" noValidate><TextField label="Email" type="email" required inputMode="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} onBlur={()=>markTouched('email')} error={emailError}/><TextField label="Password" type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} onBlur={()=>markTouched('password')} error={passwordError}/>{error&&<div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700" role="alert" aria-live="assertive"><strong>{error}</strong>{attemptsLeft !== null && !lockedUntil && <span className="block text-xs mt-1">Remaining password attempts: {attemptsLeft}.</span>}</div>}<LegalCheck checked={legal} onChange={setLegal}/><Button type="submit" fullWidth loading={loading} loadingText="Signing in…" disabled={!legal}>Sign in</Button><button type="button" onClick={()=>{setShowForgotPassword(true);setResetEmail(email);setResetMessage('');setResetError('')}} className="w-full text-sm font-semibold text-brand hover:underline">Forgot password?</button></form>}
      {!mfaResolver && method==='email' && showForgotPassword && <form onSubmit={handleResetPassword} className="space-y-4" noValidate><p className="text-sm text-ink-soft">Enter your email to receive a password reset link.</p><TextField label="Email" type="email" required inputMode="email" value={resetEmail} onChange={e=>setResetEmail(e.target.value)}/>{resetMessage&&<p className="text-sm text-stamp-green">{resetMessage}</p>}{resetError&&<p className="text-sm text-red-600">{resetError}</p>}<Button type="submit" fullWidth loading={resetLoading} loadingText="Sending…">Send reset link</Button><button type="button" onClick={()=>setShowForgotPassword(false)} className="w-full text-sm font-semibold text-ink-soft hover:underline">Back to login</button></form>}
      {!mfaResolver && method==='customerId' && <form onSubmit={handleCustomerIdSubmit} className="space-y-4" noValidate><TextField label="Customer ID" required autoCapitalize="characters" placeholder="RM1001" hint={!customerIdError?'e.g. RM1001 — given when your account was created':undefined} value={customerId} onChange={e=>setCustomerId(e.target.value)} onBlur={()=>markTouched('customerId')} error={customerIdError}/><TextField label="Password" type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} onBlur={()=>markTouched('password')} error={passwordError}/>{error&&<div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700" role="alert" aria-live="assertive"><strong>{error}</strong>{attemptsLeft !== null && !lockedUntil && <span className="block text-xs mt-1">Remaining password attempts: {attemptsLeft}.</span>}</div>}<LegalCheck checked={legal} onChange={setLegal}/><Button type="submit" fullWidth loading={loading} loadingText="Signing in…" disabled={!legal}>Sign in</Button></form>}
      {!mfaResolver && method==='google' && <div className="space-y-4"><div className="rounded-2xl bg-paper p-4 text-sm leading-6 text-ink-soft">Your Google email must match the email authorised for your Rental Manager account.</div>{error&&<div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700" role="alert" aria-live="assertive"><strong>{error}</strong>{attemptsLeft !== null && !lockedUntil && <span className="block text-xs mt-1">Remaining password attempts: {attemptsLeft}.</span>}</div>}<LegalCheck checked={legal} onChange={setLegal}/><button type="button" onClick={handleGoogleClick} disabled={loading||!legal} className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--rm-border-strong)] bg-paper-raised py-3 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-sm disabled:opacity-50"><GoogleIcon/>{loading?'Signing in…':'Continue with Google'}</button></div>}
      <p className="mt-6 text-center text-xs leading-5 text-ink-soft">Tenant accounts are created by the owner. Need help? Contact your property administrator.</p></div><p className="mt-5 text-center text-[11px] leading-5 text-ink-soft">By signing in, you acknowledge the <Link to="/terms" className="font-semibold underline">Terms</Link>, <Link to="/privacy" className="font-semibold underline">Privacy Notice</Link> and <Link to="/acceptable-use" className="font-semibold underline">Acceptable Use</Link>.</p></div></section>
  </div></div>
}
function LegalCheck({checked,onChange}){return <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[var(--rm-border)] bg-paper px-3 py-3 text-xs leading-5 text-ink-soft"><input type="checkbox" checked={checked} onChange={e=>{onChange(e.target.checked); if(e.target.checked) sessionStorage.setItem('rm_legal_ack','1'); else sessionStorage.removeItem('rm_legal_ack')}} className="mt-1 h-4 w-4 accent-[var(--color-brand)]"/><span>I have read and accept the <Link to="/terms" className="font-bold text-ink underline">Terms</Link> and <Link to="/privacy" className="font-bold text-ink underline">Privacy Notice</Link>.</span></label>}
function GoogleIcon(){return <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.8 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.9 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4c-7.7 0-14.4 4.4-17.7 10.7z"/><path fill="#4CAF50" d="M24 44c5.3 0 10.1-2 13.7-5.3l-6.3-5.3C29.4 35.4 26.8 36 24 36c-5.3 0-9.7-3.4-11.3-8.1l-6.6 5.1C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.7l6.3 5.3C40.9 36.4 44 30.9 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>}
