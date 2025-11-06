import { describe, it, expect, vi, beforeEach } from 'vitest'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { render, screen } from '@testing-library/react'
import { SubscriptionsList } from './SubscriptionsList'
import { subscriptionsReducer } from '../../entities/subscription'

vi.mock('../../entities/subscription', async (orig) => {
  const mod = (await orig()) as Record<string, unknown>
  return {
    ...mod,
    fetchSubscriptionsThunk: () => ({ type: 'noop/thunk' }),
  } as typeof mod & { fetchSubscriptionsThunk: () => { type: string } }
})

type SliceState = ReturnType<typeof subscriptionsReducer>
type Preloaded = { subscriptions: SliceState }

function renderWithStore(preloaded?: Preloaded) {
  const store = configureStore({
    reducer: { subscriptions: subscriptionsReducer },
    preloadedState: preloaded,
  })
  return render(
    <Provider store={store}>
      <SubscriptionsList />
    </Provider>
  )
}

describe('SubscriptionsList', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('shows Loading... when loading is pending', () => {
    renderWithStore({ subscriptions: { items: [], loading: 'pending', error: undefined } })
    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })

  it('shows error message when error present', () => {
    renderWithStore({ subscriptions: { items: [], loading: 'failed', error: 'boom' } })
    expect(screen.getByText(/error: boom/i)).toBeInTheDocument()
  })

  it('shows empty state when no items', () => {
    renderWithStore({ subscriptions: { items: [], loading: 'succeeded', error: undefined } })
    expect(screen.getByText(/no active subscriptions/i)).toBeInTheDocument()
  })

  it('renders list of SubscriptionCard when items exist', () => {
    renderWithStore({
      subscriptions: {
        items: [
          { id: 'S1', offerTitle: 'A', status: 'active', price: 1, currency: 'USD', nextPaymentDate: '2025-01-01T00:00:00Z' },
          { id: 'S2', offerTitle: 'B', status: 'active', price: 2, currency: 'USD', nextPaymentDate: '2025-01-02T00:00:00Z' },
        ],
        loading: 'succeeded',
        error: undefined,
      },
    })
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('B')).toBeInTheDocument()
  })
})


