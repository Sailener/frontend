import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { decodeJwtPayload } from '../common/jwt'

interface AuthState {
  token: string | null
  role: string | null
  isAuthenticated: boolean
  setToken: (token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      role: null,
      isAuthenticated: false,

      setToken: (token: string) => {
        // 🔒 гарантируем строку
        const t = typeof token === 'string' ? token : String(token)

        const payload = decodeJwtPayload(t)
        const role = typeof payload?.role === 'string' ? payload.role : null

        set({ token: t, role, isAuthenticated: true })
      },

      logout: () => set({ token: null, role: null, isAuthenticated: false }),
    }),
    { name: 'auth-storage' }
  )
)