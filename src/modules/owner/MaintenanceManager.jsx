import { useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { listAllRequests, updateRequestStatus, resolveRequest } from '../../services/maintenanceService'
import { listHouses } from '../../services/houseService'
import { motion } from 'framer-motion'
import { Wrench, ChevronDown, ChevronUp, CheckCircle, Clock } from 'lucide-react'
import { hapticLight } from '../../utils/haptics'

export default function MaintenanceManager() {
  const [requests, setRequests] = useState([])
  const [units, setUnits] = useState({})
  const [search, setSearch] = useState('')
  const [error, setError] = useState(false)
  const [filter, setFilter] = useState('all')
  const { state } = useLocation()
  const [expanded, setExpanded] = useState(state?.requestId || null)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    setError(false)
    try {
      const houses = await listHouses()
      const data = await listAllRequests('all', houses.map(house => house.id))
      setUnits(Object.fromEntries(houses.map(house => [house.id, house])))
      setRequests(data)
    } catch {
      setError(true)
    }
  }

  const filtered = requests.filter(request => (filter === 'all' || request.status === filter)
    && [request.description, request.tenantName, request.id, units[request.houseId]?.internalDoorNumber]
      .some(value => String(value || '').toLowerCase().includes(search.trim().toLowerCase())))

  return (
    <div>
      <h1 className="rm-workspace-heading">Maintenance</h1>
      <p className="rm-workspace-subtitle mb-3">{requests.length} requests</p>
      <input type="search" className="w-full max-w-md mb-3" aria-label="Search maintenance requests" placeholder="House, tenant or request number" value={search} onChange={event => setSearch(event.target.value)} />
      {error && <p role="alert">Couldn’t load maintenance. <button className="ov-link" onClick={load}>Retry</button></p>}
      
      <div className="flex flex-wrap gap-2 mb-4">
        {['all', 'open', 'in_progress', 'resolved'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="rm-filter" aria-pressed={filter === f}
          >
            {({ all: 'All', open: 'Open', in_progress: 'In progress', resolved: 'Completed' })[f]} {f === 'all' ? requests.length : requests.filter(request => request.status === f).length}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map(req => (
          <div key={req.id} className="relative overflow-hidden rounded-lg">
            <div className="absolute inset-y-0 right-0 flex items-center px-4 bg-emerald-100 text-emerald-800 text-xs font-semibold" aria-hidden="true">→ Start work</div>
            <motion.div layout drag={req.status === 'open' ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.15} onDragEnd={async (_event, info) => { if (req.status === 'open' && info.offset.x > 140) { hapticLight(); await updateRequestStatus(req.id, { status: 'in_progress' }); await load() } }} key={req.id} className="relative z-10 bg-paper-raised p-4 rounded-lg shadow-sm border border-ink/5">
            <button type="button" className="flex w-full text-left justify-between items-center cursor-pointer"
              onClick={() => setExpanded(expanded === req.id ? null : req.id)}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cover/10 rounded-full text-cover">
                  <Wrench size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-ink">{req.description || req.category || 'Maintenance request'}</h3>
                  <p className="text-sm text-ink-soft">{[units[req.houseId]?.internalDoorNumber, req.tenantName, req.status?.replaceAll('_', ' ')].filter(Boolean).join(' · ')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2 py-1 rounded-full font-mono ${
                  req.priority === 'urgent' ? 'bg-stamp-red/20 text-stamp-red' :
                  req.priority === 'high' ? 'bg-stamp-amber/20 text-stamp-amber' :
                  'bg-ink/10 text-ink'
                }`}>
                  {req.priority}
                </span>
                {expanded === req.id ? <ChevronUp size={20} className="text-ink-soft" /> : <ChevronDown size={20} className="text-ink-soft" />}
              </div>
            </button>

            {expanded === req.id && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 pt-4 border-t border-ink/10">
                <p className="text-ink text-sm mb-4">{req.description}</p>
                
                {req.photos && req.photos.length > 0 && (
                  <div className="flex gap-2 mb-4 overflow-x-auto">
                    {req.photos.map((p, i) => (
                      <img key={i} src={p.url} alt="Maintenance" className="h-20 w-20 object-cover rounded-md border border-ink/10" />
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  {req.status === 'open' && (
                    <button 
                      onClick={() => {
                        updateRequestStatus(req.id, { status: 'in_progress' }).then(load)
                      }}
                      className="flex-1 bg-brass text-paper py-2 rounded-md flex items-center justify-center gap-2"
                    >
                      <Clock size={16} /> Mark In Progress
                    </button>
                  )}
                  {req.status !== 'resolved' && (
                    <button 
                      onClick={() => {
                        resolveRequest(req.id).then(load)
                      }}
                      className="flex-1 bg-stamp-green text-paper py-2 rounded-md flex items-center justify-center gap-2"
                    >
                      <CheckCircle size={16} /> Resolve
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
          </div>
        ))}
        
        {filtered.length === 0 && (
          <p className="text-center text-ink-soft py-8">No requests found.</p>
        )}
      </div>
    </div>
  )
}
