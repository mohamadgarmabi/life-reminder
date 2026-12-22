import type { Price, PriceId } from '#/modules/dashboard/utils/prices'
import type { Language } from '#/modules/shell/utils/i18n'

type Prices = Record<PriceId, Price | null>

const keyOf = (lang: Language) => `life-reminder:prices:${lang}`

/** The last prices seen, so Home shows a number at once (and offline) while fresh ones load. */
const readPrices = (lang: Language): { data: Prices; at: number } | null => {
  try {
    const saved = JSON.parse(localStorage.getItem(keyOf(lang)) ?? 'null') as { data?: Prices; at?: number } | null
    return saved?.data && typeof saved.at === 'number' ? { data: saved.data, at: saved.at } : null
  } catch {
    return null
  }
}

const savePrices = (lang: Language, data: Prices) => {
  if (!data.dollar && !data.gold) return // a broken feed must not replace good numbers
  try {
    localStorage.setItem(keyOf(lang), JSON.stringify({ data, at: Date.now() }))
  } catch {
    // Storage full or blocked: prices just load fresh next time.
  }
}

export { readPrices, savePrices }
