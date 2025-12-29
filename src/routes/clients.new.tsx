import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { requireAdmin } from '../common/guards'
import { useCreateClient } from '../features/clients/api'
import { useUsers } from '../features/users/api'

const schema = z.object({
  userId: z.number().int().positive('Выберите пользователя'),
  balance: z.number(),
  address: z.string().min(5, 'Адрес слишком короткий'),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/clients/new')({
  beforeLoad: () => requireAdmin(),
  component: CreateClientPage,
})

function CreateClientPage() {
  const createMutation = useCreateClient()
  const { data: users, isLoading: usersLoading } = useUsers()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      balance: 0,
    },
  })

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-6">Новый клиент</h1>

      <form onSubmit={handleSubmit((data) => createMutation.mutate(data))} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Пользователь</label>
          <select
            {...register('userId', { valueAsNumber: true })}
            className="w-full p-2 border rounded"
            defaultValue=""
            disabled={usersLoading}
          >
            <option value="">Выберите пользователя…</option>
            {users?.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} {u.surname} ({u.email})
              </option>
            ))}
          </select>
          {errors.userId && <p className="text-red-500 text-xs mt-1">{errors.userId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Баланс</label>
          <input
            type="number"
            step="0.01"
            {...register('balance', { valueAsNumber: true })}
            className="w-full p-2 border rounded"
          />
          {errors.balance && <p className="text-red-500 text-xs mt-1">{errors.balance.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Адрес</label>
          <input {...register('address')} className="w-full p-2 border rounded" />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
        </div>

        <button
          type="submit"
          disabled={createMutation.isPending}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-60"
        >
          {createMutation.isPending ? 'Создание…' : 'Создать'}
        </button>
      </form>
    </div>
  )
}
