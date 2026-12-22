import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useAppShell } from '#/modules/shell/hooks/app-shell.hook'

const AppShell = ({ children }: { children: ReactNode }) => {
  const { navItems, navLabel, contentStyle, immersive } = useAppShell()

  return (
    <>
      <main hidden={immersive}>
        <div style={contentStyle} className="mx-auto w-full max-w-lg px-4 pt-[max(1.25rem,env(safe-area-inset-top))]">
          {children}
        </div>
      </main>

      {!immersive && (
        // Solid bar: the page fades into the background behind it, so content never shows below or around the bar.
        <div
          aria-hidden
          className="vt-tab-fade pointer-events-none fixed inset-x-0 bottom-0 z-10 h-[calc(6rem+env(safe-area-inset-bottom))] bg-linear-to-t from-background from-45% to-transparent"
        />
      )}
      {!immersive && (
        <nav
          aria-label={navLabel}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-10 mx-auto max-w-md"
        >
          <ul className="vt-tab-bar flex rounded-3xl bg-popover p-1 shadow-[var(--material-shadow)]">
            {navItems.map(({ to, label, icon: Icon, isActive, className }) => (
              <li key={to} className="min-w-0 flex-1">
                <Link to={to} aria-current={isActive ? 'page' : undefined} className={className}>
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                  <span className="max-w-full truncate">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}

export { AppShell }
