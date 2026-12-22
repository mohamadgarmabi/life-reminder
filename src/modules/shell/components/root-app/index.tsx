import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Outlet } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'
import { AppShell } from '#/modules/shell/components/app-shell'
import { StorageError } from '#/modules/shell/components/storage-error'
import { Toaster } from '#/components/toast'
import { useRootApp } from '#/modules/shell/hooks/shell.hook'
import { t } from '#/modules/shell/utils/i18n'

// Not needed by a returning user's first screen, so they load after it.
const WelcomeView = lazy(() => import('#/modules/account/views/welcome-view'))
const UpdatePrompt = lazy(() => import('#/modules/shell/components/update-prompt'))

// Network data only (market prices); on-device data goes through the database hooks.
const queryClient = new QueryClient()

const RootApp = () => {
  const { isDbError, dbErrorMessage, showWelcome } = useRootApp()

  return (
    <QueryClientProvider client={queryClient}>
      {showWelcome && (
        <Suspense>
          <WelcomeView />
        </Suspense>
      )}
      {!showWelcome && (
        <AppShell>
          {isDbError && <StorageError message={dbErrorMessage} />}
          {!isDbError && <Outlet />}
          <Suspense>
            <UpdatePrompt />
          </Suspense>
        </AppShell>
      )}
      <Toaster closeLabel={t('common.close')} />
    </QueryClientProvider>
  )
}

export { RootApp }
