import { createFileRoute } from '@tanstack/react-router'
import { requireAdmin } from '../common/guards'
import { Home } from '../components/layout/Home'

export const Route = createFileRoute('/')({
  beforeLoad: () => requireAdmin(),
  component: () => <Home />,
})
