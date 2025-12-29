import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useEffect } from 'react'
import { requireAdmin } from '../common/guards'
import { useClient, useUpdateClient } from '../features/clients/api'

const schema = z.object({
  balance: z.number().optional(),
  address: z.string().min(5, 'Адрес слишком короткий').optional(),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/clients/$id')({
  beforeLoad: () => requireAdmin(),
  parseParams: (params) => ({ id: z.string().min(1).parse(params.id) }),
  component: EditClientPage,
})

function EditClientPage() {
  const { id } = Route.useParams()
  const { data: client, isLoading, error } = useClient(id)
  const updateMutation = useUpdateClient()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    if (!client) return
    const numericBalance = parseFloat(String(client.balance).replace(/[^\d.-]/g, ''))
    reset({
      balance: Number.isFinite(numericBalance) ? numericBalance : 0,
      address: client.address,
    })
  }, [client, reset])

  if (isLoading) return <div className="p-6">Загрузка…</div>
  if (error) return <div className="p-6 text-red-600">Ошибка загрузки клиента</div>
  if (!client) return <div className="p-6 text-red-600">Клиент не найден</div>

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-2">Редактирование клиента #{id}</h1>
      <p className="text-sm text-gray-600 mb-6">
        {client.user?.name} {client.user?.surname} · {client.user?.email}
      </p>

      <form
        onSubmit={handleSubmit((data) => updateMutation.mutate({ id, data }))}
        className="space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Баланс</label>
          <input type="number" step="0.01" {...register('balance', { valueAsNumber: true })} className="w-full p-2 border rounded" />
          {errors.balance && <p className="text-red-500 text-xs mt-1">{errors.balance.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Адрес</label>
          <input {...register('address')} className="w-full p-2 border rounded" />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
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
