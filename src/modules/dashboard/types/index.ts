import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Installment } from '#/modules/installments/types'
import type { Plant } from '#/modules/plants/types'
import type { Reminder } from '#/modules/reminders/types'
import type { IsoDate } from '#/modules/shell/types'
import type { Settings } from '#/modules/settings/types'
import type { MessageKey } from '#/modules/shell/utils/i18n'

interface AgendaItem {
  key: string
  kind: 'installment' | 'plant' | 'mist' | 'reminder'
  title: string
  day: IsoDate
  /** Exact time for reminders; date-only items sort at the start of their day. */
  at: Date | null
  /** The record behind the item (one of these), so it can be completed in place. */
  installment?: Installment
  plant?: Plant
  reminder?: Reminder
}

interface Agenda {
  overdue: AgendaItem[]
  today: AgendaItem[]
  upcoming: AgendaItem[]
}

type AgendaRoute = '/installments' | '/plants' | '/reminders'

interface AgendaKindMeta {
  icon: LucideIcon
  to: AgendaRoute
  /** Icon tile colours. */
  tone: string
  label: string
}

interface QuickActionProps {
  to: AgendaRoute | '/plans'
  icon: LucideIcon
  tone: string
  labelKey: MessageKey
}

interface AgendaSectionProps {
  titleKey: MessageKey
  items: AgendaItem[]
  now: Date
  emptyKey: MessageKey
  danger?: boolean
}

type WidgetConfig = Settings['widgets'][number]
type WidgetId = WidgetConfig['id']
type WidgetSize = WidgetConfig['size']

interface WidgetProps {
  config: WidgetConfig
  editing: boolean
  onMove: (from: WidgetId, to: WidgetId) => void
  onToggleSize: (id: WidgetId) => void
  onLongPress: () => void
  children: ReactNode
}

interface AgendaWidgetProps extends AgendaSectionProps {
  size: WidgetSize
  icon: LucideIcon
}

export type {
  AgendaItem,
  Agenda,
  AgendaRoute,
  AgendaKindMeta,
  QuickActionProps,
  AgendaSectionProps,
  WidgetConfig,
  WidgetId,
  WidgetSize,
  WidgetProps,
  AgendaWidgetProps,
}
