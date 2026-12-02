import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from './firebase'

import { getActivePropertyId } from './configService'

function propertyKey(propertyId) {
  return propertyId === 'default' ? 'main' : 'property_' + propertyId
}

const EMPTY = { floors: [{ id: 'ground', name: 'Ground floor', rooms: [], features: [] }], visibleToTenants: false, updatedAt: Date.now() }

export async function getHouseBlueprint(houseId) {
  const snap = await getDoc(doc(db, 'houseBlueprints', houseId))
  return snap.exists() ? { id: snap.id, ...snap.data() } : { houseId, ...EMPTY }
}

export async function saveHouseBlueprint(houseId, blueprint, userId) {
  const payload = { ...blueprint, houseId, updatedAt: Date.now(), updatedBy: userId || null }
  await setDoc(doc(db, 'houseBlueprints', houseId), payload, { merge: true })
  return payload
}

export async function getPropertyBlueprint(propertyId = getActivePropertyId() || 'default') {
  const snap = await getDoc(doc(db, 'propertyBlueprints', propertyKey(propertyId)))
  return snap.exists() ? { id: snap.id, ...snap.data() } : { id: 'main', ...EMPTY }
}

export async function savePropertyBlueprint(blueprint, userId, propertyId = getActivePropertyId() || 'default') {
  const payload = { ...blueprint, propertyId, updatedAt: Date.now(), updatedBy: userId || null }
  await setDoc(doc(db, 'propertyBlueprints', propertyKey(propertyId)), payload, { merge: true })
  return payload
}
