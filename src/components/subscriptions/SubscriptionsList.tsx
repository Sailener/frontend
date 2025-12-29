import { Link } from '@tanstack/react-router'
import { useDeleteSubscription, useSubscriptions } from '../../features/subscriptions/api'

type Props = {
  variant?: 'compact' | 'full'
  showAllLink?: boolean
}

export function SubscriptionsList({ variant = 'compact', showAllLink = true }: Props) {
  const { data: subs, isLoading, error } = useSubscriptions()
  const deleteMutation = useDeleteSubscription()

  if (isLoading) return <div className="p-4 text-purple-600 font-medium">Загрузка подписок…</div>
  if (error) return <div className="p-4 text-red-600">Ошибка загрузки подписок</div>

  const maxHeight = variant === 'compact' ? 'max-h-[400px]' : ''

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-purple-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-purple-50 to-white">
        <h2 className="font-bold text-lg text-gray-800">Подписки ({subs?.length || 0})</h2>
        {showAllLink && (
          <Link
            to="/subscriptions"
            className="text-xs font-medium text-purple-600 hover:text-purple-800 hover:underline uppercase tracking-wide"
          >
            Смотреть все
          </Link>
        )}
      </div>

      <div className={`divide-y divide-gray-100 ${maxHeight} overflow-y-auto`}>
        {subs?.map((s) => (
          <div key={s.id} className="p-4 hover:bg-purple-50/50 transition flex justify-between items-center group">
            <div className="min-w-0">
              <div className="font-bold text-gray-800 truncate group-hover:text-purple-700">
                {s.clientName}
              </div>
              <div className="text-xs text-gray-500">
                Тариф: <span className="font-medium">{s.tariff?.name}</span> · {s.tariff?.price}₴ · {s.tariff?.speed} Mbps
              </div>
              <div className="text-xs text-gray-400 mt-0.5">
                {s.endDate ? `До ${s.endDate.split('T')[0]}` : 'Бессрочно'}
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs text-gray-500">#{s.id}</div>
              <div className="flex gap-3 justify-end mt-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                <Link
                  to="/subscriptions/$id"
                  params={{ id: String(s.id) }}
                  className="text-purple-500 hover:text-purple-700 font-medium"
                >
                  ИЗМЕНИТЬ
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Удалить подписку?')) deleteMutation.mutate(s.id)
                  }}
                  className="text-gray-400 hover:text-red-500 font-medium"
                >
                  УДАЛИТЬ
                </button>
              </div>
            </div>
          </div>
        ))}

        {!subs?.length && <div className="p-4 text-sm text-gray-500">Пока пусто</div>}
      </div>
    </div>
  )
}
