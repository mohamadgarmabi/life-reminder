import { addMonths, getDaysInMonth, setDate, startOfMonth } from 'date-fns-jalali'
import { daysBetween, parseIsoDate, toIsoDate } from '#/modules/shell/utils/dates'
import { localMonth, localYear } from '#/modules/shell/utils/format'
import { type IsoDate } from '#/modules/shell/types'
import type { Installment } from '#/modules/installments/types'
import type { InstallmentStatus } from '#/modules/installments/types'

type Schedule = Pick<Installment, 'startDate' | 'dueDay'>

/** Due day inside the Jalali month containing `monthStart`, clamped to the month's length. */
const dueInMonth = (monthStart: Date, dueDay: number) =>
  setDate(monthStart, Math.min(dueDay, getDaysInMonth(monthStart)))

const paymentDueDate = (inst: Schedule, index: number): IsoDate => {
  const start = parseIsoDate(inst.startDate)
  const firstMonth = startOfMonth(start)
  const offset = dueInMonth(firstMonth, inst.dueDay) < start ? 1 : 0
  return toIsoDate(dueInMonth(addMonths(firstMonth, index + offset), inst.dueDay))
}

const remainingPayments = (inst: Installment) => Math.max(0, inst.totalPayments - inst.paidPayments)

const nextPayment = (inst: Installment): { index: number; dueDate: IsoDate } | null => {
  if (inst.paidPayments >= inst.totalPayments) return null
  return { index: inst.paidPayments, dueDate: paymentDueDate(inst, inst.paidPayments) }
}

/** Status of one payment: paid, or how close its due date is. */
const paymentStatus = (inst: Installment, index: number, today: IsoDate): InstallmentStatus => {
  if (index < inst.paidPayments) return 'done'
  if (!inst.isActive) return 'paused'
  const days = daysBetween(today, paymentDueDate(inst, index))
  if (days < 0) return 'overdue'
  if (days === 0) return 'today'
  return days <= Math.max(3, ...inst.reminderDaysBefore) ? 'soon' : 'upcoming'
}

const installmentStatus = (inst: Installment, today: IsoDate): InstallmentStatus => {
  const next = nextPayment(inst)
  return next ? paymentStatus(inst, next.index, today) : 'done'
}

/**
 * How many payments fall in `year` (and 0-based `month`, if given) of the display calendar.
 * Counts real due dates: a Jalali-monthly schedule can put two payments in one Gregorian month.
 */
const paymentIndexesIn = (inst: Installment, year: number, month?: number) =>
  Array.from({ length: inst.totalPayments }, (_, n) => n).filter((n) => {
    const d = paymentDueDate(inst, n)
    return localYear(d) === year && (month === undefined || localMonth(d) === month)
  })

const paymentsIn = (inst: Installment, year: number, month?: number) => paymentIndexesIn(inst, year, month).length

/** Status inside a period: the first unpaid payment due in it, or done when all of them are paid. */
const periodStatus = (inst: Installment, indexes: number[], today: IsoDate): InstallmentStatus => {
  const unpaid = indexes.find((n) => n >= inst.paidPayments)
  return unpaid === undefined ? 'done' : paymentStatus(inst, unpaid, today)
}

export {
  paymentDueDate,
  remainingPayments,
  nextPayment,
  paymentStatus,
  installmentStatus,
  paymentIndexesIn,
  paymentsIn,
  periodStatus,
}
