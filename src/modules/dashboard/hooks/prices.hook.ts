import { useQuery } from '@tanstack/react-query'
import { fetchPrices } from '#/modules/dashboard/apis/prices.api'
import { readPrices, savePrices } from '#/modules/dashboard/utils/prices-cache'
import { useI18n } from '#/modules/shell/hooks/i18n.hook'

const REFRESH_MS = 5 * 60_000 // 5 minutes

const usePrices = () => {
  const { lang } = useI18n()
  const q = useQuery({
    queryKey: ['market-prices', lang],
    queryFn: async ({ signal }) => {
      const prices = await fetchPrices(lang, signal)
      savePrices(lang, prices)
      return prices
    },
    initialData: () => readPrices(lang)?.data,
    initialDataUpdatedAt: () => readPrices(lang)?.at,
    refetchInterval: REFRESH_MS,
    staleTime: REFRESH_MS,
  })
  return {
    /** undefined while the first load is running. */
    prices: q.data,
    failed: q.isError,
  }
}

export { usePrices }
