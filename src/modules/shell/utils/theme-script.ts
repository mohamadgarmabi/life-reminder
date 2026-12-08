import { SETTINGS_KEY } from '#/modules/settings/stores/settings.store'
import { DARK_FROM, LIGHT_FROM, THEME_COLORS } from '#/modules/shell/utils/theme'

// Runs before first paint so a dark-theme user never sees a light flash, and an English user never sees RTL.
// It also sets the status bar colour (theme-color) once the head's meta tags exist.
const themeScript = `try{var s=JSON.parse(localStorage.getItem('${SETTINGS_KEY}'))||{},d=document.documentElement,t=s.theme,h=new Date().getHours(),k=t==='dark'||(t==='schedule'?h>=${DARK_FROM}||h<${LIGHT_FROM}:t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);if(k)d.classList.add('dark');var c=k?'${THEME_COLORS.dark}':'${THEME_COLORS.light}';document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=c})});if(s.language==='en'){d.lang='en';d.dir='ltr'}}catch(e){}`

const themeScriptHtml = { __html: themeScript }

export { themeScript, themeScriptHtml }
