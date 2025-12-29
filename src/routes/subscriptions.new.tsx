import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { requireAdmin } from '../common/guards'
import { useCreateSubscription } from '../features/subscriptions/api'
import { useClients } from '../features/clients/api'
import { useTariffs } from '../features/tariffs/api'

const schema = z.object({
  clientId: z.number().int().positive('Выберите клиента'),
  tariffId: z.number().int().positive('Выберите тариф'),
  start_date: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/subscriptions/new')({
  beforeLoad: () => requireAdmin(),
  component: CreateSubPage,
})

function CreateSubPage() {
  const createMutation = useCreateSubscription()
  const { data: clients, isLoading: clientsLoading } = useClients()
  const { data: tariffs, isLoading: tariffsLoading } = useTariffs()

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-6">Оформить подписку</h1>

      <form onSubmit={handleSubmit((data) => createMutation.mutate(data))} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Клиент</label>
          <select
            {...register('clientId', { valueAsNumber: true })}
            className="w-full p-2 border rounded"
            defaultValue=""
            disabled={clientsLoading}
          >
            <option value="">Выберите клиента…</option>
            {clients?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.user?.name} {c.user?.surname} ({c.address})
              </option>
            ))}
          </select>
          {errors.clientId && <p className="text-red-500 text-xs mt-1">{errors.clientId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Тариф</label>
          <select
            {...register('tariffId', { valueAsNumber: true })}
            className="w-full p-2 border rounded"
            defaultValue=""
            disabled={tariffsLoading}
          >
            <option value="">Выберите тариф…</option>
            {tariffs?.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} — {t.price}₴
              </option>
            ))}
          </select>
          {errors.tariffId && <p className="text-red-500 text-xs mt-1">{errors.tariffId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Дата начала (опционально)</label>
          <input type="date" {...register('start_date')} className="w-full p-2 border rounded" />
        </div>

        <button
          type="submit"
          disabled={createMutation.isPending}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-60"
        >
          {createMutation.isPending ? 'Создание…' : 'Подписать'}
        </button>
      </form>
    </div>
  )
}
