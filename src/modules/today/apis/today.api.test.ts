import { IDBFactory } from 'fake-indexeddb'
import { beforeEach, describe, expect, it } from 'vitest'
import type { AgendaItem } from '#/modules/dashboard/types'
import { buildAgenda } from '#/modules/dashboard/utils/agenda'
import { resetDbForTests } from '#/modules/database/apis/database.api'
import { installmentRepo } from '#/modules/installments/apis/installments.api'
import { plantRepo } from '#/modules/plants/apis/plants.api'
import { reminderRepo } from '#/modules/reminders/apis/reminders.api'
import { addDaysIso, todayIso } from '#/modules/shell/utils/dates'
import { completeTask, loadDone } from '#/modules/today/apis/today.api'
import { dayProgress, moneyDue } from '#/modules/today/utils/tasks'

const load = async () => {
  const [installments, plants, reminders] = await Promise.all([
    installmentRepo.list(),
    plantRepo.list(),
    reminderRepo.list(),
  ])
  const data = { installments, plants, reminders }
  const agenda = buildAgenda(data, new Date())
  return { data, agenda, done: await loadDone(data, new Date()), due: [...agenda.overdue, ...agenda.today] }
}

const seed = async () => {
  const today = todayIso()
  await plantRepo.create({
    name: 'fern',
    image: null,
    wateringIntervalDays: 2,
    lastWateredAt: addDaysIso(today, -3),
    misting: true,
    mistingIntervalDays: 1,
    lastMistedAt: addDaysIso(today, -1),
    notes: '',
  })
  await reminderRepo.create({
    title: 'pills',
    description: '',
    date: addDaysIso(today, -1),
    time: '08:00',
    recurrence: 'daily',
  })
  await installmentRepo.create({
    title: 'loan',
    amount: 100,
    startDate: addDaysIso(today, -70),
    dueDay: 1,
    totalPayments: 12,
    paidPayments: 0,
    reminderDaysBefore: [],
    isActive: true,
    tags: [],
    notes: '',
  })
}

describe('my day', () => {
  beforeEach(async () => {
    await resetDbForTests()
    globalThis.indexedDB = new IDBFactory()
    await seed()
  })

  it.each(['plant', 'mist', 'reminder', 'installment'] as const)('completes and undoes a %s', async (kind) => {
    const before = await load()
    const item = before.due.find((i) => i.kind === kind) as AgendaItem
    expect(item).toBeDefined()

    const undo = await completeTask(item)
    const after = await load()
    expect(after.done.map((d) => d.kind)).toEqual([kind])
    expect(after.due.find((i) => i.key === item.key)?.day).not.toBe(item.day)

    await undo?.()
    const restored = await load()
    expect(restored.done).toEqual([])
    expect(restored.due.map((i) => [i.key, i.day])).toEqual(before.due.map((i) => [i.key, i.day]))
  })

  it('does not complete the same thing twice from stale data', async () => {
    const item = (await load()).due.find((i) => i.kind === 'plant') as AgendaItem
    expect(await completeTask(item)).not.toBeNull()
    expect(await completeTask(item)).toBeNull()
  })

  it('keeps a newer watering when an older one is undone', async () => {
    const item = (await load()).due.find((i) => i.kind === 'plant') as AgendaItem
    const undo = await completeTask(item)
    const plant = (await plantRepo.list())[0]
    const tomorrow = addDaysIso(todayIso(), 1)
    await plantRepo.logCare(plant.id, 'water', tomorrow)
    await undo?.()
    expect((await plantRepo.list())[0].lastWateredAt).toBe(tomorrow)
  })

  it('counts overdue work in the progress and sums money per currency', async () => {
    const { agenda, done, due } = await load()
    expect(dayProgress(agenda, done)).toEqual({ done: 0, left: due.length, total: due.length, percent: 0 })
    expect(dayProgress({ overdue: [], today: [], upcoming: [] }, [])).toMatchObject({ percent: 0, total: 0 })
    expect(moneyDue(due)).toEqual([{ currency: 'IRT', amount: 100 }])
  })
})
