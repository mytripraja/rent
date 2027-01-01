import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function OwnerSettings({ admin, onAccountSettings }) {
  const navigate = useNavigate()
  const groups = [
    { title: 'Profile & property', links: [
      ['Admin profile', 'Your owner profile', 'profile'],
      ['Property details', 'Apartment names and addresses', 'apartmentOps'],
      ['House settings', 'Units, room details and occupancy', 'setup'],
    ] },
    { title: 'Rent & billing', links: [
      ['Rent configuration', 'Rent amounts and effective periods', 'rentRevision'],
      ['Payment configuration', 'UPI, cash receivers and rent tracking', 'settings'],
      ['Water settings', 'Building bills and allocations', '/owner/water-bill/create'],
      ['Electricity settings', 'Meter readings and billing modes', '/owner/eb-bill/create'],
    ] },
    { title: 'Preferences & access', links: [
      ['Notifications and appearance', 'Notification, language and display preferences', 'account'],
      ['Roles & tenant access', 'Manage account access', admin ? 'owners' : '/owner/tenants'],
      ['Security', 'Account and device protection', 'security'],
      ...(admin ? [['API Access & Monitor','Manage API keys, scopes and requests','apiAccess']] : []),
    ] },
    { title: 'Data administration', links: [
      ['Exports & backup', 'Property backups', 'dataBackup'],
      ['Audit history', 'Review changes in this workspace', 'activity'],
      ...(admin ? [['New Year Rent Reset','Archive rent history before January 2027','rentArchive']] : []),
    ] },
  ]

  function open(target) {
    if (target === 'account') return onAccountSettings()
    navigate(target.startsWith('/') ? target : '/owner/more?tool=' + target)
  }

  return <div className="space-y-4">
    <header><h1 className="rm-workspace-heading">Settings</h1><p className="rm-workspace-subtitle">Manage property operations and account preferences</p></header>
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map(({ title, links }) => <section className="rm-workspace-card space-y-3" key={title}>
        <h2 className="font-semibold">{title}</h2>
        {links.map(([label, description, target]) => <button type="button" className="tenant-home-row" key={label} onClick={() => open(target)}>
          <span><strong>{label}</strong><small>{description}</small></span><ChevronRight size={16} />
        </button>)}
      </section>)}
    </div>
  </div>
}

