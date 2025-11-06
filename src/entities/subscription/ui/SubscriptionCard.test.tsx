import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SubscriptionCard } from './SubscriptionCard'

const base = {
  id: 'S1',
  offerTitle: 'Premium Monthly',
  status: 'active' as const,
  price: 12.99,
  currency: 'USD',
  nextPaymentDate: '2025-11-15T10:00:00Z',
}

describe('SubscriptionCard', () => {
  it('renders title, price and next payment date', () => {
    render(<SubscriptionCard subscription={base} />)
    expect(screen.getByText('Premium Monthly')).toBeInTheDocument()
    expect(screen.getByText(/\$/)).toBeInTheDocument()
    expect(screen.getByText(/Renews on:/)).toBeInTheDocument()
  })

  it('calls onCancel with id when cancel clicked', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()
    render(<SubscriptionCard subscription={base} onCancel={onCancel} />)
    await user.click(screen.getByRole('button', { name: /cancel/i }))
    expect(onCancel).toHaveBeenCalledWith('S1')
  })

  it('disables button when status is cancelled', () => {
    const cancelled = { ...base, status: 'cancelled' as const }
    render(<SubscriptionCard subscription={cancelled} />)
    const btn = screen.getByRole('button', { name: /cancel subscription s1/i })
    expect(btn).toBeDisabled()
  })
})


