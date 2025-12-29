import { createFileRoute, Link, Outlet, useRouterState } from '@tanstack/react-router'
import { ClientsList } from '../components/clients/ClientsList'

export const Route = createFileRoute('/clients')({
  component: ClientsRoute,
})

function ClientsRoute() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isIndex = pathname === '/clients'

  // если мы НЕ на /clients, значит это /clients/new или /clients/$id → рендерим дочерний роут
  if (!isIndex) return <Outlet />

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Клиенты 👥</h1>
        <Link
          to="/clients/new"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          + Добавить клиента
        </Link>
      </div>

      <ClientsList />
    </div>
  )
}
