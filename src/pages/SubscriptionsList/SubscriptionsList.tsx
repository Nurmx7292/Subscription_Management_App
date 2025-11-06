import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SubscriptionCard, cancelSubscription, fetchSubscriptionsThunk, selectSubscriptions, selectSubscriptionsError, selectSubscriptionsLoading } from '../../entities/subscription'
import type { Subscription } from '../../entities/subscription'
import type { AppDispatch, RootState } from '../../app/store'

export function SubscriptionsList() {
  const dispatch = useDispatch<AppDispatch>()
  const items = useSelector(selectSubscriptions as unknown as (s: RootState) => Subscription[])
  const loading = useSelector(selectSubscriptionsLoading as unknown as (s: RootState) => 'idle' | 'pending' | 'succeeded' | 'failed')
  const error = useSelector(selectSubscriptionsError as unknown as (s: RootState) => string | undefined)

  useEffect(() => {
    dispatch(fetchSubscriptionsThunk())
  }, [dispatch])

  if (loading === 'pending') return <>Loading...</>
  if (error) return <>Error: {error}</>
  if (!items.length) return <>No active subscriptions</>

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {items.map((subscription) => (
        <SubscriptionCard key={subscription.id} subscription={subscription} onCancel={(id) => dispatch(cancelSubscription(id))} />
      ))}
    </div>
  )
}


