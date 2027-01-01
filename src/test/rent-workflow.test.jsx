import React from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import RentApprovalQueue from '../modules/owner/RentApprovalQueue'
import RentHistory from '../modules/tenant/RentHistory'
import RentReceipt from '../modules/shared/RentReceipt'
const fixture = vi.hoisted(() => {
  const p = {id:'payment-A',houseId:'house-A',tenantId:'tenant-A',amount:2500,month:'2026-12',status:'waiting_approval',mode:'upi',applicationNumber:'ARN-A',recordedBy:{name:'Resident A'}}
  const house = {id:'house-A',status:'occupied',rentAmount:5000,internalDoorNumber:'G1',tenantName:'Resident A',currentTenantId:'tenant-A',history:[],propertyId:'default'}
  return { p, house, list:vi.fn(), ledger:vi.fn(), approval:vi.fn(), rejection:vi.fn(), history:vi.fn(), toast:vi.fn(), download:vi.fn(), user:{uid:'tenant-A',houseId:'house-A'} }
})
vi.mock('../services/rentService',()=>({currentMonthStr:()=> '2026-12',listPendingApprovals:fixture.list,approvePayment:fixture.approval,rejectPayment:fixture.rejection,getTenantRentHistory:fixture.history}))
vi.mock('../services/houseService',()=>({listHouses: async()=>[fixture.house]}))
vi.mock('../services/ownerRentLedger',()=>({loadOwnerRentLedger:fixture.ledger,summarizeOwnerRent:()=>({received:0,outstanding:5000,rows:[{id:'house-A',expected:5000,collected:0,outstanding:5000}]})}))
vi.mock('../services/configService',()=>({getAppConfig:async()=>({apartmentName:'Test Apartment',cashReceivers:['Owner']})}))
vi.mock('../services/cloudinaryService',()=>({getPaymentProofUrl:vi.fn()}))
vi.mock('../modules/shared/ui/Toast',()=>({useToast:()=>({showToast:fixture.toast})}))
vi.mock('../context/AuthContext',()=>({useAuth:()=>({user:fixture.user})}))
vi.mock('../utils/rentReceiptPdf',()=>({downloadReceipt:fixture.download}))
beforeEach(()=>{
  fixture.list.mockReset().mockResolvedValue([{...fixture.p}])
  fixture.ledger.mockReset().mockResolvedValue([{...fixture.house,payments:[{...fixture.p}]}])
  fixture.approval.mockReset()
  fixture.rejection.mockReset()
  fixture.history.mockReset()
  fixture.toast.mockReset()
  fixture.download.mockReset().mockResolvedValue(undefined)
  fixture.user={uid:'tenant-A',houseId:'house-A'}
})
it('confirms approval once, removes the row after success and does not reload the whole ledger',async()=>{
  let finish
  fixture.approval.mockImplementation(()=>new Promise(resolve=>{finish=resolve}))
  const onPendingCount=vi.fn()
  render(<MemoryRouter><RentApprovalQueue onPendingCount={onPendingCount}/></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button',{name:/G1.*Resident A/}))
  fireEvent.click(screen.getByRole('button',{name:/Approve ₹2,500/}))
  const confirm = screen.getByRole('button',{name:'Approve payment'})
  fireEvent.click(confirm)
  expect(fixture.approval).toHaveBeenCalledTimes(1)
  expect(confirm).toBeDisabled()
  fireEvent.click(confirm)
  expect(fixture.approval).toHaveBeenCalledTimes(1)
  await act(async()=>finish({status:'approved',approvedAt:Date.parse('2026-12-05'),actionedBy:{name:'Owner'}}))
  expect(await screen.findByRole('dialog',{name:'Rent payment receipt'})).toBeInTheDocument()
  expect(fixture.list).toHaveBeenCalledTimes(1)
  expect(fixture.ledger).toHaveBeenCalledTimes(1)
  expect(onPendingCount).toHaveBeenLastCalledWith(0)
  fireEvent.click(screen.getByRole('button',{name:'Close receipt'}))
  expect(screen.queryByRole('button',{name:/G1.*Resident A/})).not.toBeInTheDocument()
})
it('a failed approval stays pending and presents a retryable confirmation',async()=>{
  fixture.approval.mockRejectedValue(new Error('Connection interrupted'))
  render(<MemoryRouter><RentApprovalQueue/></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button',{name:/G1.*Resident A/}))
  fireEvent.click(screen.getByRole('button',{name:/Approve ₹2,500/}))
  fireEvent.click(screen.getByRole('button',{name:'Approve payment'}))
  await waitFor(()=>expect(fixture.toast).toHaveBeenCalledWith({message:'Connection interrupted',type:'error'}))
  expect(screen.getByRole('button',{name:'Approve payment'})).toBeEnabled()
  expect(screen.queryByRole('dialog',{name:'Rent payment receipt'})).not.toBeInTheDocument()
})
it('history renders approved entries as individual receipts and supports reference filtering',async()=>{
  fixture.history.mockResolvedValue({house:fixture.house,payments:[{...fixture.p,status:'approved',approvedAt:Date.parse('2026-12-05')},{...fixture.p,id:'other',applicationNumber:'ARN-B',status:'waiting_approval'}]})
  render(<RentHistory/>)
  expect(await screen.findByRole('button',{name:'View / download receipt'})).toBeInTheDocument()
  expect(screen.getAllByText('Approved').length).toBeGreaterThan(0)
  fireEvent.change(screen.getByRole('searchbox',{name:'Search rent history'}),{target:{value:'ARN-B'}})
  expect(screen.queryByRole('button',{name:'View / download receipt'})).not.toBeInTheDocument()
})
it('receipt provides a PDF action and shares no automatic phone recipient',async()=>{
  render(<RentReceipt payment={{...fixture.p,status:'approved'}} house={fixture.house} onClose={()=>{}}/>)
  fireEvent.click(screen.getByRole('button',{name:'PDF'}))
  await waitFor(()=>expect(fixture.download).toHaveBeenCalledWith(expect.objectContaining({reference:'ARN-A',amount:'2,500.00'}),'rent-receipt-ARN-A.pdf'))
  expect(screen.getByRole('button',{name:'Choose WhatsApp recipient'})).toBeInTheDocument()
})
