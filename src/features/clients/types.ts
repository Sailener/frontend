export type Client = {
  id: number
  balance: string
  address: string
  user: {
    id: number
    name: string
    surname: string
    email: string
    tel_number: string
  }
}

export type ClientPayload = {
  userId: number
  balance: number
  address: string
}
