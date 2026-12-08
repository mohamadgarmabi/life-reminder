import { useSelector } from '@tanstack/react-store'
import { flushSync } from 'react-dom'
import { sweepPage } from '#/components/liquid-glass/glass-sweep'
import { settingsStore, updateSettings } from '#/modules/settings/stores/settings.store'
import type { Settings, SettingsPickerOption } from '#/modules/settings/types'
import { pickerGroups, pickerLabel } from '#/modules/settings/utils/settings-picker'
import { useI18n } from '#/modules/shell/hooks/i18n.hook'
import { applyDark, resolveDark } from '#/modules/shell/utils/theme'

type Theme = Settings['theme']

/** A quick wave sliding from the top edge down: about a second end to end. */
const SWEEP_TUNE = {
  gather: 120,
  beat: 0,
  hold: 0.4,
  strike: 0.6,
  snap: 140,
  letGo: 120,
  wave: {
    anticipation: 0.05,
    travel: 0.85,
    linger: -0.2,
    rimFade: 0.6,
    hairlineLinger: 0.1,
    hairlineFade: 0.5,
    particleLife: 0.6,
  },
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
    // Only a real light/dark flip gets the sweep.
    if (dark === resolveDark(theme)) return change()
    const swept = sweepPage({
      at: { x: innerWidth / 2, y: 0 },
      from: 'top',
      colors: ['#ffc233', '#ff7a2f', '#ff3d6e', '#b45cff'] as const,
      tune: SWEEP_TUNE,
      work: Promise.resolve(),
      change,
    })
    if (!swept) change()
  }

  return {
    t,
    currentLabel: pickerLabel(options, theme),
    themeGroups: pickerGroups(options, theme, handleSelect),
  }
}

export { useThemeCard }
