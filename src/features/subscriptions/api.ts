import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import apiClient from '../../lib/axios'
import type { Subscription, SubscriptionCreatePayload, SubscriptionUpdatePayload } from './types'

type ApiEnvelope<T> = { data: T }

const getSubscriptions = async (): Promise<Subscription[]> => {
  const res = await apiClient.get<ApiEnvelope<Subscription[]>>('/subscriptions')
  return res.data.data
}

const getSubscriptionById = async (id: string): Promise<Subscription> => {
  const res = await apiClient.get<ApiEnvelope<Subscription>>(`/subscriptions/${id}`)
  return res.data.data
}

const createSubscription = async (payload: SubscriptionCreatePayload): Promise<Subscription> => {
  const res = await apiClient.post<ApiEnvelope<Subscription>>('/subscriptions', payload)
  return res.data.data
}

const updateSubscription = async ({
  id,
  data,
}: {
  id: string
  data: SubscriptionUpdatePayload
}): Promise<Subscription> => {
  const res = await apiClient.patch<ApiEnvelope<Subscription>>(`/subscriptions/${id}`, data)
  return res.data.data
}

const deleteSubscription = async (id: number): Promise<void> => {
  await apiClient.delete(`/subscriptions/${id}`)
}

export const useSubscriptions = () =>
  useQuery({ queryKey: ['subscriptions'], queryFn: getSubscriptions })

export const useSubscription = (id: string) =>
  useQuery({
    queryKey: ['subscriptions', id],
    queryFn: () => getSubscriptionById(id),
    enabled: Boolean(id),
  })

export const useCreateSubscription = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: createSubscription,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] })
      navigate({ to: '/subscriptions' })
    },
  })
}

export const useUpdateSubscription = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: updateSubscription,
    onSuccess: (sub) => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] })
      qc.setQueryData(['subscriptions', String(sub.id)], sub)
      navigate({ to: '/subscriptions' })
    },
  })
}

export const useDeleteSubscription = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteSubscription,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['subscriptions'] }),
  })
}
