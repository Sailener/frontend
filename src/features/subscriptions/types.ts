export type TariffLite = {
  id: number
  name: string
  price: number
  speed: number
  trafficLimit: number | null
  isActive: boolean
}

export type Subscription = {
  id: number
  startDate: string
  endDate: string | null
  clientName: string
  tariff: TariffLite
}

export type SubscriptionCreatePayload = {
  clientId: number
  tariffId: number
  start_date?: string
}

export type SubscriptionUpdatePayload = {
  tariffId?: number
  end_date?: string | null
}
