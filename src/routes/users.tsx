import { createFileRoute, Link, Outlet, useRouterState } from '@tanstack/react-router'
import { UsersList } from '../components/users/UsersList'

export const Route = createFileRoute('/users')({
  component: UsersRoute,
})

function UsersRoute() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isIndex = pathname === '/users'
  if (!isIndex) return <Outlet />

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Пользователи 👤</h1>
        <Link
          to="/users/new"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          + Создать юзера
        </Link>
      </div>

      <UsersList />
    </div>
  )
}