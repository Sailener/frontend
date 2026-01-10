# Лабораторно-практична робота №8
## Full-stack інтеграція: розробка UI на базі професійного бойлерплейту (ISP Admin)

Мета: Пройти повний, реалістичний цикл розробки: від проєктування інтерфейсу до його інтеграції з REST API, використовуючи професійний набір інструментів. Навчитись керувати серверним станом за допомогою TanStack Query, будувати надійні форми з React Hook Form та Zod, та організовувати навігацію за допомогою TanStack Router.

Короткий опис
- Адмін-панель інтернет-провайдера (ISP Admin) з базовим CRUD для сутностей: Clients, Tariffs, Subscriptions, Devices, Users.
- Авторизація через endpoint /auth/login.
- UI: форми побудовані на React Hook Form + Zod; запити та кешування — TanStack Query.
- HTTP-клієнт — Axios з interceptor-ами для додавання токена та обробки 401.
- Роутинг — TanStack Router (генерація маршрутової карти в `src/routeTree.gen.ts`).

Швидкий старт
```sh
pnpm install
pnpm run dev
pnpm run build
pnpm run test
```
Реалізований функціонал (покликання на файли)

Сторінки та маршрути:
Логін: LoginPage — src/routes/login.tsx

Clients:
Список: src/routes/clients.tsx
Деталі: src/routes/clients.$id.tsx
Створення: src/routes/clients.new.tsx

Tariffs:
Список: src/routes/tariffs.tsx
Деталі: src/routes/tariffs.$id.tsx
Створення: src/routes/tariffs.new.tsx

Subscriptions:
Список: src/routes/subscriptions.tsx
Деталі: src/routes/subscriptions.$id.tsx
Створення: src/routes/subscriptions.new.tsx

Devices:
Список: src/routes/devices.tsx
Деталі: src/routes/devices.$id.tsx
Створення: src/routes/devices.new.tsx

Users:
Список: src/routes/users.tsx
Деталі: src/routes/users.$id.tsx
Створення: src/routes/users.new.tsx

Ключовий код — 1) Конфігурація Axios

Глобальний клієнт: apiClient — src/lib/axios.ts
Зберігання токена/ролі: useAuthStore — src/store/authStore.ts

Приклад:

```ts
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  // У проєкті токен підставляється "як є"
  // (якщо API очікує Bearer — зберігай токен вже з префіксом "Bearer ")
  if (token) config.headers.Authorization = token;
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```
Створені хуки для сутностей (TanStack Query)

Auth: useLogin — src/features/auth/api.ts

Clients: useClients, useClient, useCreateClient, useUpdateClient, useDeleteClient — src/features/clients/api.ts
Tariffs: useTariffs, useTariff, useCreateTariff, useUpdateTariff, useDeleteTariff — src/features/tariffs/api.ts
Subscriptions: useSubscriptions, useSubscription, useCreateSubscription, useUpdateSubscription, useDeleteSubscription — src/features/subscriptions/api.ts
Devices: useDevices, useDevice, useCreateDevice, useUpdateDevice, useDeleteDevice — src/features/devices/api.ts
Users: useUsers, useUser, useCreateUser, useUpdateUser, useDeleteUser — src/features/users/api.ts

Приклад:

```ts
export const useClients = () =>
  useQuery({ queryKey: ['clients'], queryFn: getClients });

export const useClient = (id: string) =>
  useQuery({
    queryKey: ['clients', id],
    queryFn: () => getClientById(id),
    enabled: !!id,
  });

export const useCreateClient = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: createClient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      navigate({ to: '/clients' });
    },
  });
};
```

Коментарі щодо особливостей реалізації та відомих проблем

Axios-interceptor використовує Zustand store для доступу до токена через useAuthStore.getState().
При 401 відбувається logout() (очищення токена/ролі); доступ до сторінок контролюється guard’ами (src/common/guards.ts), які редіректять на /login.
Генерація роутів: src/routeTree.gen.ts — автогенерований файл TanStack Router (оновлюється генератором, вручну не редагується).
