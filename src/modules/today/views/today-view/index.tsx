import { Link } from '@tanstack/react-router'
import { Check, ChevronRight, Plus, Sun } from 'lucide-react'
import { Button } from '#/components/button'
import { EmptyState, ErrorState, ListSkeleton, PageHeader } from '#/modules/shell/components/states'
import { t } from '#/modules/shell/utils/i18n'
import { ProgressRing } from '#/modules/today/components/progress-ring'
import { TaskRow } from '#/modules/today/components/task-row'
import { useToday } from '#/modules/today/hooks/today.hook'

const HEADING = 'mb-2 px-1 text-sm font-semibold text-muted-foreground'
const LIST = 'divide-y rounded-2xl surface px-3'

const TodayView = () => {
  const {
    dateLabel,
    isLoading,
    error,
    hasProgress,
    isFree,
    percent,
    percentLabel,
    progressLabel,
    statusLabel,
    sections,
    done,
    hasDone,
    isReady,
    moneyLabel,
    upcoming,
    isWeekEmpty,
  } = useToday()

  return (
    <>
      <PageHeader
        title={t('today.title')}
        description={dateLabel}
        leading={
          <Button asChild variant="ghost" size="icon" aria-label={t('today.back')}>
            <Link to="/">
              <ChevronRight className="ltr:rotate-180" />
            </Link>
          </Button>
        }
      />

      {isLoading && <ListSkeleton />}
      {error && <ErrorState error={error} />}
      <div className="space-y-6">
        {hasProgress && (
          <div className="flex items-center gap-4 rounded-3xl surface p-4">
            <ProgressRing percent={percent} label={percentLabel} className="size-20" />
            <div className="min-w-0">
              <p className="font-semibold">{statusLabel}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{progressLabel}</p>
            </div>
          </div>
        )}
        {isFree && (
          <EmptyState
            icon={Sun}
            title={t('today.free')}
            description={t('today.freeHint')}
            action={
              <Button asChild>
                <Link to="/reminders" search={{ new: true }}>
                  <Plus /> {t('today.addReminder')}
                </Link>
              </Button>
            }
          />
        )}

        {sections.map((section) => (
          <section key={section.key}>
            <h2 className={HEADING}>{section.title}</h2>
            <ul className={LIST}>
              {section.rows.map(({ key, ...row }) => (
                <li key={key}>
                  <TaskRow {...row} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        {hasDone && (
          <section>
            <h2 className={HEADING}>{t('today.done')}</h2>
            <ul className={LIST}>
              {done.map((item) => (
                <li key={item.key} className="flex min-h-14 items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-success/15 text-success">
                    <Check className="size-[18px]" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-muted-foreground line-through">
                      {item.title}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {isReady && (
          <section>
            <h2 className={HEADING}>{t('today.week')}</h2>
            {moneyLabel && <p className="mb-2 px-1 text-sm">{moneyLabel}</p>}
            {isWeekEmpty && <p className="px-1 text-sm text-muted-foreground">{t('today.weekEmpty')}</p>}
            {!isWeekEmpty && (
              <ul className={LIST}>
                {upcoming.map((item) => (
                  <li key={item.key}>
                    <Link
                      to={item.to}
                      className="flex min-h-14 items-center gap-3 rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                      <span className={item.iconClassName}>
                        <item.Icon className="size-[18px]" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{item.title}</span>
                        <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>
    </>
  )
}

export default TodayView
