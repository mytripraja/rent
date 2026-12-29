import { expect, it, vi, beforeEach } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import PullToRefresh from '../modules/shared/ui/PullToRefresh'
import { getAppConfig, getProperties, resetConfigCache } from '../services/configService'

const scope = vi.hoisted(() => ({ auth: { currentUser: { uid: 'owner-one' } }, fetch: vi.fn() }))
vi.mock('../services/firebase', () => ({ auth: scope.auth, authedFetch: scope.fetch }))

beforeEach(() => {
  scope.auth.currentUser = { uid: 'owner-one' }
  scope.fetch.mockReset()
  resetConfigCache()
})

it('does not reuse a previous account’s settings or accept an old request after switching', async () => {
  let finish
  scope.fetch.mockImplementationOnce(() => new Promise(resolve => { finish = resolve }))
  const old = getAppConfig()
  const rejected = expect(old).rejects.toThrow(/Account or access changed/)
  scope.auth.currentUser = { uid: 'owner-two' }
  scope.fetch.mockResolvedValueOnce({ apartmentName: 'Second apartment' })
  expect(await getAppConfig()).toMatchObject({ apartmentName: 'Second apartment' })
  finish({ apartmentName: 'First apartment' })
  await rejected
  expect(await getAppConfig()).toMatchObject({ apartmentName: 'Second apartment' })
})

it('recovers legacy apartment visibility without a background settings write', async () => {
  scope.fetch.mockResolvedValueOnce({ properties: [{ id: 'default', name: 'First' }] })
    .mockResolvedValueOnce({ houses: [{ propertyId: 'other' }] })
  expect((await getProperties()).map(p => p.id)).toEqual(['default', 'other'])
  expect(scope.fetch.mock.calls).toEqual([['/api/app-config', {}], ['/api/owner-houses', {}]])
})

it('cancels horizontal and interrupted pulls, and refreshes once on a valid downward pull', async () => {
  let finish
  const refresh = vi.fn(() => new Promise(resolve => { finish = resolve }))
  render(<PullToRefresh onRefresh={refresh}><div>Content</div></PullToRefresh>)
  const body = screen.getByText('Content')
  const start = () => fireEvent.touchStart(body, { touches: [{ clientX: 0, clientY: 0 }] })
  const move = (x,y) => fireEvent.touchMove(body, { touches: [{ clientX: x, clientY: y }] })
  start(); move(250, 200); fireEvent.touchEnd(body)
  start(); move(0, 200); fireEvent.touchCancel(body); fireEvent.touchEnd(body)
  expect(refresh).not.toHaveBeenCalled()
  start(); move(0, 200); fireEvent.touchEnd(body)
  expect(refresh).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('status', { name: 'Refreshing' })).toBeInTheDocument()
  start(); move(0, 250); fireEvent.touchEnd(body)
  expect(refresh).toHaveBeenCalledTimes(1)
  await act(async () => finish())
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})
