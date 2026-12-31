import { db, requireAuth } from '../lib/firebaseAdmin.js'
import { createTenantRentStatusHandler } from '../lib/tenantRentStatusHandler.js'

export default createTenantRentStatusHandler({ db, requireAuth })
