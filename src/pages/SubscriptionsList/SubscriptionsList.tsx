import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SubscriptionCard, cancelSubscription, fetchSubscriptionsThunk, selectSubscriptions, selectSubscriptionsError, selectSubscriptionsLoading } from '../../entities/subscription'
import type { AppDispatch, RootState } from '../../app/store'

export function SubscriptionsList() {
  const dispatch = useDispatch<AppDispatch>()
  const items = useSelector((s: RootState) => selectSubscriptions(s as any))
  const loading = useSelector((s: RootState) => selectSubscriptionsLoading(s as any))
  const error = useSelector((s: RootState) => selectSubscriptionsError(s as any))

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


