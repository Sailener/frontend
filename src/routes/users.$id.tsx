import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useEffect } from 'react'
import { requireAdmin } from '../common/guards'
import { useUser, useUpdateUser } from '../features/users/api'

const schema = z.object({
  email: z.string().email('Некорректный email').optional(),
  name: z.string().min(2, 'Имя слишком короткое').optional(),
  surname: z.string().optional(),
  tel_number: z.string().optional(),
  role: z.enum(['USER', 'ADMINISTRATOR']).optional(),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/users/$id')({
  beforeLoad: () => requireAdmin(),
  parseParams: (params) => ({ id: z.string().min(1).parse(params.id) }),
  component: EditUserPage,
})

function EditUserPage() {
  const { id } = Route.useParams()
  const { data: user, isLoading, error } = useUser(id)
  const updateMutation = useUpdateUser()

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    if (!user) return
    reset({
      email: user.email,
      name: user.name,
      surname: user.surname,
      tel_number: user.tel_number,
      role: user.role === 'ADMINISTRATOR' ? 'ADMINISTRATOR' : 'USER',
    })
  }, [user, reset])

  if (isLoading) return <div className="p-6">Загрузка…</div>
  if (error) return <div className="p-6 text-red-600">Ошибка загрузки пользователя</div>
  if (!user) return <div className="p-6 text-red-600">Пользователь не найден</div>

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-6">Редактирование пользователя #{id}</h1>

      <form onSubmit={handleSubmit((data) => updateMutation.mutate({ id, data }))} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input {...register('email')} className="w-full p-2 border rounded" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Имя</label>
          <input {...register('name')} className="w-full p-2 border rounded" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Фамилия</label>
          <input {...register('surname')} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Телефон</label>
          <input {...register('tel_number')} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Роль</label>
          <select {...register('role')} className="w-full p-2 border rounded">
            <option value="USER">Пользователь</option>
            <option value="ADMINISTRATOR">Администратор</option>
          </select>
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
