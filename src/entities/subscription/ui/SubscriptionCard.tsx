import styled from 'styled-components'
import type { Subscription } from '../model/types'
import { formatCurrency, formatDate } from '../../../shared/lib'

type Props = {
  subscription: Subscription
  onCancel?: (id: string) => void
}

const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.03);
`

const Title = styled.h3`
  margin: 0;
  font-size: 18px;
`

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`

const Meta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 14px;
  opacity: 0.9;
`

const Status = styled.span<{ $status: Subscription['status'] }>`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #fff;
  background: ${({ $status }) => ($status === 'cancelled' ? '#c62828' : '#2e7d32')};
`

const CancelButton = styled.button`
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: #1a1a1a;
  color: inherit;
  cursor: pointer;
  transition: opacity 0.2s ease;
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

export function SubscriptionCard({ subscription, onCancel }: Props) {
  const { id, offerTitle, status, price, currency, nextPaymentDate } = subscription
  const isCancelled = status === 'cancelled'

  return (
    <Card>
      <Row>
        <Title>{offerTitle}</Title>
        <Status $status={status}>{isCancelled ? 'Cancelled' : 'Active'}</Status>
      </Row>
      <Row>
        <Meta>
          <span>{formatCurrency(price, currency)}</span>
          <span>Renews on: {formatDate(nextPaymentDate)}</span>
        </Meta>
        <CancelButton
          aria-label={`Cancel subscription ${id}`}
          disabled={isCancelled}
          onClick={() => onCancel?.(id)}
        >
          {isCancelled ? 'Cancelled' : 'Cancel'}
        </CancelButton>
      </Row>
    </Card>
  )
}


