import type { Agenda, AgendaItem } from '#/modules/dashboard/types'
import type { DoneItem } from '#/modules/today/types'

/** Share of today's work that is finished; overdue items count as today's work. */
const dayProgress = (agenda: Agenda, done: DoneItem[]) => {
  const left = agenda.overdue.length + agenda.today.length
  const total = done.length + left
  return { done: done.length, left, total, percent: total ? Math.round((done.length / total) * 100) : 0 }
}

/** Money due per currency over the given items (amounts in different currencies can't be added up). */
const moneyDue = (items: AgendaItem[]) => {
  const totals = new Map<string, number>()
  for (const { installment } of items)
    if (installment) totals.set(installment.currency, (totals.get(installment.currency) ?? 0) + installment.amount)
  return [...totals].map(([currency, amount]) => ({ currency, amount }))
}

export { dayProgress, moneyDue }
