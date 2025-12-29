import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import apiClient from '../../lib/axios'
import { useAuthStore } from '../../store/authStore'
import type { LoginPayload } from './types'

type LoginSuccess = {
  data: {
    accessToken: string
    tokenType: string // "Bearer"
  }
}

export const login = async (payload: LoginPayload): Promise<string> => {
  const res = await apiClient.post('/auth/login', payload)

  // Бэк: res.data.data = { accessToken, tokenType }
  const body = res.data as { data?: unknown }
  const tokenObj = body?.data as LoginSuccess['data'] | undefined

  if (!tokenObj || typeof tokenObj.accessToken !== 'string' || typeof tokenObj.tokenType !== 'string') {
    throw new Error('Unexpected login response shape')
  }

  return `${tokenObj.tokenType} ${tokenObj.accessToken}`
}

export const useLogin = () => {
  const setToken = useAuthStore((s) => s.setToken)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: login,
    onSuccess: (token) => {
      setToken(token)

      const { role } = useAuthStore.getState()
      if (role !== 'ADMINISTRATOR') {
        logout()
        alert('Доступ только для администратора')
        navigate({ to: '/login' })
        return
      }

      navigate({ to: '/' })
    },
    onError: (error: any) => {
      alert('Ошибка входа: ' + (error?.response?.data?.message || error?.message || 'Неверные данные'))
    },
  })
}