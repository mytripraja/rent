const KEY = 'rm_notification_preferences_v1'
const defaults = { inApp: true, browser: true, rent: true, messages: true, maintenance: true, general: true, quietFrom: '22:00', quietTo: '08:00' }

export function readNotificationPreferences() {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') } }
  catch { return defaults }
}

export function saveNotificationPreferences(preferences) {
  localStorage.setItem(KEY, JSON.stringify(preferences))
  window.dispatchEvent(new Event('rm:notification-preferences'))
}

export function notificationCategory(type) {
  if (/message|mention|notice/.test(type || '')) return 'messages'
  if (/maintenance|complaint/.test(type || '')) return 'maintenance'
  if (/rent|payment|eb_bill|water_bill/.test(type || '')) return 'rent'
  return 'general'
}

export function isQuietTime(prefs, now = new Date()) {
  if (!prefs.quietEnabled || !prefs.quietFrom || !prefs.quietTo || prefs.quietFrom === prefs.quietTo) return false
  const current = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0')
  const { quietFrom: from, quietTo: to } = prefs
  return from < to ? current >= from && current < to : current >= from || current < to
}
