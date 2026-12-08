import type { Settings } from '#/modules/settings/types'

type Theme = Settings['theme']

/** Scheduled theme: dark from DARK_FROM:00 until LIGHT_FROM:00 (local time). */
const DARK_FROM = 19
const LIGHT_FROM = 6

/** Page colour per mode; the status bar (theme-color) matches it. */
const THEME_COLORS = { light: '#f2f2f7', dark: '#000000' } as const

const isNight = (date: Date) => date.getHours() >= DARK_FROM || date.getHours() < LIGHT_FROM

/** Whether `theme` shows dark right now. */
const resolveDark = (theme: Theme, date = new Date()) => {
  if (theme === 'dark') return true
  if (theme === 'light') return false
  if (theme === 'schedule') return isNight(date)
  return matchMedia('(prefers-color-scheme: dark)').matches
}

/** Milliseconds until the scheduled theme next flips (6:00 or 19:00). */
const msToNextSwitch = (date = new Date()) => {
  const next = new Date(date)
  next.setSeconds(0, 0)
  next.setMinutes(0)
  const h = date.getHours()
  if (h < LIGHT_FROM) next.setHours(LIGHT_FROM)
  else if (h < DARK_FROM) next.setHours(DARK_FROM)
  else {
    next.setDate(next.getDate() + 1)
    next.setHours(LIGHT_FROM)
  }
  return next.getTime() - date.getTime()
}

/** Puts the page in `dark` or light at once: the class and the status bar colour. */
const applyDark = (dark: boolean) => {
  document.documentElement.classList.toggle('dark', dark)
  const color = dark ? THEME_COLORS.dark : THEME_COLORS.light
  // Both media-specific tags get the app's colour, so the app theme wins over the system's.
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) meta.content = color
}

export { DARK_FROM, LIGHT_FROM, THEME_COLORS, applyDark, msToNextSwitch, resolveDark }
