import { createFileRoute, Link, Outlet, useRouterState } from '@tanstack/react-router'
import { TariffsList } from '../components/tariffs/TariffsList'

export const Route = createFileRoute('/tariffs')({
  component: TariffsRoute,
})

function TariffsRoute() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isIndex = pathname === '/tariffs'
  if (!isIndex) return <Outlet />

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Тарифы 📋</h1>
        <Link
          to="/tariffs/new"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          + Создать тариф
        </Link>
      </div>

      <TariffsList />
    </div>
  )
}