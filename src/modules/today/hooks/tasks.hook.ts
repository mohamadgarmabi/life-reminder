import { useState } from 'react'
import { toast } from '#/components/toast'
import type { AgendaItem } from '#/modules/dashboard/types'
import { KIND } from '#/modules/dashboard/utils/dashboard.constants'
import { cn } from '#/modules/shell/utils/cn'
import { formatMoney, formatTime, relativeDay } from '#/modules/shell/utils/format'
import { t } from '#/modules/shell/utils/i18n'
import { completeTask } from '#/modules/today/apis/today.api'
import type { TaskRowProps, Undo } from '#/modules/today/types'

const showError = (e: unknown) => toast.error(e instanceof Error ? e.message : t('today.failed'))

/** "Installment · 4,500,000 Toman · Today", or with the time for a reminder. */
const taskDetail = (item: AgendaItem, now: Date) =>
  [
    KIND[item.kind].label,
    item.installment && formatMoney(item.installment.amount, item.installment.currency),
    relativeDay(item.day, now),
    item.at && formatTime(item.at),
  ]
    .filter(Boolean)
    .join(' · ')

/** Turns agenda items into checkable rows; completing one offers undo in a toast. */
const useTaskRows = (now: Date) => {
  const [busy, setBusy] = useState<ReadonlySet<string>>(new Set())

  const setItemBusy = (key: string, isBusy: boolean) =>
    setBusy((current) => {
      const next = new Set(current)
      if (isBusy) next.add(key)
      else next.delete(key)
      return next
    })

  const complete = async (item: AgendaItem) => {
    setItemBusy(item.key, true)
    try {
      const undo: Undo | null = await completeTask(item)
      if (undo)
        toast.success(t('today.completedToast', { title: item.title }), {
          action: { label: t('today.undo'), onAction: () => void undo().catch(showError) },
        })
      else toast.info(t('today.alreadyDone'))
    } catch (e) {
      showError(e)
    } finally {
      setItemBusy(item.key, false)
    }
  }

  return (items: AgendaItem[], isOverdue = false): (TaskRowProps & { key: string })[] =>
    items.map((item) => ({
      key: item.key,
      title: item.title,
      detail: taskDetail(item, now),
      detailClassName: cn('block truncate text-xs', isOverdue ? 'text-destructive' : 'text-muted-foreground'),
      to: KIND[item.kind].to,
      Icon: KIND[item.kind].icon,
      iconClassName: cn('grid size-9 shrink-0 place-items-center rounded-xl', KIND[item.kind].tone),
      completeLabel: t('today.complete', { title: item.title }),
      isBusy: busy.has(item.key),
      onComplete: () => void complete(item),
    }))
}

export { useTaskRows, taskDetail }
