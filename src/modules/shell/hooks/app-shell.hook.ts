import { Bell, Flower2, House, Settings, Target, Wallet } from 'lucide-react'
import { useRouterState } from '@tanstack/react-router'
import { useI18n } from '#/modules/shell/hooks/i18n.hook'
import { cn } from '#/modules/shell/utils/cn'
import type { NavItem } from '#/modules/shell/types'

const NAV: NavItem[] = [
  { to: '/', label: 'nav.home', icon: House },
  { to: '/installments', label: 'nav.installments', icon: Wallet },
  { to: '/plans', label: 'nav.plans', icon: Target },
  { to: '/plants', label: 'nav.plants', icon: Flower2 },
  { to: '/reminders', label: 'nav.reminders', icon: Bell },
  { to: '/settings', label: 'nav.settings', icon: Settings },
]

// Tab bar: 52px items + 2×4px padding; its zone also covers the bottom gap/safe area.
const NAV_ZONE = 'calc(3.75rem + max(0.75rem, env(safe-area-inset-bottom)))'

// Content scrolls under the tab bar; this padding lets the last item scroll clear of it.
const contentStyle = { paddingBottom: `calc(${NAV_ZONE} + 0.5rem)` }

/** Index of the tab owning this path, or -1 outside the main sections. */
const activeIndex = (pathname: string) =>
  NAV.findIndex(({ to }) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`)))

const useAppShell = () => {
  const { t } = useI18n()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  // A game covers the whole screen; the tab bar is unmounted meanwhile.
  const immersive = /\/games\/[^/]+\/?$/.test(pathname)
  const active = activeIndex(pathname)
  const navItems = NAV.map((item, i) => ({
    ...item,
    label: t(item.label),
    isActive: i === active,
    className: cn(
      'flex h-13 flex-col items-center justify-center gap-1 rounded-[1.25rem] px-0.5 text-[10px] leading-none font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
      i === active ? 'bg-primary/12 font-semibold text-primary' : 'text-muted-foreground active:bg-accent',
    ),
  }))

  return { navItems, navLabel: t('nav.label'), contentStyle, immersive }
}

export { useAppShell }
