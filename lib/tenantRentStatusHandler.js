import { indiaMonth, isRentMonth, tenantBalanceResponse, moveInMonth, activeInMonth } from './rentBalance.js'
import { scopedTenantRentHistory } from './tenantRentHistory.js'

export function createTenantRentStatusHandler({ db, requireAuth, currentMonth = indiaMonth }) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'private, no-store')
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
    try {
      const decoded = await requireAuth(req)
      const userSnap = await db.collection('users').doc(decoded.uid).get()
      const user = userSnap.data() || {}
      if (user.role !== 'tenant' || user.disabled === true) return res.status(403).json({ error: 'Tenant access required' })

      const houseId = String(user.houseId || '').trim()
      if (!houseId) return res.status(404).json({ error: 'House not linked' })
      const houseSnap = await db.collection('houses').doc(houseId).get()
      if (!houseSnap.exists) return res.status(404).json({ error: 'House not found' })
      const house = houseSnap.data() || {}

      if (req.body?.action === 'history') {
        if (user.tenantPermissions?.rent === false || user.tenantPermissions?.rentDetails === false || house.status !== 'occupied' ||
            (house.currentTenantId && decoded.uid !== house.currentTenantId && !(user.accountType === 'sub' && user.parentTenantId === house.currentTenantId))) {
          return res.status(403).json({ error: 'Rent history access is disabled or tenancy needs review' })
        }
        const [payments, members] = await Promise.all([
          db.collection('rentPayments').where('houseId', '==', houseId).get(),
          db.collection('users').where('houseId', '==', houseId).get(),
        ])
        const history = scopedTenantRentHistory({
          uid: decoded.uid, user, house,
          linkedUsers: members.docs.map(d => ({ ...d.data(), id: d.id })),
          payments: payments.docs.map(d => ({ ...d.data(), id: d.id })),
        })
        if (!history) return res.status(403).json({ error: 'Rent history access is disabled' })
        return res.status(200).json({
          payments: history,
          house: { id: houseId, propertyId: house.propertyId || 'default',
            internalDoorNumber: house.internalDoorNumber || house.govtDoorNumber || houseId,
            rentTrackingStartMonth: house.rentTrackingStartMonth || null },
        })
      }

      if (req.body?.action === 'house') {
        // Deliberately whitelist resident-safe fields. Never return rent/advance
        // or owner notes unless the caller has rent-details permission.
        const canSeeRentDetails = user.tenantPermissions?.rent !== false && user.tenantPermissions?.rentDetails !== false
        return res.status(200).json({
          house: {
            id: houseId,
            propertyId: house.propertyId || 'default',
            internalDoorNumber: house.internalDoorNumber || '',
            govtDoorNumber: house.govtDoorNumber || '',
            floor: house.floor || '',
            status: house.status || '',
            tenantName: house.tenantName || '',
            phoneVisibleToNeighbors: !!house.phoneVisibleToNeighbors,
            blueprintVisibleToTenants: !!house.blueprintVisibleToTenants,
            photos: Array.isArray(house.photos) ? house.photos : [],
            rentTrackingStartMonth: house.rentTrackingStartMonth || null,
            ...(canSeeRentDetails ? { rentAmount: Number(house.rentAmount || 0), pendingRentAmount: house.pendingRentAmount || null, pendingRentEffectiveMonth: house.pendingRentEffectiveMonth || null } : {}),
          },
        })
      }

      if (user.tenantPermissions?.rent === false || user.tenantPermissions?.rentStatus === false) {
        return res.status(403).json({ error: 'Rent status access is disabled' })
      }

      const now = currentMonth()
      const month = req.body?.month ?? now
      if (!isRentMonth(month) || month > now) return res.status(400).json({ error: 'Invalid rent month' })
      // A month containing two tenancies cannot be allocated reliably from old
      // house-scoped payment rows. Avoid showing the prior resident's receipts.
      const start = moveInMonth(house)
      let needsReview = false
      if (start && month === start && house.status === 'occupied') {
        const history = await db.collection('houses').doc(houseId).collection('history').get()
        needsReview = history.docs.some(doc => {
          const entry = doc.data()
          return entry.month == null && entry.movedOutAt != null && activeInMonth(entry, month)
        })
      }
      // No need to read payment history for months before the resident moved in.
      const trackingStart = house.rentTrackingStartMonth
      if ((start && month < start) || (isRentMonth(trackingStart) && month < trackingStart) || house.status !== 'occupied' || (!start && month !== now) || needsReview) {
        return res.status(200).json(tenantBalanceResponse(user, house, [], month, now, needsReview))
      }
      const snap = await db.collection('rentPayments').where('houseId', '==', houseId).get()
      return res.status(200).json(tenantBalanceResponse(user, house, snap.docs.map(d => d.data()), month, now))
    } catch (err) {
      const status = err.statusCode || 500
      res.status(status).json({ error: status >= 500 ? 'Could not load rent status' : (err.message || 'Could not load rent status') })
    }
  }
}
