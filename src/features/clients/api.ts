import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import apiClient from '../../lib/axios'
import type { Client, ClientPayload } from './types'

type ApiEnvelope<T> = { data: T }

const getClients = async (): Promise<Client[]> => {
  const res = await apiClient.get<ApiEnvelope<Client[]>>('/clients')
  return res.data.data
}

const getClientById = async (id: string): Promise<Client> => {
  const res = await apiClient.get<ApiEnvelope<Client>>(`/clients/${id}`)
  return res.data.data
}

const createClient = async (payload: ClientPayload): Promise<Client> => {
  const res = await apiClient.post<ApiEnvelope<Client>>('/clients', payload)
  return res.data.data
}

const updateClient = async ({
  id,
  data,
}: {
  id: string
  data: Partial<ClientPayload>
}): Promise<Client> => {
  const res = await apiClient.patch<ApiEnvelope<Client>>(`/clients/${id}`, data)
  return res.data.data
}

const deleteClient = async (id: number): Promise<void> => {
  await apiClient.delete(`/clients/${id}`)
}

export const useClients = () => useQuery({ queryKey: ['clients'], queryFn: getClients })

export const useClient = (id: string) =>
  useQuery({
    queryKey: ['clients', id],
    queryFn: () => getClientById(id),
    enabled: Boolean(id),
  })

export const useCreateClient = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: createClient,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['clients'] })
      navigate({ to: '/clients' })
    },
  })
}

export const useUpdateClient = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: updateClient,
    onSuccess: (client) => {
      qc.invalidateQueries({ queryKey: ['clients'] })
      qc.setQueryData(['clients', String(client.id)], client)
      navigate({ to: '/clients' })
    },
  })
}

export const useDeleteClient = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteClient,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['clients'] }),
  })
}
