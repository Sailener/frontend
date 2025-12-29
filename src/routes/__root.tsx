import { createRootRouteWithContext, Link, Outlet } from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'
import { useAuthStore } from '../store/authStore'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootLayout,
})

function RootLayout() {
  const { isAuthenticated, role, logout } = useAuthStore()

  const isAdmin = isAuthenticated && role === 'ADMINISTRATOR'

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
              IP
            </div>
            <Link to="/" className="text-xl font-bold text-gray-800 tracking-tight">
              ISP Admin
            </Link>
          </div>

          <nav className="flex items-center gap-3 text-sm">
            {isAdmin && (
              <>
                <Link to="/clients" className="[&.active]:font-bold hover:underline">
                  Клиенты
                </Link>
                <Link to="/subscriptions" className="[&.active]:font-bold hover:underline">
                  Подписки
                </Link>
                <Link to="/devices" className="[&.active]:font-bold hover:underline">
                  Оборудование
                </Link>
                <Link to="/tariffs" className="[&.active]:font-bold hover:underline">
                  Тарифы
                </Link>
                <Link to="/users" className="[&.active]:font-bold hover:underline">
                  Пользователи
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {role === 'ADMINISTRATOR' && (
                  <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded uppercase">
                    Admin
                  </span>
                )}
                <button
                  onClick={logout}
                  className="text-sm font-medium text-red-500 hover:text-red-700 transition border border-red-200 px-3 py-1 rounded-md hover:bg-red-50"
                >
                  Выйти
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="text-sm font-medium text-white bg-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-700 transition"
              >
                Войти
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
