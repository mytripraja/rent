function fail(statusCode, message) {
  throw Object.assign(new Error(message), { statusCode })
}

// Keep the approval, accounting entries, activity log and notification in one
// transaction. A retry or concurrent device cannot create a second journal.
export async function decideRentPayment({ db, uid, input, ownerCanAccessProperty, authorize, onDecision, now = Date.now() }) {
  const { decision } = input
  const paymentId = String(input.paymentId || '').trim()
  const reason = String(input.reason || '').trim()
  const collector = String(input.neighborCollectedBy || '').trim()
  if (!paymentId || paymentId.includes('/') || paymentId.length > 300 || !['approved', 'rejected'].includes(decision)) fail(400, 'Invalid rent decision.')
  if (decision === 'rejected' && (!reason || reason.length > 1000)) fail(400, 'Enter a rejection reason (up to 1000 characters).')
  if (collector.length > 200) fail(400, 'Invalid collector name.')

  const paymentRef = db.collection('rentPayments').doc(paymentId)
  return db.runTransaction(async tx => {
    const [profileSnap, paymentSnap] = await Promise.all([authorize ? Promise.resolve(null) : tx.get(db.collection('users').doc(uid)), tx.get(paymentRef)])
    const profile = profileSnap?.data() || {}
    if (!paymentSnap.exists) fail(404, 'Payment not found.')
    const payment = paymentSnap.data()
    const houseId = String(payment.houseId || '')
    if (!houseId || houseId.includes('/')) fail(409, 'The payment has no valid house.')
    const houseSnap = await tx.get(db.collection('houses').doc(houseId))
    if (!houseSnap.exists) fail(409, 'The payment house no longer exists.')
    const house = houseSnap.data()
    const propertyId = String(house.propertyId || 'default')
    const actor = authorize ? await authorize({tx,propertyId,house,payment,paymentId}) : { uid, name: profile.name || profile.email || 'Owner' }
    if (!authorize && !ownerCanAccessProperty(profile, propertyId)) fail(403, 'Not allowed to manage this payment.')
    if (payment.status === decision) {
      const result = {ok:true,status:decision,alreadyDecided:true,actionedBy:payment.actionedBy||null,approvedAt:payment.approvedAt||null,neighborCollectedBy:payment.neighborCollectedBy||null,rejectionReason:payment.rejectionReason||null}
      onDecision?.(tx,result,payment)
      return result
    }
    if (payment.status !== 'waiting_approval') fail(409, 'Payment already changed. Refresh and review its current status.')

    if (decision === 'approved') {
      const amount = Number(payment.amount)
      if (!Number.isFinite(amount) || amount <= 0) fail(409, 'Payment amount is invalid.')
      if (payment.mode === 'neighbor' && !collector) fail(400, 'Select the person who collected this payment.')
      const journalId = 'RENT-' + paymentId
      const base = { propertyId, createdBy: uid, journalId, date: payment.month ? payment.month + '-01' : new Date(now).toISOString().slice(0, 10),
        description: 'Approved rent ' + (payment.month || '') + ' for ' + (house.internalDoorNumber || houseId),
        category: 'Rent', houseId, rentPaymentId: paymentId, entryType: 'journal-line', amount, createdAt: now, updatedAt: now }
      tx.create(db.collection('accountingTransactions').doc(journalId + '-D'), { ...base, account: 'Cash / Bank', debit: amount, credit: 0 })
      tx.create(db.collection('accountingTransactions').doc(journalId + '-C'), { ...base, account: 'Rental Income', debit: 0, credit: amount })
      tx.update(paymentRef, { status: decision, approvedAt: now, actionedBy: actor, ...(payment.mode === 'neighbor' ? { neighborCollectedBy: collector } : {}) })
    } else {
      tx.update(paymentRef, { status: decision, rejectionReason: reason, actionedBy: actor })
    }

    if (payment.tenantId) {
      tx.create(db.collection('notifications').doc(), { recipientId: payment.tenantId, recipientType: 'tenant', type: 'rent_' + decision,
        title: decision === 'approved' ? 'Rent Approved' : 'Rent Rejected',
        message: 'Your rent payment for ' + payment.month + ' has been ' + decision + '.' + (decision === 'rejected' ? ' Reason: ' + reason : ''),
        read: false, createdAt: now, metadata: {} })
    }
    tx.create(db.collection('activityLog').doc(), { action: decision, entityType: 'rent', entityId: paymentId,
      performedBy: uid, performedByName: actor.name, details: decision + ' rent payment for ' + payment.month + (reason ? '. Reason: ' + reason : ''), propertyId, timestamp: now })
    const result = { ok: true, status: decision, actionedBy: actor, approvedAt: decision === 'approved' ? now : null, neighborCollectedBy: decision === 'approved' && payment.mode === 'neighbor' ? collector : null }
    onDecision?.(tx,result,payment)
    return result
  })
}
