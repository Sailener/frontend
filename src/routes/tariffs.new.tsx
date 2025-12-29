import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { requireAdmin } from '../common/guards'
import { useCreateTariff } from '../features/tariffs/api'

const schema = z.object({
  name: z.string().min(3, 'Название слишком короткое'),
  price: z.number().positive('Цена должна быть > 0'),
  speed: z.number().positive('Скорость должна быть > 0'),
  traffic_limit: z.number().nullable().optional(),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/tariffs/new')({
  beforeLoad: () => requireAdmin(),
  component: CreateTariffPage,
})

function CreateTariffPage() {
  const createMutation = useCreateTariff()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-6">Новый тариф</h1>

      <form
        onSubmit={handleSubmit((data) =>
          createMutation.mutate({
            ...data,
            traffic_limit: data.traffic_limit ?? null,
          }),
        )}
        className="space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Название</label>
          <input {...register('name')} className="w-full p-2 border rounded" placeholder="Super Plan" />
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
            placeholder="Пусто = безлимит"
          />
          {errors.traffic_limit && <p className="text-red-500 text-xs mt-1">{errors.traffic_limit.message}</p>}
        </div>

        <button
          type="submit"
          disabled={createMutation.isPending}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-60"
        >
          {createMutation.isPending ? 'Сохранение…' : 'Создать тариф'}
        </button>
      </form>
    </div>
  )
}
