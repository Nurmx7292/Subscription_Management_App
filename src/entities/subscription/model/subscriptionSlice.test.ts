import { describe, it, expect, vi, beforeEach } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import {
  subscriptionsReducer,
  fetchSubscriptionsThunk,
  cancelSubscription,
} from '../index'
import type { RootState } from '../../../app/store'
import type { Subscription } from './types'

vi.mock('../../../shared/api', () => {
  return {
    fetchSubscriptions: vi.fn(),
  }
})

const { fetchSubscriptions } = await import('../../../shared/api') as any

function createTestStore() {
  return configureStore({
    reducer: { subscriptions: subscriptionsReducer },
  })
}

const sample: Subscription[] = [
  {
    id: 'S1',
    offerTitle: 'Premium Monthly',
    status: 'active',
    price: 10,
    currency: 'USD',
    nextPaymentDate: '2025-11-15T10:00:00Z',
  },
]

describe('subscriptions slice', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('has initial state', () => {
    const state = subscriptionsReducer(undefined as any, { type: '@@INIT' })
    expect(state).toMatchObject({ items: [], loading: 'idle', error: undefined })
  })

  it('fetchSubscriptionsThunk fulfilled updates items and loading', async () => {
    fetchSubscriptions.mockResolvedValueOnce(sample)
    const store = createTestStore()
    const before = (store.getState() as RootState).subscriptions
    expect(before.loading).toBe('idle')

    const promise = store.dispatch(fetchSubscriptionsThunk() as any)
    const pending = (store.getState() as RootState).subscriptions
    expect(pending.loading).toBe('pending')

    await promise
    const after = (store.getState() as RootState).subscriptions
    expect(after.loading).toBe('succeeded')
    expect(after.items).toEqual(sample)
  })

  it('fetchSubscriptionsThunk rejected sets error and failed loading', async () => {
    fetchSubscriptions.mockRejectedValueOnce(new Error('boom'))
    const store = createTestStore()
    const promise = store.dispatch(fetchSubscriptionsThunk() as any)
    await promise
    const state = (store.getState() as RootState).subscriptions
    expect(state.loading).toBe('failed')
    expect(state.error).toBeTruthy()
  })

  it('cancelSubscription switches status to cancelled', () => {
    const withData = subscriptionsReducer(undefined as any, {
      type: fetchSubscriptionsThunk.fulfilled.type,
      payload: sample,
    })
    const next = subscriptionsReducer(withData, cancelSubscription('S1'))
    expect(next.items[0].status).toBe('cancelled')
  })
})


