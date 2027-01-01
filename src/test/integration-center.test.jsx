import React from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import IntegrationCenter from '../modules/owner/IntegrationCenter'
const fx=vi.hoisted(()=>({fetch:vi.fn(),toast:vi.fn(),user:{uid:'admin',role:'admin'}}))
vi.mock('../context/AuthContext',()=>({useAuth:()=>({user:fx.user})}))
vi.mock('../services/firebase',()=>({authedFetch:fx.fetch}))
vi.mock('../modules/shared/ui/Toast',()=>({useToast:()=>({showToast:fx.toast})}))
const id='a'.repeat(32)
beforeEach(()=>{fx.user={uid:'admin',role:'admin'};fx.fetch.mockReset();fx.toast.mockReset();fx.fetch.mockImplementation(async(url,body)=>body.action==='create'?{token:'rm_v1_test_one_time',key:{id,name:'DS Assistant'}}:body.action==='logs'?{logs:[{id:'l',action:'rent.list',status:200,outcome:'success',createdAt:Date.now(),result:{payments:1}}]}:{keys:[],properties:[{id:'B',name:'Apartment B'}]})})
it('generates scoped 40-day key and shows its secret once',async()=>{
 render(<IntegrationCenter/>)
 await screen.findByText('No keys yet. Create a separate key for each connected application.')
 fireEvent.click(screen.getByRole('button',{name:'Create API key'}))
 fireEvent.change(screen.getByLabelText('Software / key name'),{target:{value:'DS Assistant'}})
 fireEvent.click(screen.getByLabelText('Apartment B'))
 fireEvent.click(screen.getByRole('button',{name:'40 days'}))
 fireEvent.click(screen.getByRole('button',{name:'Generate key'}))
 await waitFor(()=>expect(fx.fetch).toHaveBeenCalledWith('/api/rental?route=integration-keys',expect.objectContaining({action:'create',name:'DS Assistant',propertyIds:['B'],scopes:['rent:read'],expiryMode:'days',days:40})))
 expect(await screen.findByLabelText('New API key')).toHaveValue('rm_v1_test_one_time')
 fireEvent.click(screen.getByRole('button',{name:'Done'}))
 expect(screen.queryByLabelText('New API key')).not.toBeInTheDocument()
})
it('owner other than super admin cannot open key management',()=>{
 fx.user={uid:'owner',role:'owner'}
 render(<IntegrationCenter/>)
 expect(screen.getByText('Only the super administrator can manage API keys.')).toBeInTheDocument()
 expect(fx.fetch).not.toHaveBeenCalled()
})
