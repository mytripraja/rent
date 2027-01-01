import { db, requireDadLite } from '../firebaseAdmin.js'
import { loadDadLiteRoster, submitDadLiteRent } from '../dadLite.js'

export async function roster(req,res) {
  const { profile } = await requireDadLite(req)
  const month = typeof req.body?.month === 'string' ? req.body.month.trim() : ''
  const propertyId = typeof req.body?.propertyId === 'string' ? req.body.propertyId.trim() : ''
  return res.status(200).json(await loadDadLiteRoster({ db, profile, month, propertyId }))
}
export async function submitRent(req,res) {
  const { decoded } = await requireDadLite(req)
  return res.status(200).json(await submitDadLiteRent({ db, uid: decoded.uid, input: req.body || {} }))
}
