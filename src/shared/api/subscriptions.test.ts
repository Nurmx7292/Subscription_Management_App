import { describe, it, expect, vi } from 'vitest'
import { fetchSubscriptions } from './subscriptions'
import { mockSubscriptions } from '../mock'

describe('fetchSubscriptions (mock API)', () => {
  it('returns mock subscriptions', async () => {
    const data = await fetchSubscriptions()
    expect(data).toEqual(mockSubscriptions)
  })

  it('respects ~1s artificial delay', async () => {
    vi.useFakeTimers()
    try {
      const promise = fetchSubscriptions()
      let resolved = false
      promise.then(() => {
        resolved = true
      })

      await vi.advanceTimersByTimeAsync(999)
      expect(resolved).toBe(false)

      await vi.advanceTimersByTimeAsync(1)
      await promise
      expect(resolved).toBe(true)
    } finally {
      vi.useRealTimers()
    }
  })
})


