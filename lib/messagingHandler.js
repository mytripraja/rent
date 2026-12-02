import { createHash } from 'node:crypto'
import { v2 as cloudinary } from 'cloudinary'
import { db, requireAuth, ownerCanAccessProperty, tenantPermissionEnabled } from './firebaseAdmin.js'

const threads = db.collection('chatThreads')
const users = db.collection('users')
const houses = db.collection('houses')
const mediaTypes = new Set(['image', 'video', 'raw'])
const formats = new Set(['jpg', 'jpeg', 'png', 'webp', 'heic', 'pdf', 'webm', 'mp4', 'm4a', 'ogg', 'mp3', 'wav'])
const audioFormats = new Set(['webm', 'mp4', 'm4a', 'ogg', 'mp3', 'wav'])
const MAX_ATTACHMENT = 10 * 1024 * 1024

function fail(statusCode, message) {
  throw Object.assign(new Error(message), { statusCode })
}

function id(value) {
  return typeof value === 'string' && value.length > 0 && value.length <= 120 && !/[\/\u0000-\u001f]/.test(value) && !['.', '..'].includes(value) ? value : null
}

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function profileName(profile = {}) {
  return text(profile.name, 100) || (profile.role === 'tenant' ? 'Tenant' : 'Property team')
}

async function tenantHouse(uid, profile, tx) {
  if (!tenantPermissionEnabled(profile, 'community') || !id(profile.houseId)) return null
  const ref = houses.doc(profile.houseId)
  const snap = tx ? await tx.get(ref) : await ref.get()
  if (!snap.exists) return null
  const house = snap.data()
  const primary = house.currentTenantId || house.tenantId
  if (house.status !== 'occupied' || !primary || primary !== (profile.accountType === 'sub' ? profile.parentTenantId : uid)) return null

  return { ...house, propertyId: String(house.propertyId || 'default') }
}

async function verifyProperty(uid, profile, propertyId, tx) {
  if (profile.disabled === true) fail(403, 'Messaging is unavailable for this account.')
  if (ownerCanAccessProperty(profile, propertyId)) return
  const home = await tenantHouse(uid, profile, tx)
  if (!home || home.propertyId !== propertyId) fail(403, 'Messaging is unavailable for this property.')
}

async function availableContacts(uid, profile, propertyId) {
  if (profile.role === 'tenant') {
    const owners = await users.where('role', 'in', ['admin', 'owner']).get()
    return owners.docs.filter(person => person.id !== uid && person.data().disabled !== true && ownerCanAccessProperty(person.data(), propertyId))
      .map(person => ({ id: person.id, name: profileName(person.data()), role: 'owner' }))
  }
  const homeRecords = propertyId === 'default' ? await houses.get() : await houses.where('propertyId', '==', propertyId).get()
  const available = new Map(homeRecords.docs.filter(home => String(home.data().propertyId || 'default') === propertyId && home.data().status === 'occupied')
    .map(home => [home.data().currentTenantId || home.data().tenantId, home]))
  available.delete(undefined)
  available.delete(null)
  const keys = [...available.keys()].filter(id)
  if (!keys.length) return []
  const people = await db.getAll(...keys.map(key => users.doc(key)))
  return people.filter(person => person.exists && tenantPermissionEnabled(person.data(), 'community') && person.data().houseId === available.get(person.id).id)
    .map(person => ({ id: person.id, name: profileName(person.data()), unit: text(available.get(person.id).data().internalDoorNumber, 50), role: 'tenant', houseId: available.get(person.id).id }))
}

async function memberThread(ref, uid, profile, tx) {
  const snap = tx ? await tx.get(ref) : await ref.get()
  const thread = snap.data()
  if (!thread || !thread.memberIds.includes(uid)) fail(404, 'Conversation not found.')
  await verifyProperty(uid, profile, thread.propertyId, tx)
  if (profile.role === 'tenant') {
    const member = thread.members.find(person => person.id === uid)
    if (member?.houseId !== profile.houseId) fail(403, 'Conversation is no longer linked to your home.')
  }
  return thread
}

async function createThread(body, uid, profile, propertyId) {
  const kind = body.kind === 'group' ? 'group' : 'direct'
  const selected = [...new Set(Array.isArray(body.memberIds) ? body.memberIds : [])].filter(value => value !== uid)
  if (selected.some(value => !id(value)) || (kind === 'direct' ? selected.length !== 1 : selected.length < 1 || selected.length > 25)) fail(400, 'Choose valid conversation members.')
  if (kind === 'group' && !ownerCanAccessProperty(profile, propertyId)) fail(403, 'Only property owners can create groups.')
  const name = kind === 'group' ? text(body.name, 80) : ''
  if (kind === 'group' && !name) fail(400, 'Enter a name for the group.')

  const contacts = await availableContacts(uid, profile, propertyId)
  const chosen = selected.map(value => contacts.find(contact => contact.id === value))
  if (chosen.some(person => !person)) fail(403, 'Choose contacts linked to this property.')
  const memberIds = [uid, ...selected].sort()
  const ref = kind === 'direct' ? threads.doc(createHash('sha256').update(JSON.stringify([propertyId, ...memberIds.map(memberId => [memberId, memberId === uid ? (profile.role === 'tenant' ? profile.houseId : null) : chosen.find(person => person.id === memberId)?.houseId || null])])).digest('hex')) : threads.doc()
  await db.runTransaction(async tx => {
    const existing = await tx.get(ref)
    if (existing.exists) return
    const profiles = await tx.getAll(...memberIds.map(memberId => users.doc(memberId)))
    const members = []
    for (const person of profiles) {
      const data = person.data()
      if (!data) fail(403, 'A selected member no longer has access.')
      await verifyProperty(person.id, data, propertyId, tx)
      const contact = contacts.find(item => item.id === person.id)
      members.push({ id: person.id, name: profileName(data), role: data.role, houseId: data.role === 'tenant' ? data.houseId : null, unit: contact?.unit || '' })
    }
    tx.create(ref, {
      propertyId, kind, name, viewerKeys: members.map(member => member.houseId ? member.id + ':' + member.houseId : member.id), description: text(body.description, 300), memberIds, members, adminId: uid,
      posting: kind === 'group' && body.posting === 'admin' ? 'admin' : 'all', createdAt: Date.now(), updatedAt: Date.now(), readAt: {},
    })
  })
  return { threadId: ref.id }
}

function mediaFolder(ref, uid) { return 'rent-chat/' + ref.id + '/' + uid }

function cloudSetup() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) fail(503, 'Attachments are unavailable on this installation.')
  cloudinary.config({ cloud_name: CLOUDINARY_CLOUD_NAME, api_key: CLOUDINARY_API_KEY, api_secret: CLOUDINARY_API_SECRET })
  return { cloudName: CLOUDINARY_CLOUD_NAME, apiKey: CLOUDINARY_API_KEY, secret: CLOUDINARY_API_SECRET }
}

async function validateAttachment(raw, ref, uid) {
  if (!raw) return null
  cloudSetup()
  const publicId = text(raw.publicId, 245)
  if (!publicId.startsWith(mediaFolder(ref, uid) + '/') || !mediaTypes.has(raw.resourceType)) fail(400, 'Invalid attachment.')
  let resource
  try { resource = await cloudinary.api.resource(publicId, { resource_type: raw.resourceType, type: 'authenticated' }) }
  catch { fail(400, 'The uploaded attachment could not be verified.') }
  const format = String(resource.format || publicId.split('.').at(-1)).toLowerCase()
  if (!formats.has(format) || resource.bytes > MAX_ATTACHMENT || (raw.voice && !audioFormats.has(format))) fail(400, 'Unsupported attachment format or file size.')
  return { publicId, resourceType: raw.resourceType, format, bytes: resource.bytes || 0, name: text(raw.name, 140) || 'Attachment', voice: Boolean(raw.voice) }
}

async function sendMessage(body, ref, uid, profile) {
  const value = text(body.text, 2500)
  await memberThread(ref, uid, profile)
  const attachment = await validateAttachment(body.attachment, ref, uid)
  const options = Array.isArray(body.poll?.options) ? body.poll.options.map(option => text(option, 80)).filter(Boolean) : []
  const question = text(body.poll?.question, 140)
  if (body.poll && (!question || options.length < 2 || options.length > 6 || new Set(options).size !== options.length)) fail(400, 'Enter a poll question and 2 to 6 distinct options.')
  if (!value && !attachment && !question) fail(400, 'Write a message before sending.')
  const messageId = id(body.messageId)
  if (!messageId) fail(400, 'Message ID is required.')
  const messageRef = ref.collection('messages').doc(messageId)
  const replyId = id(body.replyId)

  await db.runTransaction(async tx => {
    const thread = await memberThread(ref, uid, profile, tx)
    if (thread.posting === 'admin' && thread.adminId !== uid) fail(403, 'Only the group admin can send messages.')
    const existing = await tx.get(messageRef)
    if (existing.exists) {
      if (existing.data().authorId !== uid) fail(409, 'Message ID already in use.')
      return
    }
    const replyMessage = replyId ? (await tx.get(ref.collection('messages').doc(replyId))).data() : null
    if (replyId && !replyMessage) fail(404, 'The original message is no longer available.')
    const recipients = []
    for (const member of thread.members) {
      if (member.id === uid) continue
      const target = (await tx.get(users.doc(member.id))).data()
      if (!target || target.disabled === true) continue
      if (target.role === 'tenant') {
        const home = await tenantHouse(member.id, target, tx)
        if (!home || home.propertyId !== thread.propertyId || member.houseId !== target.houseId) continue
      } else if (!ownerCanAccessProperty(target, thread.propertyId)) continue
      recipients.push(member.id)
    }
    const createdAt = Math.max(Date.now(), (thread.updatedAt || 0) + 1)
    const preview = value || (attachment?.voice ? 'Voice message' : attachment?.name) || question
    const authorName = profileName(profile)
    tx.create(messageRef, {
      authorId: uid, authorName, text: value, createdAt, attachment,
      poll: question ? { question, options, votes: {} } : null,
      reply: replyMessage ? { id: replyId, authorName: replyMessage.authorName, text: text(replyMessage.text || replyMessage.attachment?.name || replyMessage.poll?.question, 160) } : null,
    })
    tx.update(ref, { updatedAt: createdAt, lastMessage: { authorId: uid, text: text(preview, 140), createdAt }, readAt: { ...(thread.readAt || {}), [uid]: createdAt } })
    for (const recipientId of recipients) {
      tx.create(db.collection('notifications').doc(), {
        recipientId, type: 'message_received', title: authorName + ' sent a message',
        message: thread.kind === 'group' ? 'New activity in ' + thread.name : 'Open Messages to reply.',
        read: false, createdAt, metadata: { conversationId: ref.id },
      })
    }
  })
  return { messageId }
}

export default async function messagingHandler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store')
  const { uid } = await requireAuth(req)
  const profile = (await users.doc(uid).get()).data() || {}
  const body = req.body || {}
  if (body.action === 'contacts' || body.action === 'create') {
    const home = profile.role === 'tenant' ? await tenantHouse(uid, profile) : null
    const propertyId = home?.propertyId || (id(body.propertyId) || 'default')
    await verifyProperty(uid, profile, propertyId)
    return res.json(body.action === 'contacts' ? { propertyId, contacts: await availableContacts(uid, profile, propertyId) } : await createThread(body, uid, profile, propertyId))
  }
  if (!id(body.threadId)) fail(400, 'Conversation ID is required.')
  const ref = threads.doc(body.threadId)
  if (body.action === 'send') return res.json(await sendMessage(body, ref, uid, profile))
  const thread = await memberThread(ref, uid, profile)
  if (body.action === 'read') {
    await db.runTransaction(async tx => {
      const current = await memberThread(ref, uid, profile, tx)
      const through = Math.min(Number(body.through) || 0, current.lastMessage?.createdAt || 0)
      if (through > (current.readAt?.[uid] || 0)) tx.update(ref, { readAt: { ...(current.readAt || {}), [uid]: through } })
    })
    return res.json({ ok: true })
  }
  if (body.action === 'prepare-attachment') {
    if (thread.posting === 'admin' && thread.adminId !== uid) fail(403, 'Only the group admin can send messages.')
    const { cloudName, apiKey, secret } = cloudSetup()
    const folder = mediaFolder(ref, uid)
    const timestamp = Math.floor(Date.now() / 1000)
    return res.json({ folder, timestamp, cloudName, apiKey, type: 'authenticated', signature: cloudinary.utils.api_sign_request({ folder, timestamp, type: 'authenticated' }, secret) })
  }
  if (body.action === 'attachment' || body.action === 'vote') {
    if (!id(body.messageId)) fail(400, 'Message ID is required.')
    const messageRef = ref.collection('messages').doc(body.messageId)
    if (body.action === 'attachment') {
      const asset = (await messageRef.get()).data()?.attachment
      if (!asset || !mediaTypes.has(asset.resourceType)) fail(404, 'Attachment not found.')
      cloudSetup()
      return res.json({ url: cloudinary.utils.private_download_url(asset.publicId, asset.resourceType === 'raw' ? '' : asset.format, {
        type: 'authenticated', resource_type: asset.resourceType, expires_at: Math.floor(Date.now() / 1000) + 300,
      }) })
    }
    await db.runTransaction(async tx => {
      await memberThread(ref, uid, profile, tx)
      const message = (await tx.get(messageRef)).data()
      const option = body.option
      if (!message?.poll || !Number.isInteger(option) || option < 0 || option >= message.poll.options.length) fail(400, 'Choose an option from this poll.')
      tx.update(messageRef, { 'poll.votes': { ...message.poll.votes, [uid]: option } })
    })
    return res.json({ ok: true })
  }
  fail(400, 'Unsupported messaging action.')
}
