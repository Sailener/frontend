import { createFileRoute } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { requireAdmin } from '../common/guards'
import { useCreateUser } from '../features/users/api'

const schema = z.object({
  email: z.string().email('Некорректный email'),
  password: z.string().min(6, 'Пароль минимум 6 символов'),
  name: z.string().min(2, 'Имя обязательно'),
  surname: z.string().optional(),
  tel_number: z.string().optional().or(z.literal('')),
  role: z.enum(['USER', 'ADMINISTRATOR']),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/users/new')({
  beforeLoad: () => requireAdmin(),
  component: CreateUserPage,
})

function CreateUserPage() {
  const createMutation = useCreateUser()
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'USER' },
  })

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow mt-10 border border-gray-100">
      <h1 className="text-2xl font-bold mb-6">Новый пользователь</h1>

      <form onSubmit={handleSubmit((data) => createMutation.mutate(data))} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input {...register('email')} className="w-full p-2 border rounded" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Пароль</label>
          <input type="password" {...register('password')} className="w-full p-2 border rounded" />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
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
          {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>}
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
