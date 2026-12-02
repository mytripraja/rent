import { db } from '../lib/firebaseAdmin.js'

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })
  const { type, id, token } = req.query || {}
  if (!['water', 'eb'].includes(type) || typeof id !== 'string' || !id || id.includes('/') || id.length > 160 || typeof token !== 'string' || !/^[a-f0-9-]{36}$/i.test(token)) {
    return res.status(400).json({ error: 'Invalid bill link' })
  }
  try {
    const snap = await db.collection(type === 'eb' ? 'ebBills' : 'waterBills').doc(id).get()
    const data = snap.data()
    const share = data?.publicShare
    if (!share || share.token !== token || !Number.isSafeInteger(share.expiresAt) || share.expiresAt <= Date.now()) {
      return res.status(404).json({ error: 'This bill link has expired or was replaced. Request a new link from your property manager.' })
    }
    return res.status(200).json({ bill: {
      id, type, title: data.cycleLabel || 'Utility bill', totalAmount: Number(data.totalAmount || 0),
      dueDate: data.dueDate || null, note: share.includeNote === true ? String(data.note || '') : '',
      paymentEnabled: share.allowPayment === true && data.paymentEnabled !== false,
    } })
  } catch {
    return res.status(500).json({ error: 'Could not load this bill.' })
  }
}
