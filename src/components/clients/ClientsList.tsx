import { Link } from '@tanstack/react-router'
import { useClients, useDeleteClient } from '../../features/clients/api'

type Props = {
  variant?: 'compact' | 'full'
  showAllLink?: boolean
}

export function ClientsList({ variant = 'compact', showAllLink = true }: Props) {
  const { data: clients, isLoading, error } = useClients()
  const deleteMutation = useDeleteClient()

  if (isLoading) return <div className="p-4 text-purple-600 font-medium">Загрузка клиентов…</div>
  if (error) return <div className="p-4 text-red-600">Ошибка загрузки клиентов</div>

  const maxHeight = variant === 'compact' ? 'max-h-[400px]' : ''

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-purple-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-purple-50 to-white">
        <h2 className="font-bold text-lg text-gray-800">Клиенты ({clients?.length || 0})</h2>
        {showAllLink && (
          <Link
            to="/clients"
            className="text-xs font-medium text-purple-600 hover:text-purple-800 hover:underline uppercase tracking-wide"
          >
            Смотреть всех
          </Link>
        )}
      </div>

      <div className={`divide-y divide-gray-100 ${maxHeight} overflow-y-auto`}>
        {clients?.map((c) => (
          <div
            key={c.id}
            className="p-4 hover:bg-purple-50/50 transition flex justify-between items-center group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-lg border border-purple-200">
                {(c.user?.name?.[0] || '?').toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-gray-800 group-hover:text-purple-700 transition">
                  {c.user?.name} {c.user?.surname}
                </div>
                <div className="text-xs text-gray-500">{c.user?.email}</div>
                <div className="text-xs text-gray-400 mt-0.5">{c.address}</div>
              </div>
            </div>

            <div className="text-right">
              <div
                className={`font-bold text-lg ${
                  parseFloat(String(c.balance).replace(/[^\d.-]/g, '')) < 0
                    ? 'text-red-500'
                    : 'text-lime-600'
                }`}
              >
                {c.balance}
              </div>

              <div className="flex gap-3 justify-end mt-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                <Link
                  to="/clients/$id"
                  params={{ id: String(c.id) }}
                  className="text-purple-500 hover:text-purple-700 font-medium"
                >
                  ИЗМЕНИТЬ
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Удалить клиента?')) deleteMutation.mutate(c.id)
                  }}
                  className="text-gray-400 hover:text-red-500 font-medium"
                >
                  УДАЛИТЬ
                </button>
              </div>
            </div>
          </div>
        ))}

        {!clients?.length && <div className="p-4 text-sm text-gray-500">Пока пусто</div>}
      </div>
    </div>
  )
}
