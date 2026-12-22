import type { AgendaItem } from '#/modules/dashboard/types'
import { buildAgenda } from '#/modules/dashboard/utils/agenda'
import { KIND } from '#/modules/dashboard/utils/dashboard.constants'
import { useLiveQuery } from '#/modules/database/hooks/database.hook'
import { installmentRepo } from '#/modules/installments/apis/installments.api'
import { plantRepo } from '#/modules/plants/apis/plants.api'
import { reminderRepo } from '#/modules/reminders/apis/reminders.api'
import { useNow } from '#/modules/shell/hooks/now.hook'
import { cn } from '#/modules/shell/utils/cn'
import { toIsoDate } from '#/modules/shell/utils/dates'
import { formatDateLong, formatMoney, formatTime, toLocalDigits } from '#/modules/shell/utils/format'
import { t } from '#/modules/shell/utils/i18n'
import { loadDone } from '#/modules/today/apis/today.api'
import { taskDetail, useTaskRows } from '#/modules/today/hooks/tasks.hook'
import { dayProgress, moneyDue } from '#/modules/today/utils/tasks'

const EMPTY = { overdue: [], today: [], upcoming: [] }

const iconStyles = (kind: AgendaItem['kind']) =>
  cn('grid size-9 shrink-0 place-items-center rounded-xl', KIND[kind].tone)

const useToday = () => {
  const now = useNow()
  // Re-read when the day changes, so yesterday's finished tasks don't linger past midnight.
  const q = useLiveQuery(async () => {
    const [installments, plants, reminders] = await Promise.all([
      installmentRepo.list(),
      plantRepo.list(),
      reminderRepo.list(),
    ])
    const data = { installments, plants, reminders }
    return { data, done: await loadDone(data, new Date()) }
  }, [toIsoDate(now)])
  const toRows = useTaskRows(now)

  const agenda = q.data ? buildAgenda(q.data.data, now) : EMPTY
  const done = q.data?.done ?? []
  const progress = dayProgress(agenda, done)
  const isReady = q.status === 'success'
  const money = moneyDue([...agenda.overdue, ...agenda.today, ...agenda.upcoming])
    .map((m) => formatMoney(m.amount, m.currency))
    .join(t('today.moneyAnd'))

  return {
    dateLabel: formatDateLong(now),
    isLoading: q.status === 'loading',
    error: q.status === 'error' ? q.error : undefined,
    hasProgress: isReady && progress.total > 0,
    isFree: isReady && progress.total === 0,
    percent: progress.percent,
    percentLabel: t('today.percent', { n: toLocalDigits(progress.percent) }),
    progressLabel: t('today.progress', { done: toLocalDigits(progress.done), total: toLocalDigits(progress.total) }),
    statusLabel: progress.left ? t('today.left', { n: toLocalDigits(progress.left) }) : t('today.allDone'),
    sections: [
      { key: 'overdue', title: t('today.overdue'), rows: toRows(agenda.overdue, true) },
      { key: 'today', title: t('today.today'), rows: toRows(agenda.today) },
    ].filter((s) => s.rows.length > 0),
    done: done.map((d) => ({
      key: d.key,
      title: d.title,
      detail: `${KIND[d.kind].label} · ${formatTime(d.at)}`,
    })),
    hasDone: done.length > 0,
    isReady,
    moneyLabel: money && t('today.moneyDue', { amount: money }),
    upcoming: agenda.upcoming.map((item) => ({
      key: item.key,
      title: item.title,
      detail: taskDetail(item, now),
      to: KIND[item.kind].to,
      Icon: KIND[item.kind].icon,
      iconClassName: iconStyles(item.kind),
    })),
    isWeekEmpty: isReady && agenda.upcoming.length === 0,
  }
}

export { useToday }
