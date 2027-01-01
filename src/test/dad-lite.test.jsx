import React from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import DadLiteDashboard from '../modules/owner/DadLiteDashboard'
const fixture=vi.hoisted(()=>({fetch:vi.fn(),toast:vi.fn(),user:{uid:'collector',name:'Collector',role:'owner',appMode:'dad-lite',propertyAccess:['B']}}))
vi.mock('../services/rentService',()=>({currentMonthStr:()=> '2027-01'}))
vi.mock('../services/firebase',()=>({authedFetch:fixture.fetch}))
vi.mock('../services/authService',()=>({logout:vi.fn()}))
vi.mock('../context/AuthContext',()=>({useAuth:()=>({user:fixture.user})}))
vi.mock('../modules/shared/ui/Toast',()=>({useToast:()=>({showToast:fixture.toast})}))
const row={id:'B1',propertyId:'B',tenancyKey:'test-tenancy',tenantName:'Resident B',internalDoorNumber:'G1',balance:{status:'partial',expected:5500,collected:2000,pending:0,outstanding:3500,pendingCount:0,canSubmit:true}}
const roster=(h=row)=>({houses:[h],properties:[{id:'B',name:'Apartment B'}],receivers:['Collector','Custom']})
const pending={...row,balance:{...row.balance,status:'waiting_approval',pending:1500,pendingCount:1,canSubmit:false}}
beforeEach(()=>{fixture.fetch.mockReset();fixture.toast.mockReset()})
it('records actual part payment and custom receiver once, then shows reference and pending status',async()=>{
  let finish
  fixture.fetch.mockImplementation((path,body)=>body.action==='submit-rent'?new Promise(resolve=>{finish=resolve}):Promise.resolve(fixture.fetch.mock.calls.some(([,b])=>b.action==='submit-rent')?roster(pending):roster()))
  render(<DadLiteDashboard/>)
  fireEvent.click(await screen.findByRole('button',{name:'Record remaining rent'}))
  const dialog=screen.getByRole('dialog',{name:'Record rent received'})
  const amount=within(dialog).getByLabelText('Amount actually received (₹)')
  expect(amount).toHaveValue(3500)
  fireEvent.change(amount,{target:{value:'1500'}})
  fireEvent.change(within(dialog).getByLabelText('Received by'),{target:{value:'Others'}})
  fireEvent.change(within(dialog).getByLabelText('Receiver name'),{target:{value:'Custom relative'}})
  const button=within(dialog).getByRole('button',{name:'Submit for approval'})
  fireEvent.click(button);fireEvent.click(button)
  expect(fixture.fetch.mock.calls.filter(([,b])=>b.action==='submit-rent')).toHaveLength(1)
  expect(fixture.fetch).toHaveBeenCalledWith('/api/dad-lite',expect.objectContaining({action:'submit-rent',houseId:'B1',tenancyKey:'test-tenancy',month:'2027-01',amount:1500,cashReceivedBy:'Others',otherReceiver:'Custom relative',requestId:expect.any(String)}))
  await act(async()=>finish({applicationNumber:'RENT-LITE-TEST',status:'waiting_approval',amount:1500}))
  expect(await screen.findByText('Reference: RENT-LITE-TEST')).toBeInTheDocument()
  expect(screen.getByText('Waiting for owner approval')).toBeInTheDocument()
  expect(screen.queryByRole('button',{name:'Record remaining rent'})).not.toBeInTheDocument()
})
it('ignores an old month response arriving after switching month',async()=>{
  let resolveOld
  fixture.fetch.mockImplementation((path,body)=>body.month==='2027-01'?new Promise(resolve=>{resolveOld=resolve}):Promise.resolve(roster({...row,tenantName:'December resident'})))
  render(<DadLiteDashboard/>)
  fireEvent.click(screen.getByRole('button',{name:'Previous month'}))
  expect(await screen.findByText('December resident')).toBeInTheDocument()
  await act(async()=>resolveOld(roster({...row,tenantName:'Stale January resident'})))
  expect(screen.queryByText('Stale January resident')).not.toBeInTheDocument()
  expect(screen.getByLabelText('Rent month')).toHaveValue('2026-12')
})
it('displays retry instead of an empty roster when the API fails',async()=>{
  fixture.fetch.mockRejectedValueOnce(new Error('Connection failed')).mockResolvedValue(roster())
  render(<DadLiteDashboard/>)
  expect(await screen.findByRole('alert')).toHaveTextContent('Connection failed')
  fireEvent.click(screen.getByRole('button',{name:'Retry'}))
  expect(await screen.findByText('Resident B')).toBeInTheDocument()
})
it('keeps request identifier stable on retry after the network drops',async()=>{
  fixture.fetch.mockImplementation((path,b)=>b.action==='roster'?Promise.resolve(roster()):Promise.reject(new Error('Connection interrupted')))
  render(<DadLiteDashboard/>)
  fireEvent.click(await screen.findByRole('button',{name:'Record remaining rent'}))
  fireEvent.click(screen.getByRole('button',{name:'Submit for approval'}))
  expect(await screen.findByRole('alert')).toHaveTextContent('Connection interrupted')
  await waitFor(()=>expect(screen.getByRole('button',{name:'Submit for approval'})).toBeEnabled())
  fireEvent.click(screen.getByRole('button',{name:'Submit for approval'}))
  await waitFor(()=>expect(fixture.fetch.mock.calls.filter(([,b])=>b.action==='submit-rent')).toHaveLength(2))
  const entries=fixture.fetch.mock.calls.filter(([,b])=>b.action==='submit-rent').map(([,b])=>b)
  expect(entries[0].requestId).toBe(entries[1].requestId)
})
