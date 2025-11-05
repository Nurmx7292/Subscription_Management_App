export type SubscriptionStatus = 'active' | 'cancelled'

export type Subscription = {
  id: string
  offerTitle: string
  status: SubscriptionStatus
  price: number
  currency: string
  nextPaymentDate: string
}


