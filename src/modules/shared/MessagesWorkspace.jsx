import React, { useEffect, useRef, useState } from 'react'
import { Archive, ArrowLeft, AudioLines, Check, CheckCheck, FileText, MessageCircle, Mic, MoreHorizontal, Paperclip, Pin, Plus, Reply, Search, Send, Square, Star, Users, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { getActivePropertyId } from '../../services/configService'
import { messaging, uploadConversationFile, watchConversations, watchConversationMessages } from '../../services/messagingService'
import { ProfileAvatar } from './AccountProfile'
import { useToast } from './ui/Toast'
import './messages.css'

const personFor = (item, uid) => item.kind === 'group' ? { name: item.name } : item.members.find(member => member.id !== uid) || { name: 'Conversation' }
const unread = (item, uid) => item.lastMessage && item.lastMessage.authorId !== uid && item.lastMessage.createdAt > (item.readAt?.[uid] || 0)
const clock = value => value ? new Date(value).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : ''
const storageKey = uid => 'rm_conversations_' + uid

function Avatar({ thread, person }) {
  return thread?.kind === 'group' ? <span className="rm-surface-avatar"><Users size={20} /></span> : <ProfileAvatar user={person} />
}

function Popup({ title, close, children }) {
  const dialog = useRef(null)
  useEffect(() => {
    const current = dialog.current
    current.showModal()
    return () => current.close()
  }, [])
  return <dialog ref={dialog} className="rm-message-dialog" onCancel={event => { event.preventDefault(); close() }}>
    <header className="rm-message-header"><h2>{title}</h2><button className="rm-surface-icon" type="button" aria-label="Close" onClick={close}><X size={20} /></button></header>
    {children}
  </dialog>
}

export default function MessagesWorkspace({ user, threadId, tenantPropertyId }) {
  const owner = user.role !== 'tenant'
  const propertyId = owner ? getActivePropertyId() || 'default' : tenantPropertyId
  const base = (owner ? '/owner' : '/tenant') + '/messages'
  const navigate = useNavigate()
  const [threads, setThreads] = useState(null)
  const [issue, setIssue] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [create, setCreate] = useState(false)
  const [prefs, setPrefs] = useState(() => { try { return JSON.parse(localStorage.getItem(storageKey(user.uid)) || '{}') } catch { return {} } })
  useEffect(() => {
    if (!propertyId) return
    setIssue('')
    setThreads(null)
    return watchConversations(user.uid, propertyId, setThreads, () => setIssue('Could not load conversations.'), owner ? null : user.houseId)
  }, [owner, propertyId, user.uid, user.houseId, attempt])

  const totalUnread = (threads || []).filter(item => !prefs[item.id]?.archived && unread(item, user.uid)).length
  const shown = (threads || []).filter(item => {
    if (Boolean(prefs[item.id]?.archived) !== (filter === 'archived') || filter === 'groups' && item.kind !== 'group' || filter === 'unread' && !unread(item, user.uid)) return false
    const person = personFor(item, user.uid)
    return [person.name, person.unit, item.lastMessage?.text].filter(Boolean).join(' ').toLowerCase().includes(search.trim().toLowerCase())
  })
  const thread = threads?.find(item => item.id === threadId)
  function update(id, value) {
    const next = { ...prefs, [id]: { ...prefs[id], ...value } }
    setPrefs(next)
    try { localStorage.setItem(storageKey(user.uid), JSON.stringify(next)) } catch {}
    window.dispatchEvent(new Event('rm:notification-preferences'))
  }
  return <section className="rm-messaging" data-open={Boolean(threadId)}>
    <aside className="rm-messages-inbox">
      <header className="rm-message-header"><h1>Messages</h1><button className="rm-surface-icon" type="button" aria-label="New conversation" disabled={!propertyId} onClick={() => setCreate(true)}><Plus size={22} /></button></header>
      <p>Good conversations. Better homes.</p>
      <label className="rm-surface-field">Search conversations<input type="search" placeholder="People, units or messages" value={search} onChange={event => setSearch(event.target.value)} /></label>
      <div className="rm-surface-tabs">{[['all', 'All'], ['unread', 'Unread · ' + totalUnread], ['groups', 'Groups']].map(([key, label]) => <button key={key} aria-pressed={filter === key} type="button" onClick={() => setFilter(key)}>{label}</button>)}</div>
      <button className="rm-chat-action" aria-pressed={filter === 'archived'} type="button" onClick={() => setFilter(filter === 'archived' ? 'all' : 'archived')}><Archive size={17} /> Archived <span className="ml-auto">{(threads || []).filter(item => prefs[item.id]?.archived).length}</span></button>
      {issue && <p role="alert">{issue} <button className="ov-link" onClick={() => setAttempt(value => value + 1)}>Retry</button></p>}
      {!propertyId && <p>Messaging becomes available when your home is linked.</p>}
      {!threads && propertyId && !issue && <p role="status">Loading conversations…</p>}
      {threads && !shown.length && <p>{threads.length ? 'No conversations match this view.' : 'Start a conversation with someone linked to your property.'}</p>}
      {[true, false].map(pinned => {
        const group = shown.filter(item => Boolean(prefs[item.id]?.pinned) === pinned)
        return group.length > 0 && <div className="rm-message-list" key={String(pinned)}><h2>{pinned ? 'Pinned' : 'All conversations'}</h2>{group.map(item => {
          const person = personFor(item, user.uid)
          return <Link key={item.id} to={base + '/' + item.id} className="rm-message-contact" aria-current={threadId === item.id ? 'page' : undefined}><Avatar thread={item} person={person} /><span><strong>{person.name}</strong><small>{person.unit && person.unit + ' · '}{item.lastMessage?.text || 'No messages yet'}</small></span><small>{clock(item.updatedAt)}{unread(item, user.uid) && <i aria-label="Unread" />}</small></Link>
        })}</div>
      })}
    </aside>
    {thread ? <Conversation key={thread.id} thread={thread} uid={user.uid} base={base} prefs={prefs[thread.id] || {}} update={value => update(thread.id, value)} />
      : <div className="rm-message-empty"><MessageCircle size={32} /><p>{threadId && (threads || issue) ? 'Conversation unavailable.' : 'Select a conversation'}</p>{threadId && <Link className="ov-link" to={base}>Back to messages</Link>}</div>}
    {create && <NewConversation owner={owner} propertyId={propertyId} close={() => setCreate(false)} open={id => { setCreate(false); navigate(base + '/' + id) }} />}
  </section>
}

function NewConversation({ owner, propertyId, close, open }) {
  const [people, setPeople] = useState(null)
  const [issue, setIssue] = useState('')
  const [search, setSearch] = useState('')
  const [group, setGroup] = useState(false)
  const [selected, setSelected] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [posting, setPosting] = useState('all')
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    let current = true
    messaging('contacts', { propertyId }).then(result => { if (current) setPeople(result.contacts) }).catch(error => { if (current) setIssue(error.message) })
    return () => { current = false }
  }, [propertyId])
  async function create(memberIds) {
    if (busy) return
    setBusy(true)
    setIssue('')
    try {
      const value = await messaging('create', { propertyId, kind: group ? 'group' : 'direct', memberIds, name, description, posting })
      open(value.threadId)
    } catch (error) { setIssue(error.message); setBusy(false) }
  }
  const visible = people?.filter(person => (person.name + ' ' + (person.unit || '')).toLowerCase().includes(search.trim().toLowerCase()))
  return <Popup title={group ? 'Create property group' : 'New conversation'} close={close}>
    <form className="rm-surface-stack" onSubmit={event => { event.preventDefault(); if (group && selected.length) void create(selected) }}>
      {group && <><label className="rm-surface-field">Group name<input value={name} required maxLength={80} onChange={event => setName(event.target.value)} /></label><label className="rm-surface-field">Description<textarea value={description} maxLength={300} onChange={event => setDescription(event.target.value)} /></label></>}
      <label className="rm-surface-field">Search people<input type="search" placeholder="Name or unit" value={search} onChange={event => setSearch(event.target.value)} /></label>
      {owner && !group && <><button className="rm-surface-row" type="button" onClick={() => setGroup(true)}><Users size={20} /><span>Create a property group</span></button><Link className="rm-surface-row" to="/owner/houses" state={{ assign: true }}>Invite a tenant</Link></>}
      <p className="rm-surface-label">{group ? 'Members · ' + selected.length + ' selected' : 'People linked to this property'}</p>
      {issue && <p role="alert">{issue}</p>}{!people && !issue && <p>Loading people…</p>}{visible?.length === 0 && <p>No matching contacts.</p>}
      {visible?.map(person => <button key={person.id} className="rm-message-contact" aria-pressed={group ? selected.includes(person.id) : undefined} type="button" disabled={busy} onClick={() => group ? setSelected(values => values.includes(person.id) ? values.filter(value => value !== person.id) : [...values, person.id]) : create([person.id])}><ProfileAvatar user={person} /><span><strong>{person.name}</strong><small>{person.unit || 'Property team'}</small></span>{selected.includes(person.id) && <Check size={18} />}</button>)}
      {group && <><label className="rm-surface-field">Who can send messages?<select value={posting} onChange={event => setPosting(event.target.value)}><option value="all">All members</option><option value="admin">Group admin only</option></select></label><button className="rm-surface-primary" disabled={busy || !selected.length || !name.trim()}>Create group</button><button className="rm-surface-secondary" type="button" onClick={() => setGroup(false)}>Back to contacts</button></>}
    </form>
  </Popup>
}

function Conversation({ thread, uid, base, prefs, update }) {
  const { showToast } = useToast()
  const error = problem => showToast({ message: problem.message, type: 'error' })
  const [items, setItems] = useState(null)
  const [count, setCount] = useState(60)
  const [issue, setIssue] = useState('')
  const [draft, setDraft] = useState('')
  const [reply, setReply] = useState(null)
  const [file, setFile] = useState(null)
  const [sending, setSending] = useState(false)
  const [panel, setPanel] = useState('')
  const [search, setSearch] = useState('')
  const [kind, setKind] = useState('messages')
  const [playing, setPlaying] = useState(null)
  const [recording, setRecording] = useState(false)
  const recorder = useRef(null)
  const alive = useRef(true)
  const history = useRef(null)
  const lastMessageId = useRef(null)
  const requestingMic = useRef(false)
  const read = useRef(0)
  const submissionId = useRef(null)
  const person = personFor(thread, uid)
  const canSend = thread.posting !== 'admin' || thread.adminId === uid
  const stars = prefs.starred || []

  useEffect(() => watchConversationMessages(thread.id, count, setItems, () => setIssue('Could not load messages.')), [thread.id, count])
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      if (recorder.current?.state === 'recording') recorder.current.stop()
      recorder.current?.stream.getTracks().forEach(track => track.stop())
    }
  }, [])
  const latest = items?.at(-1)
  useEffect(() => {
    if (!latest) return
    if (history.current && lastMessageId.current !== latest.id) {
      history.current.scrollTop = history.current.scrollHeight
      lastMessageId.current = latest.id
    }
    if (latest.authorId === uid || latest.createdAt <= Math.max(read.current, thread.readAt?.[uid] || 0)) return
    read.current = latest.createdAt
    void messaging('read', { threadId: thread.id, through: latest.createdAt }).catch(() => { read.current = 0 })
  }, [latest, uid, thread.id, thread.readAt])

  async function send(event, poll) {
    event.preventDefault()
    if (!canSend || sending || (!draft.trim() && !file && !poll)) return
    setSending(true)
    submissionId.current ||= crypto.randomUUID()
    try {
      const asset = file?.asset || (file ? await uploadConversationFile(thread.id, file.blob, file.voice) : null)
      if (file && !file.asset) setFile({ ...file, asset })
      await messaging('send', { threadId: thread.id, messageId: submissionId.current, text: draft, replyId: reply?.id, attachment: asset, poll })
      submissionId.current = null
      setDraft(''); setReply(null); setFile(null); setPanel('')
    } catch (problem) { error(problem) }
    finally { setSending(false) }
  }

  function attach(blob, voice = false) {
    if (!blob) return
    submissionId.current = null
    setFile({ blob, voice })
    setPanel('')
  }

  async function record() {
    if (requestingMic.current) return
    if (recording) return recorder.current?.stop()
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return error(new Error('Voice recording is unavailable in this browser.'))
    requestingMic.current = true
    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!alive.current) { stream.getTracks().forEach(track => track.stop()); return }
      const device = new MediaRecorder(stream)
      const chunks = []
      recorder.current = device
      device.ondataavailable = event => { if (event.data.size) chunks.push(event.data) }
      device.onstop = () => {
        stream.getTracks().forEach(track => track.stop())
        if (!alive.current) return
        setRecording(false)
        const type = device.mimeType || 'audio/webm'
        const extension = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm'
        if (chunks.length) attach(new File(chunks, 'voice-message.' + extension, { type }), true)
      }
      device.start()
      setRecording(true)
    } catch (problem) {
      stream?.getTracks().forEach(track => track.stop())
      if (alive.current) error(problem)
    } finally {
      requestingMic.current = false
    }
  }

  async function view(item) {
    const popup = item.attachment.voice ? null : window.open('about:blank', '_blank')
    if (popup) popup.opener = null
    try {
      const { url } = await messaging('attachment', { threadId: thread.id, messageId: item.id })
      if (item.attachment.voice) setPlaying({ id: item.id, url })
      else if (popup) popup.location.replace(url)
      else error(new Error('Allow pop-ups to open attachments.'))
    } catch (problem) { popup?.close(); error(problem) }
  }

  function jump(id) {
    setPanel('')
    requestAnimationFrame(() => {
      const log = history.current
      const message = document.getElementById('rm-chat-' + id)
      if (!log || !message) return
      const top = message.getBoundingClientRect().top - log.getBoundingClientRect().top
      log.scrollTop += top - (log.clientHeight - message.offsetHeight) / 2
    })
  }

  const results = (items || []).filter(item => panel === 'starred' ? stars.includes(item.id) : panel === 'media' ? Boolean(item.attachment) :
    (kind === 'messages' || (kind === 'documents' ? item.attachment?.format === 'pdf' : item.attachment && item.attachment.format !== 'pdf')) &&
    [item.authorName, item.text, item.attachment?.name, item.poll?.question].filter(Boolean).join(' ').toLowerCase().includes(search.trim().toLowerCase()))
  const info = <div className="rm-surface-stack">
    <section className="rm-profile-summary"><Avatar thread={thread} person={person} /><strong>{person.name}</strong><small>{person.unit || thread.description || (thread.kind === 'group' ? thread.members.length + ' members' : 'Property conversation')}</small></section>
    {thread.kind === 'group' && <div className="rm-surface-info">{thread.members.map(member => member.name).join(', ')}</div>}
    {[[Search, 'Search', () => setPanel('search')], [FileText, 'Media & documents', () => setPanel('media')], [Star, 'Starred messages', () => setPanel('starred')], [Pin, prefs.pinned ? 'Unpin conversation' : 'Pin conversation', () => update({ pinned: !prefs.pinned })], [Archive, prefs.archived ? 'Unarchive conversation' : 'Archive conversation', () => update({ archived: !prefs.archived })], [MessageCircle, prefs.muted ? 'Unmute notifications' : 'Mute notifications', () => update({ muted: !prefs.muted })]].map(([Icon, label, action]) => <button className="rm-surface-row" key={label} type="button" onClick={action}><Icon size={18} /><span>{label}</span></button>)}
  </div>

  return <div className="rm-message-pane">
    <div className="rm-chat">
      <header className="rm-message-header rm-chat-header"><Link className="rm-surface-icon" to={base} aria-label="Back to conversations"><ArrowLeft size={20} /></Link><Avatar thread={thread} person={person} /><span><strong>{person.name}</strong><small>{thread.kind === 'group' ? 'Property group · ' + thread.members.length + ' members' : person.unit || 'Property conversation'}</small></span><button className="rm-surface-icon ml-auto" type="button" aria-label="Search messages" onClick={() => setPanel('search')}><Search size={18} /></button><button className="rm-surface-icon" type="button" aria-label="Conversation details" onClick={() => setPanel('details')}><MoreHorizontal size={20} /></button></header>
      <div ref={history} className="rm-chat-history">
        {person.unit && <p className="rm-surface-info">Unit {person.unit}</p>}
        {issue && <p role="alert">{issue}</p>}{!items && !issue && <p role="status">Loading messages…</p>}{items?.length === 0 && <p>Start the conversation with a message.</p>}
        {items?.length >= count && <button className="ov-link" type="button" onClick={() => setCount(value => value + 60)}>Load older messages</button>}
        {items?.map(item => {
          const mine = item.authorId === uid
          const seen = mine && thread.memberIds.filter(id => id !== uid).every(id => (thread.readAt?.[id] || 0) >= item.createdAt)
          return <article className="rm-chat-bubble" data-mine={mine} id={'rm-chat-' + item.id} key={item.id}>
            {thread.kind === 'group' && <small>{mine ? 'You' : item.authorName}</small>}
            {item.reply && <button className="rm-chat-file" type="button" onClick={() => jump(item.reply.id)}><span><strong>{item.reply.authorName}</strong><small>{item.reply.text}</small></span></button>}
            {item.text && <p>{item.text}</p>}
            {item.attachment && (playing?.id === item.id ? <audio autoPlay controls src={playing.url} aria-label="Voice message" /> : <button className="rm-chat-file" type="button" onClick={() => view(item)}>{item.attachment.voice ? <AudioLines size={20} /> : <FileText size={20} />}<span><strong>{item.attachment.name}</strong><small>{item.attachment.voice ? 'Play voice message' : Math.ceil(item.attachment.bytes / 1024) + ' KB · Open attachment'}</small></span></button>)}
            {item.poll && <div className="rm-chat-poll"><strong>{item.poll.question}</strong>{item.poll.options.map((option, index) => <button type="button" key={option} aria-pressed={item.poll.votes?.[uid] === index} onClick={() => messaging('vote', { threadId: thread.id, messageId: item.id, option: index }).catch(error)}>{option}<span>{Object.values(item.poll.votes || {}).filter(vote => vote === index).length}</span></button>)}</div>}
            <footer>{canSend && <button type="button" aria-label="Reply to message" onClick={() => { submissionId.current = null; setReply(item) }}><Reply size={16} /></button>}<button type="button" aria-label={stars.includes(item.id) ? 'Unstar message' : 'Star message'} onClick={() => update({ starred: stars.includes(item.id) ? stars.filter(id => id !== item.id) : [...stars, item.id] })}><Star size={15} fill={stars.includes(item.id) ? 'currentColor' : 'none'} /></button><time>{clock(item.createdAt)}</time>{mine && <span aria-label={seen ? 'Read' : 'Sent'} title={seen ? 'Read' : 'Sent'}>{seen ? <CheckCheck size={16} /> : <Check size={16} />}</span>}</footer>
          </article>
        })}

      </div>
      {canSend ? <form className="rm-chat-composer" onSubmit={send}>
        {reply && <div className="rm-chat-draft">Replying to {reply.authorName}<button aria-label="Cancel reply" type="button" onClick={() => { submissionId.current = null; setReply(null) }}><X size={16} /></button></div>}
        {file && <div className="rm-chat-draft">{file.blob.name}<button aria-label="Remove attachment" type="button" onClick={() => { submissionId.current = null; setFile(null) }}><X size={16} /></button></div>}
        <div className="rm-chat-inputs"><button className="rm-surface-icon" type="button" aria-label="Add to message" disabled={sending || recording} onClick={() => setPanel('attach')}><Plus size={22} /></button><textarea aria-label="Message" rows={1} placeholder={recording ? 'Recording voice message…' : 'Message…'} maxLength={2500} value={draft} disabled={sending || recording} onChange={event => { submissionId.current = null; setDraft(event.target.value) }} /><button className="rm-surface-icon" type="button" aria-label={recording ? 'Stop recording' : 'Record voice message'} disabled={sending} onClick={record}>{recording ? <Square size={18} /> : <Mic size={18} />}</button><button className="rm-chat-send" type="submit" aria-label="Send message" disabled={sending || recording || (!draft.trim() && !file)}><Send size={18} /></button></div>
      </form> : <p className="rm-chat-draft">Only the group admin can send messages.</p>}
    </div>
    <aside className="rm-chat-context"><h2>{thread.kind === 'group' ? 'Group details' : 'Contact details'}</h2>{info}</aside>
    {panel === 'details' && <Popup title="Conversation details" close={() => setPanel('')}>{info}</Popup>}
    {panel === 'attach' && <Popup title="Share something useful" close={() => setPanel('')}><div className="rm-surface-stack"><label className="rm-surface-row relative"><Paperclip size={20} /><span><strong>Photos and documents</strong><small>Images or PDF up to 10 MB</small></span><input aria-label="Choose photo or document" className="absolute inset-0 opacity-0 cursor-pointer" type="file" accept="image/jpeg,image/png,image/webp,image/heic,application/pdf" onChange={event => attach(event.target.files?.[0])} /></label>{thread.kind === 'group' && <button className="rm-surface-secondary" type="button" onClick={() => setPanel('poll')}>Create a poll</button>}</div></Popup>}
    {panel === 'poll' && <Popup title="Create a poll" close={() => setPanel('')}><PollForm send={send} busy={sending} /></Popup>}
    {['search', 'starred', 'media'].includes(panel) && <Popup title={panel === 'search' ? 'Search messages' : panel === 'starred' ? 'Starred messages' : 'Media & documents'} close={() => setPanel('')}><div className="rm-surface-stack">
      {panel === 'search' && <><label className="rm-surface-field">Search in {person.name}<input type="search" value={search} onChange={event => setSearch(event.target.value)} /></label><div className="rm-surface-tabs">{['messages', 'media', 'documents'].map(value => <button key={value} type="button" className="capitalize" aria-pressed={kind === value} onClick={() => setKind(value)}>{value}</button>)}</div></>}
      <p className="rm-surface-label">{results.length} results in loaded messages</p>{[...results].reverse().map(item => <button key={item.id} className="rm-surface-row" type="button" onClick={() => jump(item.id)}><span><strong>{item.authorName}</strong><small>{item.text || item.attachment?.name || item.poll?.question}</small></span></button>)}
      {items?.length >= count && <button className="rm-surface-secondary" type="button" onClick={() => setCount(value => value + 60)}>Include older messages</button>}
    </div></Popup>}
  </div>
}

function PollForm({ send, busy }) {
  const [question, setQuestion] = useState('')
  const [options, setOptions] = useState(['', ''])
  return <form className="rm-surface-stack" onSubmit={event => send(event, { question, options })}><label className="rm-surface-field">Question<input required maxLength={140} value={question} onChange={event => setQuestion(event.target.value)} /></label>{options.map((value, index) => <label className="rm-surface-field" key={index}>Option {index + 1}<input required maxLength={80} value={value} onChange={event => { const next = event.target.value; setOptions(previous => previous.map((option, i) => i === index ? next : option)) }} /></label>)}{options.length < 6 && <button className="rm-surface-secondary" type="button" onClick={() => setOptions(values => [...values, ''])}>Add option</button>}<button className="rm-surface-primary" disabled={busy}>Send poll</button></form>
}
