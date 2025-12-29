export type Tariff = {
  id: number
  name: string
  price: number
  speed: number
  trafficLimit: number | null
  isActive: boolean
}

export type TariffPayload = {
  name: string
  price: number
  speed: number
  traffic_limit: number | null
}
