import { Link } from '@tanstack/react-router'
import { useDeleteUser, useUsers } from '../../features/users/api'

type Props = {
  variant?: 'compact' | 'full'
  showAllLink?: boolean
}

export function UsersList({ variant = 'compact', showAllLink = true }: Props) {
  const { data: users, isLoading, error } = useUsers()
  const deleteMutation = useDeleteUser()

  if (isLoading) return <div className="p-4 text-purple-600 font-medium">Загрузка пользователей…</div>
  if (error) return <div className="p-4 text-red-600">Ошибка загрузки пользователей</div>

  const maxHeight = variant === 'compact' ? 'max-h-[400px]' : ''

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-purple-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-purple-50 to-white">
        <h2 className="font-bold text-lg text-gray-800">Пользователи ({users?.length || 0})</h2>
        {showAllLink && (
          <Link
            to="/users"
            className="text-xs font-medium text-purple-600 hover:text-purple-800 hover:underline uppercase tracking-wide"
          >
            Смотреть всех
          </Link>
        )}
      </div>

      <div className={`divide-y divide-gray-100 ${maxHeight} overflow-y-auto`}>
        {users?.map((u) => (
          <div key={u.id} className="p-4 hover:bg-purple-50/50 transition flex justify-between items-center group">
            <div className="min-w-0">
              <div className="font-bold text-gray-800 truncate group-hover:text-purple-700">
                {u.name} {u.surname}
              </div>
              <div className="text-xs text-gray-500 truncate">{u.email}</div>
              <div className="text-xs text-gray-400 mt-0.5">{u.role}</div>
            </div>

            <div className="text-right">
              <div className="flex gap-3 justify-end mt-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                <Link
                  to="/users/$id"
                  params={{ id: String(u.id) }}
                  className="text-purple-500 hover:text-purple-700 font-medium"
                >
                  ИЗМЕНИТЬ
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Удалить пользователя?')) deleteMutation.mutate(u.id)
                  }}
                  className="text-gray-400 hover:text-red-500 font-medium"
                >
                  УДАЛИТЬ
                </button>
              </div>
            </div>
          </div>
        ))}

        {!users?.length && <div className="p-4 text-sm text-gray-500">Пока пусто</div>}
      </div>
    </div>
  )
}
