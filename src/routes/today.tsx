import { createFileRoute } from '@tanstack/react-router'
import TodayView from '#/modules/today/views/today-view'

const TodayRoute = () => <TodayView />

export const Route = createFileRoute('/today')({
  component: TodayRoute,
})
