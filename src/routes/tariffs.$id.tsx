import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useEffect } from 'react'
import { requireAdmin } from '../common/guards'
import { useTariff, useUpdateTariff } from '../features/tariffs/api'

const schema = z.object({
  name: z.string().min(3).optional(),
  price: z.number().positive().optional(),
  speed: z.number().positive().optional(),
  traffic_limit: z.number().nullable().optional(),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/tariffs/$id')({
  beforeLoad: () => requireAdmin(),
  parseParams: (params) => ({ id: z.string().min(1).parse(params.id) }),
  component: EditTariffPage,
})

function EditTariffPage() {
  const { id } = Route.useParams()
  const { data: tariff, isLoading, error } = useTariff(id)
  const updateMutation = useUpdateTariff()

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    if (!tariff) return
    reset({
      name: tariff.name,
      price: tariff.price,
      speed: tariff.speed,
      traffic_limit: tariff.trafficLimit,
    })
  }, [tariff, reset])

  if (isLoading) return <div className="p-6">Загрузка…</div>
  if (error) return <div className="p-6 text-red-600">Ошибка загрузки тарифа</div>
  if (!tariff) return <div className="p-6 text-red-600">Тариф не найден</div>

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-6">Редактирование: {tariff.name}</h1>

      <form
        onSubmit={handleSubmit((data) =>
          updateMutation.mutate({
            id,
            data: {
              ...data,
              traffic_limit: data.traffic_limit ?? null,
            },
          }),
        )}
        className="space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Название</label>
          <input {...register('name')} className="w-full p-2 border rounded" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Цена (UAH)</label>
          <input type="number" {...register('price', { valueAsNumber: true })} className="w-full p-2 border rounded" />
          {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Скорость (Mbit/s)</label>
          <input type="number" {...register('speed', { valueAsNumber: true })} className="w-full p-2 border rounded" />
          {errors.speed && <p className="text-red-500 text-xs mt-1">{errors.speed.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Лимит трафика (GB)</label>
          <input
            type="number"
            {...register('traffic_limit', {
              setValueAs: (v) => (v === '' || v === undefined ? null : Number(v)),
            })}
            className="w-full p-2 border rounded"
          />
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
