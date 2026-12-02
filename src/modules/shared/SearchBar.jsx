import { useEffect, useId, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { listHouses } from '../../services/houseService'

const MODES = [
  ['all', 'All'],
  ['tenant', 'Tenant'],
  ['ebNumber', 'EB number'],
  ['door', 'Door number'],
  ['govtDoor', 'Government door'],
  ['phone', 'Phone'],
  ['house', 'House'],
]

export default function SearchBar({ onSelectHouse }) {
  const [houses, setHouses] = useState([])
  const [term, setTerm] = useState('')
  const [mode, setMode] = useState('all')
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const fieldRef = useRef(null)
  const id = useId()

  useEffect(() => {
    let active = true
    listHouses().then((rows) => { if (active) setHouses(rows) }).catch(() => {})
    return () => { active = false }
  }, [])

  useEffect(() => {
    function handleClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const handleKey = event => {
      if (event.key === 'Escape') setOpen(false)
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && fieldRef.current?.offsetParent) {
        event.preventDefault()
        fieldRef.current.focus()
      }
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  const normalize = (value) => String(value ?? '').toLowerCase().trim()
  const q = normalize(term)
  const matchers = {
    tenant: (h) => `${h.tenantName || ''} ${h.tenantPhone || ''}`,
    ebNumber: (h) => h.ebNumber,
    door: (h) => `${h.internalDoorNumber || ''} ${h.id || ''}`,
    govtDoor: (h) => h.govtDoorNumber,
    phone: (h) => h.tenantPhone,
    house: (h) => `${h.internalDoorNumber || ''} ${h.govtDoorNumber || ''} ${h.ebNumber || ''} ${h.id || ''}`,
  }
  const results = q
    ? houses.filter((h) => mode === 'all' ? Object.values(matchers).some(fn => normalize(fn(h)).includes(q)) : normalize(matchers[mode](h)).includes(q)).slice(0, 10)
    : []

  function select(house) {
    onSelectHouse(house.id)
    setTerm('')
    setOpen(false)
  }

  return (
    <div ref={wrapRef} className="rm-workspace-search">
      <label htmlFor={id} className="sr-only">Search your workspace</label>
      <Search size={16} className="rm-workspace-search-icon" aria-hidden="true" />
      <input
        id={id} ref={fieldRef} value={term} placeholder="Search your workspace"
        onChange={event => { setTerm(event.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        onKeyDown={event => { if (event.key === 'Enter' && results.length === 1) select(results[0]) }}
        aria-expanded={open} aria-controls={id + '-results'} role="combobox"
      />
      <kbd aria-hidden="true">Ctrl K</kbd>
      {open && (
        <div id={id + '-results'} className="rm-workspace-search-results">
          <label className="flex items-center justify-between gap-2 p-2 text-xs text-ink-soft">
            Search field
            <select value={mode} onChange={event => setMode(event.target.value)}>
              {MODES.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
          <div role="listbox" aria-label="Matching houses">
          {!results.length && q && <p className="px-3 py-2 text-xs text-ink-soft">No matching houses.</p>}
          {results.map((h) => (
            <button
              key={h.id}
              role="option"
              aria-selected="false"
              onClick={() => select(h)}
              className="w-full text-left px-3 py-2.5 text-sm hover:bg-paper flex items-center justify-between gap-3"
            >
              <span className="min-w-0"><span className="text-ink font-medium block truncate">{h.tenantName || 'Vacant'} · {h.internalDoorNumber || h.id}</span><span className="text-xs text-ink-soft block truncate">EB {h.ebNumber || '—'} · Govt {h.govtDoorNumber || '—'}</span></span>
              <span className="text-xs text-ink-soft shrink-0">{h.status}</span>
            </button>
          ))}
          </div>
        </div>
      )}
    </div>
  )
}
