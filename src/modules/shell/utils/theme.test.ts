import { describe, expect, it } from 'vitest'
import { msToNextSwitch, resolveDark } from '#/modules/shell/utils/theme'

const at = (h: number, m = 0) => new Date(2026, 11, 8, h, m)
const HOUR = 3_600_000

describe('scheduled theme', () => {
  it('is dark from 19:00 until 06:00', () => {
    expect(resolveDark('schedule', at(18, 59))).toBe(false)
    expect(resolveDark('schedule', at(19))).toBe(true)
    expect(resolveDark('schedule', at(2))).toBe(true)
    expect(resolveDark('schedule', at(6))).toBe(false)
  })

  it('counts down to the next switch', () => {
    expect(msToNextSwitch(at(5))).toBe(HOUR)
    expect(msToNextSwitch(at(18, 30))).toBe(HOUR / 2)
    expect(msToNextSwitch(at(23))).toBe(7 * HOUR)
  })
})
