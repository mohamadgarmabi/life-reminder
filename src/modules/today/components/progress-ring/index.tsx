import { cn } from '#/modules/shell/utils/cn'
import { t } from '#/modules/shell/utils/i18n'

/** Circular progress; pathLength=100 makes the dash length the percentage. */
const ProgressRing = ({ percent, label, className }: { percent: number; label: string; className?: string }) => (
  <div
    role="progressbar"
    aria-label={t('today.progressLabel')}
    aria-valuenow={percent}
    aria-valuetext={label}
    className={cn('relative grid size-14 shrink-0 place-items-center', className)}
  >
    <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" fill="none" strokeWidth="4" aria-hidden>
      <circle cx="20" cy="20" r="17" className="stroke-primary/15" />
      <circle
        cx="20"
        cy="20"
        r="17"
        pathLength={100}
        strokeDasharray={`${percent} 200`}
        className="stroke-primary transition-[stroke-dasharray] duration-500 ease-out motion-reduce:transition-none"
      />
    </svg>
    <span className="text-xs font-bold tabular-nums">{label}</span>
  </div>
)

export { ProgressRing }
