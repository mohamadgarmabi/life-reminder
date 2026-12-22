import { AlertTriangle, Bell, CalendarDays, CalendarCheck, Flower2, SprayCan, Target, Wallet } from 'lucide-react'
import type {
  Agenda,
  AgendaKindMeta,
  AgendaItem,
  AgendaWidgetProps,
  QuickActionProps,
  WidgetId,
} from '#/modules/dashboard/types'
import { t } from '#/modules/shell/utils/i18n'
import type { MessageKey } from '#/modules/shell/utils/i18n'

// `label` is read lazily so t() runs in the current language, never at module load; settings' analysis reads it too.
const kindMeta = (meta: Omit<AgendaKindMeta, 'label'>, key: MessageKey) =>
  Object.defineProperty(meta, 'label', { get: () => t(key), enumerable: true }) as AgendaKindMeta

/** One colour per kind of thing, the same everywhere it appears. */
const TONE = {
  installment: 'bg-blue-500/12 text-blue-700 dark:text-blue-400',
  plant: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400',
  mist: 'bg-sky-500/12 text-sky-700 dark:text-sky-400',
  reminder: 'bg-orange-500/12 text-orange-700 dark:text-orange-400',
  plan: 'bg-pink-500/12 text-pink-700 dark:text-pink-400',
} as const

const KIND: Record<AgendaItem['kind'], AgendaKindMeta> = {
  installment: kindMeta({ icon: Wallet, to: '/installments', tone: TONE.installment }, 'dashboard.kind.installment'),
  plant: kindMeta({ icon: Flower2, to: '/plants', tone: TONE.plant }, 'dashboard.kind.plant'),
  mist: kindMeta({ icon: SprayCan, to: '/plants', tone: TONE.mist }, 'dashboard.kind.mist'),
  reminder: kindMeta({ icon: Bell, to: '/reminders', tone: TONE.reminder }, 'dashboard.kind.reminder'),
}

const QUICK_ACTIONS: QuickActionProps[] = [
  { to: '/installments', icon: Wallet, tone: TONE.installment, labelKey: 'dashboard.quick.installment' },
  { to: '/plants', icon: Flower2, tone: TONE.plant, labelKey: 'dashboard.quick.plant' },
  { to: '/reminders', icon: Bell, tone: TONE.reminder, labelKey: 'dashboard.quick.reminder' },
  { to: '/plans', icon: Target, tone: TONE.plan, labelKey: 'dashboard.quick.plan' },
]

const AGENDA_WIDGETS: Record<keyof Agenda, Pick<AgendaWidgetProps, 'titleKey' | 'icon' | 'emptyKey' | 'danger'>> = {
  overdue: {
    titleKey: 'dashboard.agenda.overdue',
    icon: AlertTriangle,
    emptyKey: 'dashboard.agenda.overdueEmpty',
    danger: true,
  },
  today: { titleKey: 'dashboard.agenda.today', icon: CalendarCheck, emptyKey: 'dashboard.agenda.todayEmpty' },
  upcoming: { titleKey: 'dashboard.agenda.upcoming', icon: CalendarDays, emptyKey: 'dashboard.agenda.upcomingEmpty' },
}

/** Names used in edit-mode button labels. */
const WIDGET_LABEL: Record<WidgetId, MessageKey> = {
  focus: 'dashboard.widget.focus',
  dollar: 'dashboard.widget.dollar',
  gold: 'dashboard.widget.gold',
  date: 'dashboard.widget.date',
  quick: 'dashboard.widget.quick',
  overdue: 'dashboard.widget.overdue',
  today: 'dashboard.widget.today',
  upcoming: 'dashboard.widget.upcoming',
  games: 'dashboard.widget.games',
  plants: 'dashboard.widget.plants',
  plans: 'dashboard.widget.plans',
}

/** Size names in the resize button label. */
const SIZE_LABEL = {
  mini: 'dashboard.size.mini',
  small: 'dashboard.size.small',
  large: 'dashboard.size.large',
} as const

export { KIND, QUICK_ACTIONS, AGENDA_WIDGETS, WIDGET_LABEL, SIZE_LABEL }
