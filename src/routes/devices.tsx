import { createFileRoute, Link, Outlet, useRouterState } from '@tanstack/react-router'
import { DevicesList } from '../components/devices/DevicesList'

export const Route = createFileRoute('/devices')({
  component: DevicesRoute,
})

function DevicesRoute() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isIndex = pathname === '/devices'
  if (!isIndex) return <Outlet />

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Оборудование 📟</h1>
        <Link
          to="/devices/new"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          + Добавить устройство
        </Link>
      </div>

      <DevicesList />
    </div>
  )
}