import { describe, expect, it } from 'vitest'
import { DEFAULT_SETTINGS, parseSettings } from '#/modules/settings/stores/settings.store'

describe('parseSettings', () => {
  it('drops only the invalid values, so one bad preference cannot sign the user out', () => {
    const session = 'a'.repeat(64)
    const parsed = parseSettings({ theme: 'neon', language: 'en', googleSession: session, welcomeSeen: true })
    expect(parsed).toEqual({ ...DEFAULT_SETTINGS, language: 'en', googleSession: session, welcomeSeen: true })
  })

  it('falls back to defaults for anything that is not an object', () => {
    expect(parseSettings(null)).toEqual(DEFAULT_SETTINGS)
    expect(parseSettings('x')).toEqual(DEFAULT_SETTINGS)
  })
})
