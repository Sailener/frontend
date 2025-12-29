import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import apiClient from '../../lib/axios'
import type { Device, DevicePayload, DeviceUpdatePayload } from './types'

type ApiEnvelope<T> = { data: T }

const getDevices = async (): Promise<Device[]> => {
  const res = await apiClient.get<ApiEnvelope<Device[]>>('/devices')
  return res.data.data
}

const getDeviceById = async (id: string): Promise<Device> => {
  const res = await apiClient.get<ApiEnvelope<Device>>(`/devices/${id}`)
  return res.data.data
}

const createDevice = async (payload: DevicePayload): Promise<Device> => {
  const res = await apiClient.post<ApiEnvelope<Device>>('/devices', payload)
  return res.data.data
}

const updateDevice = async ({
  id,
  data,
}: {
  id: string
  data: DeviceUpdatePayload
}): Promise<Device> => {
  const res = await apiClient.patch<ApiEnvelope<Device>>(`/devices/${id}`, data)
  return res.data.data
}

const deleteDevice = async (id: number): Promise<void> => {
  await apiClient.delete(`/devices/${id}`)
}

export const useDevices = () => useQuery({ queryKey: ['devices'], queryFn: getDevices })

export const useDevice = (id: string) =>
  useQuery({
    queryKey: ['devices', id],
    queryFn: () => getDeviceById(id),
    enabled: Boolean(id),
  })

export const useCreateDevice = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: createDevice,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['devices'] })
      navigate({ to: '/devices' })
    },
  })
}

export const useUpdateDevice = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: updateDevice,
    onSuccess: (device) => {
      qc.invalidateQueries({ queryKey: ['devices'] })
      qc.setQueryData(['devices', String(device.id)], device)
      navigate({ to: '/devices' })
    },
  })
}

export const useDeleteDevice = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteDevice,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['devices'] }),
  })
}
