import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useEffect } from 'react'
import { requireAdmin } from '../common/guards'
import { useDevice, useUpdateDevice } from '../features/devices/api'

const schema = z.object({
  model: z.string().min(1, 'Введите модель').optional(),
  location: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/devices/$id')({
  beforeLoad: () => requireAdmin(),
  parseParams: (params) => ({ id: z.string().min(1).parse(params.id) }),
  component: EditDevicePage,
})

function EditDevicePage() {
  const { id } = Route.useParams()
  const { data: device, isLoading, error } = useDevice(id)
  const updateMutation = useUpdateDevice()

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    if (!device) return
    reset({
      model: device.model,
      location: device.location,
    })
  }, [device, reset])

  if (isLoading) return <div className="p-6">Загрузка…</div>
  if (error) return <div className="p-6 text-red-600">Ошибка загрузки устройства</div>
  if (!device) return <div className="p-6 text-red-600">Устройство не найдено</div>

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-2">Устройство: {device.ip}</h1>
      <p className="text-sm text-gray-600 mb-6">MAC: {device.mac} · {device.type} · {device.status}</p>

      <form onSubmit={handleSubmit((data) => updateMutation.mutate({ id, data }))} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Модель</label>
          <input {...register('model')} className="w-full p-2 border rounded" />
          {errors.model && <p className="text-red-500 text-xs mt-1">{errors.model.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Локация</label>
          <input {...register('location')} className="w-full p-2 border rounded" />
          {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
        </div>

        <button
          type="submit"
          disabled={updateMutation.isPending}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-60"
        >
          {updateMutation.isPending ? 'Сохранение…' : 'Обновить'}
        </button>
      </form>
    </div>
  )
}
