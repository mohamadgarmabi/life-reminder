import { createRootRoute } from '@tanstack/react-router'
import { RootDocument } from '#/modules/shell/components/root-document'
import { ListSkeleton } from '#/modules/shell/components/states'
import NotFoundView from '#/modules/shell/views/not-found-view'
import RootView from '#/modules/shell/views/root-view'
import appCss from '../styles.css?url'
import textFont from '@fontsource-variable/vazirmatn/files/vazirmatn-arabic-wght-normal.woff2?url'
import { t } from '#/modules/shell/utils/i18n'
import { THEME_COLORS } from '#/modules/shell/utils/theme'

const base = import.meta.env.BASE_URL

const RootRoute = () => <RootView />
const RootPending = () => <ListSkeleton />
const RootNotFound = () => <NotFoundView />

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover',
      },
      { title: t('shell.app.title') },
      { name: 'description', content: t('shell.app.description') },
      { name: 'theme-color', media: '(prefers-color-scheme: light)', content: THEME_COLORS.light },
      { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: THEME_COLORS.dark },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
    ],
    links: [
      // Persian text (the default language) otherwise waits for the stylesheet before its font starts loading.
      { rel: 'preload', href: textFont, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: appCss },
      { rel: 'manifest', href: `${base}manifest.webmanifest` },
      { rel: 'icon', href: `${base}favicon.svg`, type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: `${base}apple-touch-icon-180x180.png` },
    ],
  }),
  shellComponent: RootDocument,
  component: RootRoute,
  pendingComponent: RootPending,
  notFoundComponent: RootNotFound,
})
