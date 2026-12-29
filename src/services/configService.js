import { auth, authedFetch } from './firebase'
import { invalidateCache } from './performanceCache'
let appConfigCache = null
let appConfigCacheAt = 0
let cacheEpoch = 0
let configUID = null
let recoveredProperties = []

export function resetConfigCache() {
  cacheEpoch++
  configUID = auth.currentUser?.uid || null
  appConfigCache = null
  appConfigCacheAt = 0
  propertyRegistryRecoveryDone = false
  propertyRegistryRecoveryPromise = null
  recoveredProperties = []
  rentReminderRulesCache = null
  rentReminderRulesCacheAt = 0
}

function syncConfigScope() {
  if (configUID !== (auth.currentUser?.uid || null)) resetConfigCache()
  return cacheEpoch
}
const APP_CONFIG_CACHE_MS = 120000
const DEFAULT_RECEIVERS = ['Deepu', 'Rajavel', 'Siva', 'Hemalathe']

const DEFAULTS = {
  cashReceivers: DEFAULT_RECEIVERS,
  apartmentName: 'Rental Manager',
  apartmentAddress: '',
  dueDate: 5,
  gracePeriod: 3,
  penaltyPerDay: 100,
  upiId: '',
  ownerName: '',
  paymentModes: ['upi', 'cash', 'bank_transfer'],
  lateFeeType: 'flat',
  lateFeeAmount: 500,
  lateFeeGraceDays: 5,
  wasteSchedule: {
    monday: 'dry',
    tuesday: 'wet',
    wednesday: 'mixed',
    thursday: 'none',
    friday: 'dry',
    saturday: 'wet',
    sunday: 'none'
  }
}

export async function getAppConfig() {
  const epoch = syncConfigScope()
  if (appConfigCache && Date.now() - appConfigCacheAt < APP_CONFIG_CACHE_MS) return { ...appConfigCache, wasteSchedule: appConfigCache.wasteSchedule ? { ...appConfigCache.wasteSchedule } : appConfigCache.wasteSchedule }
  // Every cashReceivers/templates/properties/wasteSchedule lookup in the app
  // funnels through this one function, so a single network hiccup here used
  // to break all of them at once (the Firestore read had no error handling —
  // a rejected getDoc() propagated up and left every dependent dropdown/list
  // empty for the rest of the session, cash payment included). Falling back
  // to sane defaults here fixes it everywhere in one place instead of
  // patching six separate .catch() handlers with six different fallbacks.
  try {
    const result = await authedFetch('/api/app-config', {})
    if (epoch !== syncConfigScope()) throw new Error('Account changed while loading settings')
    const registered = Array.isArray(result.properties) && result.properties.length ? result.properties : [{ id: "default", name: result.apartmentName || "My Apartment", address: result.apartmentAddress || "" }]
    const missing = recoveredProperties.filter(p => !registered.some(r => String(r.id) === p.id))
    appConfigCache = missing.length ? { ...result, properties: [...registered, ...missing] } : result
    appConfigCacheAt = Date.now()
    return appConfigCache
  } catch (err) {
    console.warn('appConfig unreachable, using defaults:', err.message)
    // Never replace a previously loaded apartment registry with a default on a transient failure.
    if (epoch !== syncConfigScope()) throw new Error('Account or access changed while loading settings')
    if (appConfigCache) return { ...appConfigCache }
    appConfigCacheAt = 0
    return { ...DEFAULTS }
  }
}

export async function updateAppConfig(fields) {
  resetConfigCache()
  const epoch = cacheEpoch
  const result = await authedFetch('/api/app-config', { action: 'update', fields })
  if (epoch !== syncConfigScope()) throw new Error('Account changed while updating settings')
  appConfigCache = result
  appConfigCacheAt = Date.now()
  return result
}

export async function getCashReceivers() {
  const config = await getAppConfig()
  return config.cashReceivers || DEFAULT_RECEIVERS
}

export async function updateCashReceivers(receivers) {
  await updateAppConfig({ cashReceivers: receivers })
}

const DEFAULT_TEMPLATES = [
  { id: 't1', title: 'Water will be stopped', body: 'Water supply will be stopped today from 10 AM to 2 PM for motor maintenance.' },
  { id: 't2', title: 'EB shutdown', body: 'EB power supply will be shut down from 9:00 AM to 5:30 PM for maintenance.', type: 'eb', category: 'Power shutdown', windowText: '9:00 AM – 5:30 PM', titleTamil: 'மின்தடை அறிவிப்பு', messageTamil: 'பராமரிப்பு பணிக்காக காலை 9:00 மணி முதல் மாலை 5:30 மணி வரை மின்சாரம் நிறுத்தப்படும்.', categoryTamil: 'மின்தடை', reasonTamil: 'பராமரிப்பு பணிகள்' },
  { id: 't3', title: 'Rent reminder', body: 'Friendly reminder that rent is due by the 5th of this month. Please pay to avoid late fees.' },
  { id: 't4', title: 'Common area cleaning', body: 'Common area cleaning will take place tomorrow. Please keep the corridors clear.' }
]

export async function getTemplates() {
  const config = await getAppConfig()
  return config.messageTemplates || DEFAULT_TEMPLATES
}

export async function updateTemplates(templates) {
  await updateAppConfig({ messageTemplates: templates })
}

let propertyRegistryRecoveryDone = false
let propertyRegistryRecoveryPromise = null

export async function getProperties({ recoverLegacy = true } = {}) {
  // Reuse the already-loaded config for two minutes. Property changes call
  // updateAppConfig(), which clears this cache immediately, so freshness is
  // preserved without making every screen pay the network round-trip.
  const epoch = syncConfigScope()
  const config = await getAppConfig()
  const base = Array.isArray(config.properties) && config.properties.length
    ? config.properties.map(p => ({ ...p, id: String(p.id || 'default') }))
    : [{ id: 'default', name: config.apartmentName || 'My Apartment', address: config.apartmentAddress || '' }]

  // Legacy recovery is expensive because it may inspect owner house data. Run it
  // once per app session unless a property/config change explicitly resets it.
  if (epoch !== syncConfigScope()) throw new Error('Account or access changed while loading apartments')
  if (!recoverLegacy || propertyRegistryRecoveryDone) return base
  if (propertyRegistryRecoveryPromise) return propertyRegistryRecoveryPromise
  const recovery = Promise.resolve().then(async () => {
    try {
      if (!auth.currentUser) return base
      const result = await authedFetch('/api/owner-houses', {})
      if (epoch !== syncConfigScope()) throw new Error('Account or access changed while loading apartments')
      const known = new Set(base.map(p => String(p.id || 'default')))
      const recovered = []
      for (const house of (result.houses || [])) {
        const id = String(house.propertyId || 'default')
        if (id !== 'default' && !known.has(id)) {
          known.add(id)
          recovered.push({ id, name: `Recovered Apartment (${id})`, address: '', recoveredAt: Date.now() })
        }
      }
      propertyRegistryRecoveryDone = true
      if (!recovered.length) return base
      const next = [...base, ...recovered]
      recoveredProperties = recovered
      appConfigCache = { ...(appConfigCache || config), properties: next }
      appConfigCacheAt = Date.now()
      // Discovery is read-only: do not overwrite the apartment registry from a background read.
      return next
    } catch (err) {
      if (epoch !== syncConfigScope()) throw err
      // A transient failure should not disable discovery for the rest of the session.
      propertyRegistryRecoveryDone = false
      console.warn('Legacy property discovery skipped:', err?.message || err)
      return base
    } finally {
      if (propertyRegistryRecoveryPromise === recovery) propertyRegistryRecoveryPromise = null
    }
  })
  propertyRegistryRecoveryPromise = recovery
  return recovery
}

export async function addProperty(property) {
  const uid = auth.currentUser?.uid
  const props = await getProperties()
  if (auth.currentUser?.uid !== uid) throw new Error('Account changed. Please try again.')
  if (props.some(p => p.id === property.id)) throw new Error('Apartment ID already exists.')
  const next = [...props, { ...property, createdAt: property.createdAt || Date.now() }]
  await updateAppConfig({ properties: next })
  // Keep the in-memory config coherent immediately so the header, More page
  // and Apartment Operations all see the new apartment without another read.
  appConfigCache = { ...(appConfigCache || DEFAULTS), properties: next }
  appConfigCacheAt = Date.now()
  return next[next.length - 1]
}

export async function updateProperty(id, fields) {
  const uid = auth.currentUser?.uid
  const props = await getProperties()
  if (auth.currentUser?.uid !== uid) throw new Error('Account changed. Please try again.')
  const idx = props.findIndex(p => p.id === id)
  if (idx !== -1) {
    const next = props.map((item, i) => i === idx ? { ...item, ...fields } : item)
    await updateAppConfig({ properties: next })
    appConfigCache = { ...(appConfigCache || DEFAULTS), properties: next }
    appConfigCacheAt = Date.now()
  }
}

export function getActivePropertyId() {
  return localStorage.getItem('activePropertyId')
}

export function setActivePropertyId(id) {
  if (getActivePropertyId() !== id) invalidateCache()
  localStorage.setItem('activePropertyId', id)
}

let rentReminderRulesCache = null
let rentReminderRulesCacheAt = 0

export async function getRentReminderRules() {
  const epoch = syncConfigScope()
  if (rentReminderRulesCache && Date.now() - rentReminderRulesCacheAt < 15000) return rentReminderRulesCache
  const rows = await authedFetch('/api/app-config', { action: 'reminder-list' })
  if (epoch !== syncConfigScope()) throw new Error('Account changed while loading reminders')
  rentReminderRulesCache = Array.isArray(rows) ? rows : []
  rentReminderRulesCacheAt = Date.now()
  return rentReminderRulesCache
}

export async function updateRentReminderRules(rules) {
  const epoch = syncConfigScope()
  const rows = await authedFetch('/api/app-config', { action: 'reminder-update', rules })
  if (epoch !== syncConfigScope()) throw new Error('Account changed while updating reminders')
  rentReminderRulesCache = Array.isArray(rows) ? rows : []
  rentReminderRulesCacheAt = Date.now()
  return rentReminderRulesCache
}

