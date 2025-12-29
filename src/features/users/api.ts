import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import apiClient from '../../lib/axios'
import type { User, UserCreatePayload, UserUpdatePayload } from './types'

type ApiEnvelope<T> = { data: T }

const getUsers = async (): Promise<User[]> => {
  const res = await apiClient.get<ApiEnvelope<User[]>>('/users')
  return res.data.data
}

const getUserById = async (id: string): Promise<User> => {
  const res = await apiClient.get<ApiEnvelope<User>>(`/users/${id}`)
  return res.data.data
}

const createUser = async (payload: UserCreatePayload): Promise<void> => {
  await apiClient.post('/auth/register', {
    ...payload,
    passwordConfirm: payload.password,
  })
}

const updateUser = async ({
  id,
  data,
}: {
  id: string
  data: UserUpdatePayload
}): Promise<User> => {
  const res = await apiClient.patch<ApiEnvelope<User>>(`/users/${id}`, data)
  return res.data.data
}

const deleteUser = async (id: number): Promise<void> => {
  await apiClient.delete(`/users/${id}`)
}

export const useUsers = () => useQuery({ queryKey: ['users'], queryFn: getUsers })

export const useUser = (id: string) =>
  useQuery({
    queryKey: ['users', id],
    queryFn: () => getUserById(id),
    enabled: Boolean(id),
  })

export const useCreateUser = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['users'] })
      navigate({ to: '/users' })
    },
    onError: (error: any) => {
      const msg = error?.response?.data?.message || error?.message || 'Error creating user'
      alert(msg)
    },
  })
}

export const useUpdateUser = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: updateUser,
    onSuccess: (user) => {
      qc.invalidateQueries({ queryKey: ['users'] })
      qc.setQueryData(['users', String(user.id)], user)
      navigate({ to: '/users' })
    },
  })
}

export const useDeleteUser = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['users'] })
      qc.invalidateQueries({ queryKey: ['clients'] })
      qc.invalidateQueries({ queryKey: ['subscriptions'] })
    },
  })
}
