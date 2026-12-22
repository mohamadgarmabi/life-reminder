import type { LucideIcon } from 'lucide-react'
import type { Agenda, AgendaItem, AgendaRoute, WidgetSize } from '#/modules/dashboard/types'

/** Something already finished today, read from the payment, care and reminder logs. */
interface DoneItem {
  key: string
  kind: AgendaItem['kind']
  title: string
  at: Date
}

/** Takes back a completed task. */
type Undo = () => Promise<void>

interface TaskRowProps {
  title: string
  detail: string
  detailClassName: string
  to: AgendaRoute
  Icon: LucideIcon
  iconClassName: string
  completeLabel: string
  isBusy: boolean
  onComplete: () => void
}

interface FocusWidgetProps {
  size: WidgetSize
  agenda: Agenda
  done: DoneItem[]
  now: Date
}

export type { DoneItem, Undo, TaskRowProps, FocusWidgetProps }
