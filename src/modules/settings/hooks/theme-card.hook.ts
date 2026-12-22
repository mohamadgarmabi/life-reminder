import { useSelector } from '@tanstack/react-store'
import { flushSync } from 'react-dom'
import { settingsStore, updateSettings } from '#/modules/settings/stores/settings.store'
import type { Settings, SettingsPickerOption } from '#/modules/settings/types'
import { pickerGroups, pickerLabel } from '#/modules/settings/utils/settings-picker'
import { useI18n } from '#/modules/shell/hooks/i18n.hook'
import { applyDark, resolveDark } from '#/modules/shell/utils/theme'

type Theme = Settings['theme']

/** Wipes the new theme down over the old one; browsers without View Transitions switch at once. */
const reveal = (change: () => void) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  void document
    .startViewTransition(change)
    .ready.then(() =>
      document.documentElement.animate(
        { clipPath: ['inset(0 0 100% 0)', 'inset(0)'] },
        { duration: 450, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => undefined) // skipped (e.g. tab hidden): the theme has changed anyway
}

const useThemeCard = () => {
  const theme = useSelector(settingsStore, (s) => s.theme)
  const { t } = useI18n()

  const options: SettingsPickerOption<Theme>[] = [
    { value: 'system', label: t('settings.themeSystem') },
    { value: 'light', label: t('settings.themeLightShort') },
    { value: 'dark', label: t('settings.themeDarkShort') },
    { value: 'schedule', label: t('settings.themeSchedule') },
  ]

  const handleSelect = (next: Theme) => {
    if (next === theme) return
    const dark = resolveDark(next)
    const change = () => {
      // Class and status bar flip in the same frame as the new page appears.
      applyDark(dark)
      flushSync(() => updateSettings({ theme: next }))
    }
    // Only a real light/dark flip is animated.
    if (dark === resolveDark(theme)) change()
    else reveal(change)
  }

  return {
    t,
    currentLabel: pickerLabel(options, theme),
    themeGroups: pickerGroups(options, theme, handleSelect),
  }
}

export { useThemeCard }
