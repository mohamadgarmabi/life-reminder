import { Link } from '@tanstack/react-router'
import { Check } from 'lucide-react'
import type { TaskRowProps } from '#/modules/today/types'

const TaskRow = ({
  title,
  detail,
  detailClassName,
  to,
  Icon,
  iconClassName,
  completeLabel,
  isBusy,
  onComplete,
}: TaskRowProps) => (
  <div className="flex items-center gap-1">
    <Link
      to={to}
      className="flex min-h-14 min-w-0 flex-1 items-center gap-3 rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <span className={iconClassName}>
        <Icon className="size-[18px]" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        <span className={detailClassName}>{detail}</span>
      </span>
    </Link>
    <button
      type="button"
      aria-label={completeLabel}
      disabled={isBusy}
      onClick={onComplete}
      className="group grid size-11 shrink-0 place-items-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <span className="grid size-7 place-items-center rounded-full border-2 border-muted-foreground/60 text-transparent transition-colors group-hover:border-success group-hover:text-success group-active:bg-success group-active:text-white group-disabled:border-success group-disabled:bg-success group-disabled:text-white">
        <Check className="size-4" strokeWidth={3} aria-hidden />
      </span>
    </button>
  </div>
)

export { TaskRow }
