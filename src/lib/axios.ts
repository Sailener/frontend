import axios from 'axios'
import { API_URL } from '../common/env'
import { useAuthStore } from '../store/authStore'

const apiClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token

  if (typeof token === 'string' && token.length > 0) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`
  }

  return config
})

apiClient.interceptors.response.use(
  (r) => r,
  (err) => {
    // пока НЕ логаутим автоматически — иначе ты сам себе стираешь токен
    return Promise.reject(err)
  },
)

export default apiClient