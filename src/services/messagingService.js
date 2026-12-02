import { collection, limit, onSnapshot, orderBy, query, where } from 'firebase/firestore'
import { db, authedFetch } from './firebase'

export function messaging(action, body = {}) {
  return authedFetch('/api/rental?route=messaging', { action, ...body })
}

export function watchConversations(uid, propertyId, onChange, onError, houseId) {
  const viewer = houseId ? uid + ':' + houseId : uid
  const filters = [where('viewerKeys', 'array-contains', viewer), where('propertyId', '==', propertyId)]
  const ref = query(collection(db, 'chatThreads'), ...filters)
  return onSnapshot(ref, snap => onChange(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a, b) => b.updatedAt - a.updatedAt)), onError)
}

export function watchConversationMessages(threadId, count, onChange, onError) {
  const ref = query(collection(db, 'chatThreads', threadId, 'messages'), orderBy('createdAt', 'desc'), limit(count))
  return onSnapshot(ref, snap => onChange(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })).reverse()), onError)
}

export async function uploadConversationFile(threadId, file, voice = false) {
  if (!file.size || file.size > 10 * 1024 * 1024) throw new Error('Choose a file smaller than 10 MB.')
  const sign = await messaging('prepare-attachment', { threadId })
  const form = new FormData()
  form.append('file', file)
  for (const [key, value] of Object.entries({ api_key: sign.apiKey, folder: sign.folder, type: sign.type, timestamp: sign.timestamp, signature: sign.signature })) form.append(key, value)
  const response = await fetch('https://api.cloudinary.com/v1_1/' + sign.cloudName + '/auto/upload', { method: 'POST', body: form })
  if (!response.ok) throw new Error('Could not upload the attachment.')
  const asset = await response.json()
  return { publicId: asset.public_id, resourceType: asset.resource_type, name: file.name, voice }
}
