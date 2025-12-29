import { Link } from '@tanstack/react-router'
import { useDeleteTariff, useTariffs } from '../../features/tariffs/api'

type Props = {
  variant?: 'compact' | 'full'
  showAllLink?: boolean
}

export function TariffsList({ variant = 'compact', showAllLink = true }: Props) {
  const { data: tariffs, isLoading, error } = useTariffs()
  const deleteMutation = useDeleteTariff()

  if (isLoading) return <div className="p-4 text-purple-600 font-medium">Загрузка тарифов…</div>
  if (error) return <div className="p-4 text-red-600">Ошибка загрузки тарифов</div>

  const maxHeight = variant === 'compact' ? 'max-h-[400px]' : ''

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-purple-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-purple-50 to-white">
        <h2 className="font-bold text-lg text-gray-800">Тарифы ({tariffs?.length || 0})</h2>
        {showAllLink && (
          <Link
            to="/tariffs"
            className="text-xs font-medium text-purple-600 hover:text-purple-800 hover:underline uppercase tracking-wide"
          >
            Смотреть все
          </Link>
        )}
      </div>

      <div className={`divide-y divide-gray-100 ${maxHeight} overflow-y-auto`}>
        {tariffs?.map((t) => (
          <div key={t.id} className="p-4 hover:bg-purple-50/50 transition flex justify-between items-center group">
            <div>
              <div className="font-bold text-gray-800 group-hover:text-purple-700">
                {t.name}{' '}
                {!t.isActive && <span className="text-xs text-gray-400 font-medium">(inactive)</span>}
              </div>
              <div className="text-xs text-gray-500">
                {t.price}₴ · {t.speed} Mbps ·{' '}
                {t.trafficLimit === null ? 'Безлимит' : `${t.trafficLimit} GB`}
              </div>
            </div>

            <div className="text-right">
              <div className="flex gap-3 justify-end mt-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                <Link
                  to="/tariffs/$id"
                  params={{ id: String(t.id) }}
                  className="text-purple-500 hover:text-purple-700 font-medium"
                >
                  ИЗМЕНИТЬ
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Удалить тариф?')) deleteMutation.mutate(t.id)
                  }}
                  className="text-gray-400 hover:text-red-500 font-medium"
                >
                  УДАЛИТЬ
                </button>
              </div>
            </div>
          </div>
        ))}

        {!tariffs?.length && <div className="p-4 text-sm text-gray-500">Пока пусто</div>}
      </div>
    </div>
  )
}
