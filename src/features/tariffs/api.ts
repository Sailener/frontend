import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import apiClient from '../../lib/axios'
import type { Tariff, TariffPayload } from './types'

type ApiEnvelope<T> = { data: T }

const getTariffs = async (): Promise<Tariff[]> => {
  const res = await apiClient.get<ApiEnvelope<Tariff[]>>('/tariffs')
  return res.data.data
}

const getTariffById = async (id: string): Promise<Tariff> => {
  const res = await apiClient.get<ApiEnvelope<Tariff>>(`/tariffs/${id}`)
  return res.data.data
}

const createTariff = async (payload: TariffPayload): Promise<Tariff> => {
  const res = await apiClient.post<ApiEnvelope<Tariff>>('/tariffs', payload)
  return res.data.data
}

const updateTariff = async ({
  id,
  data,
}: {
  id: string
  data: Partial<TariffPayload>
}): Promise<Tariff> => {
  const res = await apiClient.patch<ApiEnvelope<Tariff>>(`/tariffs/${id}`, data)
  return res.data.data
}

const deleteTariff = async (id: number): Promise<void> => {
  await apiClient.delete(`/tariffs/${id}`)
}

export const useTariffs = () => useQuery({ queryKey: ['tariffs'], queryFn: getTariffs })

export const useTariff = (id: string) =>
  useQuery({
    queryKey: ['tariffs', id],
    queryFn: () => getTariffById(id),
    enabled: Boolean(id),
  })

export const useCreateTariff = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: createTariff,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['tariffs'] })
      navigate({ to: '/tariffs' })
    },
  })
}

export const useUpdateTariff = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: updateTariff,
    onSuccess: (tariff) => {
      qc.invalidateQueries({ queryKey: ['tariffs'] })
      qc.setQueryData(['tariffs', String(tariff.id)], tariff)
      navigate({ to: '/tariffs' })
    },
  })
}

export const useDeleteTariff = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteTariff,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tariffs'] }),
  })
}
