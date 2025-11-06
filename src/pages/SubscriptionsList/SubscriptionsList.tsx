import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SubscriptionCard, cancelSubscription, fetchSubscriptionsThunk, selectSubscriptions, selectSubscriptionsError, selectSubscriptionsLoading } from '../../entities/subscription'
import type { Subscription } from '../../entities/subscription'
import type { AppDispatch, RootState } from '../../app/store'
import styled from 'styled-components'
import { Loader } from '../../shared/ui/primitives/Loader'
import { Error } from '../../shared/ui/primitives/Error'
import { Empty } from '../../shared/ui/primitives/Empty'

export function SubscriptionsList() {
  const dispatch = useDispatch<AppDispatch>()
  const items = useSelector(selectSubscriptions as (s: RootState) => Subscription[])
  const loading = useSelector(selectSubscriptionsLoading as (s: RootState) => 'idle' | 'pending' | 'succeeded' | 'failed')
  const error = useSelector(selectSubscriptionsError as (s: RootState) => string | undefined)

  useEffect(() => {
    dispatch(fetchSubscriptionsThunk())
  }, [dispatch])

  return (
    <Page>
      <Title>My Subscriptions</Title>
      <Center>
        {loading === 'pending' && <Loader />}
        {error && <Error message={error} />}
        {loading !== 'pending' && !error && items.length === 0 && <Empty>No active subscriptions</Empty>}
        {loading !== 'pending' && !error && items.length > 0 && (
          <List>{items.map((subscription) => (
            <SubscriptionCard
              key={subscription.id}
              subscription={subscription}
              onCancel={(id) => dispatch(cancelSubscription(id))}
            />
          ))}</List>
        )}
      </Center>
    </Page>
  )
}

const Page = styled.div`
  min-height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const Title = styled.h1`
  margin-bottom: 24px;
  text-align: center;
  font-size: 2rem;
`;

const Center = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  min-height: 220px;
  width: 100vw;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
`;


