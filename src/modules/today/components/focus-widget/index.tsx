import { Link } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import { t } from '#/modules/shell/utils/i18n'
import { ProgressRing } from '#/modules/today/components/progress-ring'
import { TaskRow } from '#/modules/today/components/task-row'
import { useFocusWidget } from '#/modules/today/hooks/focus-widget.hook'
import type { FocusWidgetProps } from '#/modules/today/types'

const LINK = 'outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50'

/** "My day" on Home. Mini: the ring; small: ring and what's left; large: also the next tasks, checkable in place. */
const FocusWidget = (props: FocusWidgetProps) => {
  const { percent, percentLabel, statusLabel, rows } = useFocusWidget(props)

  if (props.size === 'mini') {
    return (
      <Link
        to="/today"
        aria-label={t('today.title')}
        className={`-m-2.5 flex flex-1 items-center justify-center rounded-3xl ${LINK}`}
      >
        <ProgressRing percent={percent} label={percentLabel} />
      </Link>
    )
  }
  if (props.size === 'small') {
    return (
      <Link to="/today" className={`-m-1 flex flex-1 flex-col rounded-2xl p-1 ${LINK}`}>
        <ProgressRing percent={percent} label={percentLabel} className="size-16" />
        <span className="mt-auto text-sm font-semibold">{t('today.title')}</span>
        <span className="line-clamp-2 text-xs text-muted-foreground">{statusLabel}</span>
      </Link>
    )
  }

  return (
    <>
      <Link to="/today" className={`flex items-center gap-3 rounded-2xl ${LINK}`}>
        <ProgressRing percent={percent} label={percentLabel} />
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold">{t('today.title')}</span>
          <span className="block text-sm text-muted-foreground">{statusLabel}</span>
        </span>
        <span className="flex items-center gap-0.5 text-sm font-medium text-primary">
          {t('today.seeAll')}
          <ChevronLeft className="size-4 ltr:rotate-180" aria-hidden />
        </span>
      </Link>
      {rows.length > 0 && (
        <ul className="mt-2 divide-y">
          {rows.map(({ key, ...row }) => (
            <li key={key}>
              <TaskRow {...row} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export { FocusWidget }
