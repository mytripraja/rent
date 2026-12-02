import { db } from './firebaseAdmin.js'

export default async function publicNotice(req, res) {
  res.setHeader('Cache-Control', 'private, no-store')
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })
  const id = String(req.query?.id || '')
  const token = String(req.query?.token || '')
  if (!id || !token || id.length > 160 || token.length > 200) return res.status(400).json({ error: 'Invalid announcement link' })
  const snap = await db.collection('notices').doc(id).get()
  if (!snap.exists) return res.status(404).json({ error: 'Announcement not found' })
  const data = snap.data() || {}
  if (data.publicShareEnabled !== true || data.publicToken !== token) return res.status(404).json({ error: 'Announcement link is invalid or disabled' })
  const sameProperty = record => (record.propertyId || 'default') === (data.propertyId || 'default')
  const shareable = record => sameProperty(record) && record.publicShareEnabled === true && !!record.publicToken
  let affectedHomes = []
  if (Array.isArray(data.targetHouseIds)) {
    const refs = data.targetHouseIds.slice(0, 50).map(houseId => db.collection('houses').doc(String(houseId)))
    const houseSnaps = refs.length ? await db.getAll(...refs) : []
    affectedHomes = houseSnaps.filter(s => s.exists && sameProperty(s.data())).map(s => String(s.data()?.internalDoorNumber || s.id)).filter(Boolean)
  }
  const updates = []
  let cursor = data.parentNoticeId ? String(data.parentNoticeId) : ''
  const seen = new Set([id])
  for (let i = 0; i < 8 && cursor; i += 1) {
    if (seen.has(cursor)) break
    seen.add(cursor)
    const parentSnap = await db.collection('notices').doc(cursor).get()
    if (!parentSnap.exists) break
    const parent = parentSnap.data() || {}
    if (!shareable(parent)) break
    updates.push({
      id: cursor,
      title: parent.title || parent.message || 'Announcement',
      titleTamil: parent.titleTamil || '',
      message: parent.message || '',
      messageTamil: parent.messageTamil || '',
      updateNumber: Number(parent.updateNumber || 1),
      continuationLabel: parent.continuationLabel || null,
      createdAt: parent.createdAt || null,
      shareUrl: `/notice/${cursor}?token=${encodeURIComponent(parent.publicToken)}`,
    })
    cursor = parent.parentNoticeId ? String(parent.parentNoticeId) : ''
  }
  const linkedIds = Array.isArray(data.linkedNoticeIds) ? data.linkedNoticeIds.slice(0, 20).map(String) : []
  const linkedSnaps = linkedIds.length ? await db.getAll(...linkedIds.map(linkedId => db.collection('notices').doc(linkedId))) : []
  const linkedAnnouncements = linkedSnaps
    .filter(s => s.exists && shareable(s.data()))
    .map(s => {
      const linked = s.data() || {}
      return {
        id: s.id,
        title: linked.title || linked.message || 'Announcement',
        titleTamil: linked.titleTamil || '',
        message: linked.message || '',
        messageTamil: linked.messageTamil || '',
        category: linked.category || linked.type || 'Notice',
        updateNumber: Number(linked.updateNumber || 0) || null,
        createdAt: linked.createdAt || null,
        shareUrl: `/notice/${s.id}?token=${encodeURIComponent(linked.publicToken)}`,
      }
    })

  const notice = {
    title: data.title || data.message || 'Announcement', titleTamil: data.titleTamil || '',
    category: data.category || data.type || 'Notice', categoryTamil: data.categoryTamil || '',
    message: data.message || '', messageTamil: data.messageTamil || '',
    additionalDetails: data.additionalDetails || '', additionalDetailsTamil: data.additionalDetailsTamil || '',
    reason: data.reason || '', reasonTamil: data.reasonTamil || '',
    happenedAt: data.happenedAt || null, expectedResolutionAt: data.expectedResolutionAt || null,
    resolvedAt: data.resolvedAt || null, status: data.status || 'active', targetHouseIds: data.targetHouseIds === 'all' ? 'all' : affectedHomes,
    affectedHomes: data.targetHouseIds === 'all' ? [] : affectedHomes, imageUrl: data.imageUrl || null,
    updateNumber: Number(data.updateNumber || 0) || null, continuationLabel: data.continuationLabel || null,
    parentNoticeId: updates[0]?.id || null, previousUpdates: updates, linkedAnnouncements,
    showTimeDetails: data.showTimeDetails !== false,
  }
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
  return res.status(200).json({ notice })
}

