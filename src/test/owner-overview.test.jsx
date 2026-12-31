import React from 'react'
import { expect, it, vi } from 'vitest'
import { render, screen, within, fireEvent } from '@testing-library/react'
import OwnerHome from '../modules/owner/OwnerHome'
import { summarizeOwnerRent } from '../services/ownerRentLedger'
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
vi.mock('../services/configService', () => ({ getActivePropertyId: () => 'test-property' }))
vi.mock('../services/maintenanceService', () => ({ listAllRequests: async () => [] }))
vi.mock('../services/waterBillService', () => ({ listWaterBillCycles: async () => [], listWaterPaymentsForHouse: async () => [] }))
vi.mock('../services/ebBillService', () => ({ listEbBillCycles: async () => [], listEbPaymentsForHouse: async () => [] }))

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

it('reconciles partial and pending payments by house without offsetting another house’s balance', () => {
  const month = currentMonthStr()
  const rows = [
    { id: 'A', status: 'occupied', rentAmount: 5000, history: [], payments: [
      { month, status: 'approved', amount: 2000 },
      { month, status: 'approved', amount: 4000 },
    ] },
    { id: 'B', status: 'occupied', rentAmount: 4000, history: [], payments: [
      { month, status: 'approved', amount: 1000 },
      { month, status: 'waiting_approval', amount: 1500 },
      { month, status: 'rejected', amount: 4000 },
    ] },
    { id: 'C', status: 'vacant', rentAmount: 6000, history: [], payments: [] },
  ]
  const totals = summarizeOwnerRent(rows, month)
  expect(totals).toMatchObject({ expected: 9000, received: 7000, pending: 1500, outstanding: 3000, submissions: 1, rate: 67, excess: 1000 })
  expect(totals.rows.map(row => row.outstanding)).toEqual([0, 3000, 0])
})

it('uses the effective rent for historical months and respects the tracking start boundary', () => {
  const house = {
    id: 'A', status: 'occupied', rentAmount: 6000, rentTrackingStartMonth: '2024-02',
    history: [{ movedInAt: new Date(2023, 9, 1).getTime(), name: 'Tenant', rentAmount: 4500 }],
    rentIncreaseHistory: [{ effectiveMonth: '2024-04', fromAmount: 4500, toAmount: 6000 }],
    payments: [],
  }
  expect(summarizeOwnerRent([house], '2024-01').expected).toBe(0)
  expect(summarizeOwnerRent([house], '2024-03').expected).toBe(4500)
  expect(summarizeOwnerRent([house], '2024-04').expected).toBe(6000)
})


it('calendar totals only approved payments and distinguishes a pending balance', async () => {
  const { default: PaymentCalendar } = await import('../modules/owner/PaymentCalendar')
  const { ToastProvider } = await import('../modules/shared/ui/Toast')
  render(<ToastProvider><PaymentCalendar /></ToastProvider>)
  const table = await screen.findByRole('table')
  const row = within(table).getAllByRole('row')[1]
  expect(within(row).getByText('Waiting')).toBeInTheDocument()
  expect(within(row).getByText('₹1,000')).toBeInTheDocument()
  expect(within(row).queryByText('₹1,500')).not.toBeInTheDocument()
})

it('flags two tenancies in the same month for manual allocation', () => {
  const month = '2026-04'
  const house = { id: 'D', status: 'occupied', rentAmount: 6000, moveInDate: '2026-04-15', tenantName: 'New resident', payments: [],
    history: [{ name: 'Old resident', moveInDate: '2025-01-01', movedOutAt: Date.parse('2026-04-10'), rentAmount: 5000 },
      { name: 'New resident', moveInDate: '2026-04-15', rentAmount: 6000 }] }
  expect(summarizeOwnerRent([house], month).rows[0]).toMatchObject({ needsReview: true, tenant: 'New resident', expected: 6000 })
})
