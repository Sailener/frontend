import { createFileRoute, Link, Outlet, useRouterState } from '@tanstack/react-router'
import { SubscriptionsList } from '../components/subscriptions/SubscriptionsList'

export const Route = createFileRoute('/subscriptions')({
  component: SubscriptionsRoute,
})

function SubscriptionsRoute() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isIndex = pathname === '/subscriptions'
  if (!isIndex) return <Outlet />

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Подписки 📄</h1>
        <Link
          to="/subscriptions/new"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          + Оформить подписку
        </Link>
      </div>

      <SubscriptionsList />
    </div>
  )
}