import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA, type VitePluginPWAAPI } from 'vite-plugin-pwa'
import { viteSplashScreen } from 'vite-plugin-react-splash'

// GitHub Pages project sites live under /<repo>/; CI sets BASE_PATH, local dev uses "/".
const base = process.env.BASE_PATH ?? '/'
const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string }
// Every CI deploy gets a new patch (1.0.<run number>); bump major/minor in package.json by hand.
const runNumber = process.env.GITHUB_RUN_NUMBER
const version = runNumber ? pkg.version.replace(/\d+$/, runNumber) : pkg.version
const outDir = 'dist/client'

// Recent commits feed the in-app "what's new" sheet: the running build knows its own sha and
// lists the commits newer than it (see update-prompt.hook). No git (e.g. tarball build) = no notes.
const git = (...args: string[]) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}
const commit = git('rev-parse', 'HEAD')
// Fields split by \x1f, commits by \x1e: bodies contain newlines and tabs.
const commits = git('log', '-50', '--pretty=%H%x1f%s%x1f%b%x1e')
  .split('\x1e')
  .map((entry) => entry.trim())
  .filter(Boolean)
  .map((entry) => {
    const [sha, subject, body = ''] = entry.split('\x1f')
    return { sha, subject, body: body.trim() }
  })

const pwa = VitePWA({
  outDir,
  registerType: 'prompt',
  injectRegister: false, // registered by <UpdatePrompt /> via virtual:pwa-register/react
  includeAssets: ['favicon.svg', 'favicon.ico', 'apple-touch-icon-180x180.png'],
  manifest: {
    name: 'Life Reminder',
    short_name: 'Life Reminder',
    // One static manifest serves both languages, so the description carries both.
    description: 'Installments, plant watering & personal reminders · مدیریت اقساط، آبیاری گل‌ها و یادآورهای شخصی',
    lang: 'en', // no `dir`: the manifest default is auto, right for the mixed description
    start_url: base,
    scope: base,
    display: 'standalone',
    orientation: 'any', // games can be played in landscape
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
      { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
      {
        src: 'maskable-icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  },
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,webmanifest}'],
    // The 3D adventure (≈1 MB gzipped) is not precached: users who never open it never download it.
    // It is cached on first open instead, so it then plays offline.
    // The traffic game's 3D assets (~17 MB: sky, textures, cars) are likewise cached on first play only.
    globIgnores: ['404.html', '_shell.html', 'assets/forgotten-island-*.js', 'game-assets/**'],
    runtimeCaching: [
      {
        urlPattern: /\/game-assets\//,
        handler: 'CacheFirst',
        options: { cacheName: 'game-assets', cacheableResponse: { statuses: [200] } },
      },
      {
        urlPattern: /\/assets\/forgotten-island-[\w-]+\.js$/,
        handler: 'CacheFirst',
        options: {
          cacheName: 'adventure-code',
          cacheableResponse: { statuses: [200] },
          // Old builds' chunks have other hashes; keep only the latest couple.
          expiration: { maxEntries: 2 },
        },
      },
    ],
    navigateFallback: `${base}index.html`,
    importScripts: ['sw-notifications.js'],
    cleanupOutdatedCaches: true,
  },
})

const logo = readFileSync('public/favicon.svg', 'utf8')
const splash = viteSplashScreen({
  // Dark splash shows the inverted icon (white tile, black bell) so it stands out on the dark background.
  logo: {
    light: logo,
    dark: logo.replace('fill="#000"', 'fill="#fff"').replace('stroke="#fff"', 'stroke="#000"'),
  },
  mode: 'auto',
  text: 'یادآور زندگی',
  textStyle: {
    fontFamily: "'Vazirmatn Variable', -apple-system, system-ui, sans-serif",
    fontWeight: 600,
    fontSize: '1.0625rem',
  },
  animation: 'fade',
  theme: {
    light: { background: '#ffffff', color: '#16181d' },
    dark: { background: '#000000', color: '#f3f4f6' },
  },
  waitUntilReady: true, // hidden by the root route once the database is open
  minDuration: 200, // only long enough not to flicker; the app hides it as soon as it is ready
  respectReducedMotion: true,
})
const injectSplash = (html: string) => {
  const hook = splash.transformIndexHtml
  const fn = typeof hook === 'function' ? hook : hook && 'handler' in hook ? hook.handler : undefined
  if (!fn) throw new Error('vite-plugin-react-splash: transformIndexHtml not found')
  const out = fn.call(undefined as never, html, undefined as never) as string
  // The splash is static HTML built in Persian; swap its title before first paint when the saved language is English.
  // Key = SETTINGS_KEY in settings.store.ts (not imported: the config must not pull in app code).
  const swap = `<script>try{if((JSON.parse(localStorage.getItem('life-reminder:settings'))||{}).language==='en'){var e=document.currentScript.previousElementSibling;e.textContent='Life Reminder';e.dir='ltr'}}catch(e){}</script>`
  const withSwap = out.replace(/(<div class="splash-text[^"]*">[^<]*<\/div>)/, `$1${swap}`)
  if (withSwap === out) throw new Error('vite-plugin-react-splash: splash text element not found')
  return withSwap
}

const staticSpaOutput: Plugin = {
  name: 'static-spa-output',
  enforce: 'post', // after tanstack-start-core:post-build (also enforce/order post, earlier in the list)
  apply: 'build',
  buildApp: {
    order: 'post',
    handler: async () => {
      const html = injectSplash(readFileSync(`${outDir}/_shell.html`, 'utf8'))
      writeFileSync(`${outDir}/index.html`, html)
      writeFileSync(`${outDir}/404.html`, html)
      // Not precached (globPatterns has no json), so the old app fetches the new file from the network.
      writeFileSync(`${outDir}/version.json`, JSON.stringify({ version, commits }))
      const api = pwa.find((p) => p.name === 'vite-plugin-pwa')?.api as VitePluginPWAAPI | undefined
      if (!api) throw new Error('vite-plugin-pwa API not found')
      await api.generateSW()
    },
  },
}

/**
 * `vite preview` like GitHub Pages: files from dist/client, app routes get the built index.html.
 * Without this, TanStack Start's preview middleware tries to load a server bundle this static SPA
 * doesn't use, and every page answers 500.
 */
const staticSpaPreview: Plugin = {
  name: 'static-spa-preview',
  // Only for the `vite preview` command. The build's prerender also starts a preview server (isPreview is
  // true there too) and must reach TanStack's handler to render the shell, so check the CLI command itself.
  apply: () => process.argv.includes('preview'),
  configurePreviewServer: (server) => {
    server.middlewares.use((req, _res, next) => {
      const path = req.url?.split('?')[0] ?? '/'
      // Routes have no file extension; real files (js, css, sw.js, icons) pass through untouched.
      if (req.method === 'GET' && !/\.[a-z0-9]+$/i.test(path)) req.url = `${base}index.html`
      next()
    })
  },
}

const config = defineConfig({
  base,
  define: { __APP_VERSION__: JSON.stringify(version), __APP_COMMIT__: JSON.stringify(commit) },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({ spa: { enabled: true } }),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }), // React Compiler: no manual useMemo/useCallback
    pwa,
    staticSpaOutput,
    staticSpaPreview,
  ],
})

export default config
