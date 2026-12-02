import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { updateOwnProfile, logout } from '../../services/authService'
import { getProperties } from '../../services/configService'
import { listHouses, getTenantHouseProfile } from '../../services/houseService'
import { uploadSigned } from '../../services/cloudinaryService'
import { useToast } from './ui/Toast'
import PhotoCropper from './ui/PhotoCropper'
import UserSettingsModal from './UserSettingsModal'
import { SurfaceHeader } from './AppStatusPage'

export function ProfileAvatar({ user }) {
  const initials = (user.name || user.displayName || '').trim().split(/\s+/).slice(0, 2).map(name => name[0]).join('')
  return <span className="rm-surface-avatar">{user.profilePhotoUrl ? <img src={user.profilePhotoUrl} alt="" /> : initials || '•'}</span>
}

export default function AccountProfile({ editing = false }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [details, setDetails] = useState(null)
  const [account, setAccount] = useState(false)

  useEffect(() => {
    if (editing) return
    let current = true
    const getDetails = user.role === 'tenant'
      ? getTenantHouseProfile().then(house => [['Unit', house?.internalDoorNumber || '—']])
      : Promise.all([getProperties({ recoverLegacy: false }), listHouses()]).then(([properties, houses]) => [
        ['Properties', properties.length], ['Units', houses.length], ['Occupied', houses.filter(house => house.status === 'occupied').length],
      ])
    getDetails.then(value => { if (current) setDetails(value) }).catch(() => {})
    return () => { current = false }
  }, [editing, user.uid, user.role])

  if (editing) return <ProfileEditor key={user.uid} user={user} />
  return <div className="rm-app-surface">
    <SurfaceHeader title="My profile" onBack={() => navigate('/')} />
    <div className="rm-surface-stack">
      <section className="rm-surface-card rm-profile-summary">
        <ProfileAvatar user={user} /><h1>{user.name || user.displayName || 'My profile'}</h1>
        <span>{user.role === 'tenant' ? 'Tenant' : 'Property owner'}{user.emailVerified && ' · Verified account'}</span>
        <Link className="rm-surface-secondary" to="/profile/edit">Edit profile</Link>
      </section>
      {details && <dl className="rm-surface-info rm-profile-stats">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      <button type="button" className="rm-surface-row" onClick={() => setAccount(true)}><img src="/brand-refresh/profile.svg" alt="" /><span><strong>Account &amp; security</strong><small>Password, contact details and sign-in</small></span><img src="/brand-refresh/chevron.svg" alt="" /></button>
      <Link className="rm-surface-row" to="/notifications/preferences"><img src="/brand-refresh/bell.svg" alt="" /><span><strong>Notifications</strong><small>Payments, chats and reminders</small></span><img src="/brand-refresh/chevron.svg" alt="" /></Link>
      <Link className="rm-surface-row" to="/guide"><img src="/brand-refresh/help.svg" alt="" /><span><strong>Help &amp; app guide</strong><small>Replay the first-time walkthrough</small></span><img src="/brand-refresh/chevron.svg" alt="" /></Link>
      <button className="rm-profile-signout" type="button" onClick={async () => { await logout(); navigate('/login', { replace: true }) }}>Sign out</button>
    </div>
    <UserSettingsModal open={account} initialTab="account" onClose={() => setAccount(false)} />
  </div>
}

function ProfileEditor({ user }) {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [name, setName] = useState(user.name || '')
  const [phone, setPhone] = useState(user.phone || '')
  const [photoUrl, setPhotoUrl] = useState(user.profilePhotoUrl || '')
  const [cropFile, setCropFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)

  async function upload(blob) {
    setCropFile(null)
    setUploading(true)
    try {
      const { url } = await uploadSigned(blob, 'profile-photos/' + user.uid)
      setPhotoUrl(url)
    } catch {
      showToast({ message: 'Could not upload the photo.', type: 'error' })
    } finally { setUploading(false) }
  }

  async function save(event) {
    event.preventDefault()
    if (saving || uploading || !name.trim()) return
    setSaving(true)
    try {
      await updateOwnProfile({ uid: user.uid, name: name.trim(), phone: phone.trim(), profilePhotoUrl: photoUrl })
      showToast({ message: 'Profile saved.', type: 'success' })
      navigate('/profile', { replace: true })
    } catch {
      setSaving(false)
      showToast({ message: 'Could not save the profile.', type: 'error' })
    }
  }

  return <form className="rm-app-surface" onSubmit={save}>
    <SurfaceHeader title="Edit profile" onBack={() => navigate('/profile')} />
    <div className="rm-surface-stack">
      <div className="flex items-center gap-4">
        <ProfileAvatar user={{ ...user, name, profilePhotoUrl: photoUrl }} />
        <label className="relative font-semibold text-brand">{uploading ? 'Uploading…' : 'Change photo'}
          <input aria-label="Change photo" type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" disabled={uploading || saving} onChange={event => { setCropFile(event.target.files?.[0] || null); event.target.value = '' }} />
        </label>
      </div>
      <label className="rm-surface-field">Full name<input autoComplete="name" required maxLength={100} value={name} onChange={event => setName(event.target.value)} /></label>
      <label className="rm-surface-field">Email address<input type="email" value={user.email || ''} readOnly /></label>
      <label className="rm-surface-field">Mobile number<input type="tel" autoComplete="tel" maxLength={32} value={phone} onChange={event => setPhone(event.target.value)} /></label>
      <div className="rm-surface-info"><strong>Your contact details stay private</strong><p>Use Account &amp; security to verify and change your sign-in email.</p></div>
      <div className="rm-surface-actions"><button className="rm-surface-primary" type="submit" disabled={saving || uploading}>{saving ? 'Saving…' : 'Save changes'}</button><Link className="rm-surface-secondary" to="/profile">Cancel</Link></div>
    </div>
    {cropFile && <PhotoCropper file={cropFile} onCrop={upload} onCancel={() => setCropFile(null)} />}
  </form>
}
