export type Device = {
  id: number
  model: string
  ip: string
  mac: string
  location: string
  type: string
  status: string
}

export type DevicePayload = {
  model: string
  ip_address: string
  mac_address: string
  location: string
  typeId: number
  statusId: number
}

export type DeviceUpdatePayload = Partial<DevicePayload> & {
  // allow simplified UI updates too
  model?: string
  location?: string
}
