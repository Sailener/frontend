import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useEffect } from 'react'
import { requireAdmin } from '../common/guards'
import { useSubscription, useUpdateSubscription } from '../features/subscriptions/api'
import { useTariffs } from '../features/tariffs/api'

const schema = z.object({
  tariffId: z.number().int().positive().optional(),
  end_date: z.string().optional().nullable(),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/subscriptions/$id')({
  beforeLoad: () => requireAdmin(),
  parseParams: (params) => ({ id: z.string().min(1).parse(params.id) }),
  component: EditSubPage,
})

function EditSubPage() {
  const { id } = Route.useParams()
  const { data: subscription, isLoading, error } = useSubscription(id)
  const { data: tariffs } = useTariffs()
  const updateMutation = useUpdateSubscription()

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      tariffId: undefined,
      end_date: null,
    },
  })

  useEffect(() => {
    if (!subscription) return
    reset({
      tariffId: subscription.tariff?.id,
      end_date: subscription.endDate ? subscription.endDate.split('T')[0] : null,
    })
  }, [subscription, reset])

  if (isLoading) return <div className="p-6">Загрузка…</div>
  if (error) return <div className="p-6 text-red-600">Ошибка загрузки подписки</div>
  if (!subscription) return <div className="p-6 text-red-600">Подписка не найдена</div>

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-2">Управление подпиской #{id}</h1>
      <p className="mb-6 text-gray-600">Клиент: {subscription.clientName}</p>

      <form
        onSubmit={handleSubmit((data) => updateMutation.mutate({ id, data: {
          tariffId: data.tariffId,
          end_date: data.end_date === '' ? null : data.end_date ?? null,
        } }))}
        className="space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Сменить тариф</label>
          <select
            {...register('tariffId', { valueAsNumber: true })}
            className="w-full p-2 border rounded"
            defaultValue={subscription.tariff?.id}
          >
            {tariffs?.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} — {t.price}₴
              </option>
            ))}
          </select>
          {errors.tariffId && <p className="text-red-500 text-xs mt-1">{errors.tariffId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Дата окончания</label>
          <input type="date" {...register('end_date')} className="w-full p-2 border rounded" />
          {errors.end_date && <p className="text-red-500 text-xs mt-1">{errors.end_date.message}</p>}
          <p className="text-xs text-gray-500 mt-1">Оставьте пустым, если бессрочно</p>
        </div>

        <button
          type="submit"
          disabled={updateMutation.isPending}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-60"
        >
          {updateMutation.isPending ? 'Сохранение…' : 'Сохранить'}
        </button>
      </form>
    </div>
  )
}
