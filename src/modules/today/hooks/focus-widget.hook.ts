import { toLocalDigits } from '#/modules/shell/utils/format'
import { t } from '#/modules/shell/utils/i18n'
import { useTaskRows } from '#/modules/today/hooks/tasks.hook'
import type { FocusWidgetProps } from '#/modules/today/types'
import { dayProgress } from '#/modules/today/utils/tasks'

/** Rows that fit the large tile; the rest are one tap away. */
const MAX_ROWS = 3

const useFocusWidget = ({ agenda, done, now }: FocusWidgetProps) => {
  const toRows = useTaskRows(now)
  const progress = dayProgress(agenda, done)
  const rows = [...toRows(agenda.overdue, true), ...toRows(agenda.today)].slice(0, MAX_ROWS)
  const idleLabel = progress.total ? t('today.allDone') : t('today.free')
  return {
    percent: progress.percent,
    percentLabel: t('today.percent', { n: toLocalDigits(progress.percent) }),
    statusLabel: progress.left ? t('today.left', { n: toLocalDigits(progress.left) }) : idleLabel,
    rows,
  }
}

export { useFocusWidget }
