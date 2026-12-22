import type { AgendaItem } from '#/modules/dashboard/types'
import { getDb, validRecords } from '#/modules/database/apis/database.api'
import { installmentRepo } from '#/modules/installments/apis/installments.api'
import type { Installment } from '#/modules/installments/types'
import { nextPayment } from '#/modules/installments/utils/schedule'
import { paymentSchema } from '#/modules/installments/utils/installments.schema'
import { plantRepo } from '#/modules/plants/apis/plants.api'
import type { Plant } from '#/modules/plants/types'
import { wateringSchema } from '#/modules/plants/utils/plants.schema'
import { reminderRepo } from '#/modules/reminders/apis/reminders.api'
import type { Reminder } from '#/modules/reminders/types'
import { reminderEventSchema } from '#/modules/reminders/utils/reminders.schema'
import { pendingOccurrence } from '#/modules/reminders/utils/schedule'
import { toIsoDate } from '#/modules/shell/utils/dates'
import type { DoneItem, Undo } from '#/modules/today/types'

/** Everything logged as done on `now`'s calendar day, newest first. */
const loadDone = async (
  data: { installments: Installment[]; plants: Plant[]; reminders: Reminder[] },
  now: Date,
): Promise<DoneItem[]> => {
  const db = await getDb()
  const [payments, waterings, events] = await Promise.all([
    db.getAll('payments'),
    db.getAll('waterings'),
    db.getAll('reminderEvents'),
  ])
  const today = toIsoDate(now)
  const isToday = (iso: string) => toIsoDate(new Date(iso)) === today
  const names = new Map([
    ...data.installments.map((i) => [i.id, i.title] as const),
    ...data.plants.map((p) => [p.id, p.name] as const),
    ...data.reminders.map((r) => [r.id, r.title] as const),
  ])
  const out: DoneItem[] = []
  const add = (id: string, kind: DoneItem['kind'], ownerId: string, at: string) => {
    const title = names.get(ownerId)
    if (title) out.push({ key: id, kind, title, at: new Date(at) })
  }
  for (const p of validRecords(paymentSchema, payments, 'payments'))
    if (isToday(p.paidAt)) add(p.id, 'installment', p.installmentId, p.paidAt)
  for (const w of validRecords(wateringSchema, waterings, 'waterings'))
    if (w.date === today) add(w.id, w.kind === 'mist' ? 'mist' : 'plant', w.plantId, w.wateredAt)
  for (const e of validRecords(reminderEventSchema, events, 'reminderEvents'))
    if (e.type === 'completed' && isToday(e.at)) add(e.id, 'reminder', e.reminderId, e.at)
  return out.sort((a, b) => b.at.getTime() - a.at.getTime())
}

/** Marks an agenda item done. Returns how to take it back, or null when it was already done elsewhere. */
const completeTask = async (item: AgendaItem): Promise<Undo | null> => {
  const { installment, plant, reminder } = item
  if (installment) {
    const next = nextPayment(installment)
    if (!next) return null
    const payment = await installmentRepo.markPaid(installment.id, next.index)
    return () => installmentRepo.undoPayment(payment.id)
  }
  if (plant) {
    const kind = item.kind === 'mist' ? 'mist' : 'water'
    const previous = kind === 'mist' ? plant.lastMistedAt : plant.lastWateredAt
    const date = toIsoDate(new Date())
    if (!(await plantRepo.logCare(plant.id, kind, date))) return null
    return () => plantRepo.undoCare(plant.id, kind, date, previous ?? date)
  }
  const pending = reminder && pendingOccurrence(reminder)
  if (!pending) return null
  if (!(await reminderRepo.complete(reminder.id, pending.toISOString()))) return null
  return () => reminderRepo.undoComplete(reminder, pending.toISOString())
}

export { loadDone, completeTask }
