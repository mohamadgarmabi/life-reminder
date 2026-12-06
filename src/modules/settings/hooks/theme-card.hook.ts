import { useSelector } from '@tanstack/react-store'
import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { cn } from '#/modules/shell/utils/cn'
import { settingsStore, updateSettings } from '#/modules/settings/stores/settings.store'
import { useI18n } from '#/modules/shell/hooks/i18n.hook'
import { sweepPage, sweepFrom } from '#/components/liquid-glass/glass-sweep'

const useThemeCard = () => {
  const theme = useSelector(settingsStore, (s) => s.theme)
  const { t } = useI18n()
  const dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)

  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = dark ? 'light' : 'dark'
    const button = e.currentTarget

    const change = () => {
      document.documentElement.classList.toggle('dark', next === 'dark')
      flushSync(() => updateSettings({ theme: next }))
    }

    const work = Promise.resolve()

    const sweepOptions = {
      ...sweepFrom(button, 'top'),
      colors: ['#ffc233', '#ff7a2f', '#ff3d6e', '#b45cff'] as const,
      work,
      change,
    }

    if (!sweepPage(sweepOptions)) {
      change()
    }
  }

  return {
    t,
    ariaLabel: t(dark ? 'settings.themeLight' : 'settings.themeDark'),
    sunClassName: cn('absolute transition-all duration-500', dark && '-rotate-90 scale-0 opacity-0'),
    moonClassName: cn('absolute transition-all duration-500', !dark && 'rotate-90 scale-0 opacity-0'),
    handleToggle,
  }
}

export { useThemeCard }
