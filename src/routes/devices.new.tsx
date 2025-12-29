import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { requireAdmin } from '../common/guards'
import { useCreateDevice } from '../features/devices/api'

const schema = z.object({
  model: z.string().min(1, 'Введите модель'),
  ip_address: z.string().min(7, 'Слишком короткий IP'),
  mac_address: z.string().min(10, 'Слишком короткий MAC'),
  location: z.string().min(1, 'Введите локацию'),
  typeId: z.number().int().positive('Выберите тип'),
  statusId: z.number().int().positive('Выберите статус'),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/devices/new')({
  beforeLoad: () => requireAdmin(),
  component: CreateDevicePage,
})

function CreateDevicePage() {
  const createMutation = useCreateDevice()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      typeId: 1,
      statusId: 1,
    },
  })

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-6">Новое устройство</h1>

      <form onSubmit={handleSubmit((data) => createMutation.mutate(data))} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Модель</label>
          <input {...register('model')} className="w-full p-2 border rounded" />
          {errors.model && <p className="text-red-500 text-xs mt-1">{errors.model.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">IP адрес</label>
          <input {...register('ip_address')} className="w-full p-2 border rounded" placeholder="192.168.0.1" />
          {errors.ip_address && <p className="text-red-500 text-xs mt-1">{errors.ip_address.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">MAC адрес</label>
          <input {...register('mac_address')} className="w-full p-2 border rounded" placeholder="AA:BB:CC:11:22:33" />
          {errors.mac_address && <p className="text-red-500 text-xs mt-1">{errors.mac_address.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Локация</label>
          <input {...register('location')} className="w-full p-2 border rounded" />
          {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Тип</label>
          <select {...register('typeId', { valueAsNumber: true })} className="w-full p-2 border rounded">
            <option value={1}>Router</option>
            <option value={2}>Switch</option>
            <option value={3}>Modem</option>
          </select>
          {errors.typeId && <p className="text-red-500 text-xs mt-1">{errors.typeId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Статус</label>
          <select {...register('statusId', { valueAsNumber: true })} className="w-full p-2 border rounded">
            <option value={1}>Active</option>
            <option value={2}>Offline</option>
            <option value={3}>Repair</option>
          </select>
          {errors.statusId && <p className="text-red-500 text-xs mt-1">{errors.statusId.message}</p>}
        </div>

        <button
          type="submit"
          disabled={createMutation.isPending}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-60"
        >
          {createMutation.isPending ? 'Создание…' : 'Добавить'}
        </button>
      </form>
    </div>
  )
}
