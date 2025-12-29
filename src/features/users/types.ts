export type User = {
  id: number
  email: string
  name: string
  surname: string
  tel_number: string
  role: string
}

export type UserCreatePayload = {
  email: string
  password: string
  name: string
  surname?: string
  tel_number?: string
  role?: string
}

export type UserUpdatePayload = Partial<Omit<UserCreatePayload, 'password'>>
