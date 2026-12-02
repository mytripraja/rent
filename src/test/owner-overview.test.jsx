import React from 'react'
import { expect, it, vi } from 'vitest'
import { render, screen, within, fireEvent } from '@testing-library/react'
import OwnerHome from '../modules/owner/OwnerHome'
import { currentMonthStr } from '../services/rentService'

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: { name: 'Test Owner' } }) }))
vi.mock('../services/firebase', () => ({ db: {} }))
vi.mock('firebase/firestore', () => ({ collection: vi.fn(), getDocs: async () => ({ docs: [] }) }))
vi.mock('../services/houseService', () => ({ listHouses: async () => [{id:'A', status:'occupied', rentAmount:4800}] }))
vi.mock('../services/rentService', () => ({
  currentMonthStr: () => { const date = new Date(); return date.getFullYear() + '-' + String(date.getMonth()+1).padStart(2,'0') },
  listRentHistory: async () => [{ month: currentMonthStr(), amount: 1000, status:'approved' }, { month: currentMonthStr(), amount: 500, status:'waiting_approval' }]
}))
vi.mock('../services/noticeService', () => ({ listActiveNoticesForHouses: async () => [] }))
vi.mock('../services/complaintService', () => ({ listAllComplaints: async () => [] }))

it('renders the signed-in owner design with ledger data and opens the real payment workflow', async () => {
  const navigate = vi.fn()
  render(<OwnerHome onNavigate={navigate}/>)
  for (const [label,value] of [['Expected rent','₹4,800'],['Rent received','₹1,000'],['Outstanding rent','₹3,800']]) {
    const labelNode = await screen.findByText(label)
    expect(within(labelNode.closest('section')).getByText(value)).toBeVisible()
  }
  fireEvent.click(screen.getByRole('button',{name:'Add payment'}))
  expect(navigate).toHaveBeenCalledWith('manualEntry', { month: currentMonthStr() })
})
