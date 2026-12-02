import React from 'react'
import { Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useNotificationInbox } from '../Notifications'

export default function NotificationBell() {
  const { rows } = useNotificationInbox()
  const unread = rows.filter(item => !item.read).length
  return <Link className="relative rm-surface-icon" to="/notifications" aria-label={unread ? 'Notifications, ' + unread + ' unread' : 'Notifications'}>
    <Bell size={20} aria-hidden="true" />
    {unread > 0 && <span className="absolute top-0 right-0 bg-brand text-white rounded-full min-w-4 px-1 text-[10px] font-bold" aria-hidden="true">{Math.min(unread, 99)}</span>}
  </Link>
}
