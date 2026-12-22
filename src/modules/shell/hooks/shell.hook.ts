import { useSelector } from '@tanstack/react-store'
import { useEffect } from 'react'
import { useSplashScreen } from 'vite-plugin-react-splash'
import { isGoogleSignInAvailable } from '#/modules/account/apis/google-account.api'
import { getDb } from '#/modules/database/apis/database.api'
import { startSyncEngine } from '#/modules/account/utils/sync-engine'
import { startReminderEngine } from '#/modules/notifications/utils/reminder-engine'
import { initSettings, settingsStore } from '#/modules/settings/stores/settings.store'
import { appStore } from '#/modules/shell/stores/shell.store'
import { t } from '#/modules/shell/utils/i18n'
import { applyDark, msToNextSwitch, resolveDark } from '#/modules/shell/utils/theme'

/** Runs `task` once the first screen has rendered and the browser is idle (Safari has no requestIdleCallback). */
const whenIdle = (task: () => void) => {
  if (typeof requestIdleCallback !== 'function') {
    const id = setTimeout(task, 500)
    return () => clearTimeout(id)
  }
  const id = requestIdleCallback(task, { timeout: 2000 })
  return () => cancelIdleCallback(id)
}

const startBackgroundWork = () => {
  const stopReminders = startReminderEngine()
  const stopSync = startSyncEngine()
  // Ask the browser not to evict our data. Never awaited by the UI: Firefox shows a prompt and settles only on an answer.
  void navigator.storage
    ?.persist?.()
    .catch(() => false)
    .then((persisted) =>
      appStore.setState((s) => (s.db.state === 'ready' ? { ...s, db: { state: 'ready', persisted } } : s)),
    )
  return () => {
    stopReminders()
    stopSync()
  }
}

const useClientBootstrap = () => {
  const { hideSplashScreen } = useSplashScreen()
  useEffect(() => {
    initSettings()
    let unmounted = false
    let stop: (() => void) | undefined
    getDb()
      .then(() => {
        if (unmounted) return
        appStore.setState((s) => ({ ...s, db: { state: 'ready', persisted: null } }))
        stop = whenIdle(() => {
          stop = startBackgroundWork()
        })
      })
      .catch((e: unknown) => {
        const message = e instanceof Error ? e.message : String(e)
        appStore.setState((s) => ({ ...s, db: { state: 'error', message } }))
      })
      .finally(hideSplashScreen) // splash is injected into the built shell only (see vite.config)
    return () => {
      unmounted = true
      stop?.()
    }
  }, [hideSplashScreen])
}

const useApplyTheme = () => {
  const theme = useSelector(settingsStore, (s) => s.theme)
  const { setSplashTheme } = useSplashScreen()
  useEffect(() => {
    const apply = () => {
      const dark = resolveDark(theme)
      applyDark(dark)
      // The splash runs before the app; it reads this saved choice on the next launch.
      setSplashTheme(theme === 'system' ? 'auto' : dark ? 'dark' : 'light')
    }
    apply()
    const media = matchMedia('(prefers-color-scheme: dark)')
    media.addEventListener('change', apply)
    // Scheduled: flip at 6:00 / 19:00, and re-check on return (a timer sleeps with a backgrounded app).
    let timer: ReturnType<typeof setTimeout> | undefined
    const plan = () => {
      clearTimeout(timer)
      if (theme !== 'schedule') return
      timer = setTimeout(() => {
        apply()
        plan()
      }, msToNextSwitch() + 1000)
    }
    plan()
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return
      apply()
      plan()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      media.removeEventListener('change', apply)
      document.removeEventListener('visibilitychange', onVisible)
      clearTimeout(timer)
    }
  }, [theme, setSplashTheme])
}

const useRootApp = () => {
  useClientBootstrap()
  useApplyTheme()
  const db = useSelector(appStore, (s) => s.db)
  // Signed in = a session Google confirmed (welcomeSeen is set when the sign-in finishes).
  const signedIn = useSelector(settingsStore, (s) => s.welcomeSeen && !!s.googleSession)
  const isGuest = useSelector(settingsStore, (s) => s.guestMode)
  return {
    isDbError: db.state === 'error',
    dbErrorMessage: db.state === 'error' ? db.message : '',
    // Settings are loaded by the time the database is ready, so returning users never see a flash of it.
    // Sign-in is optional: a guest uses the app local-only. With sign-in off, there is no welcome at all.
    showWelcome: isGoogleSignInAvailable && db.state === 'ready' && !signedIn && !isGuest,
  }
}

const useStorageError = (message: string) => {
  return {
    description: t('shell.storage.description', { message }),
    handleRetry: () => location.reload(),
  }
}

export { useClientBootstrap, useApplyTheme, useRootApp, useStorageError }
