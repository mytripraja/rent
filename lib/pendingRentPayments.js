// Query only accessible house IDs and waiting records. Legacy deployments
// without the necessary index still work using the previous house-scoped query.
export async function fetchPendingRentPayments(db, houseIds) {
  const ids = [...new Set(houseIds.filter(Boolean))]
  const chunks = []
  for (let i = 0; i < ids.length; i += 30) chunks.push(ids.slice(i, i + 30))
  const snapshots = await Promise.all(chunks.map(async group => {
    const scoped = db.collection('rentPayments').where('houseId', 'in', group)
    try {
      return await scoped.where('status', '==', 'waiting_approval').get()
    } catch (error) {
      if (![9, '9', 'failed-precondition', 'FAILED_PRECONDITION'].includes(error?.code)) throw error
      return scoped.get()
    }
  }))
  const allowed = new Set(ids)
  const seen = new Map()
  for (const snap of snapshots) for (const document of snap.docs) {
    const payment = document.data() || {}
    if (payment.status === 'waiting_approval' && allowed.has(String(payment.houseId || ''))) {
      seen.set(document.id, { ...payment, id: document.id })
    }
  }
  return [...seen.values()].sort((a,b) => Number(b.submittedAt || 0) - Number(a.submittedAt || 0))
}


export async function loadPendingRentApprovals({ db, profile, propertyId, requestedHouseIds, ownerCanAccessProperty }) {
  if (!profile || profile.disabled === true || !ownerCanAccessProperty(profile, propertyId)) {
    throw Object.assign(new Error('Not allowed to manage this apartment'), { statusCode: 403 })
  }
  const requested = new Set(Array.isArray(requestedHouseIds) ? requestedHouseIds.map(String) : [])
  // The default property may include old houses with no propertyId. Other
  // apartments need only one property-specific query.
  const collection = db.collection('houses')
  const snap = await (propertyId === 'default' ? collection : collection.where('propertyId', '==', propertyId)).get()
  const houses = snap.docs.map(d => ({ ...d.data(), id: d.id, propertyId: String(d.data()?.propertyId || 'default') }))
    .filter(h => h.propertyId === propertyId && (!requested.size || requested.has(h.id)))
  const houseMap = new Map(houses.map(h => [h.id, h]))
  return (await fetchPendingRentPayments(db, houses.map(h => h.id))).map(payment => {
    const h = houseMap.get(String(payment.houseId))
    return { ...payment, _house: { id: h.id, internalDoorNumber: h.internalDoorNumber || null,
      tenantName: h.tenantName || null, rentAmount: Number(h.rentAmount || 0), propertyId: h.propertyId } }
  })
}
