import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { cn } from '#/modules/shell/utils/cn'
import { segmentedIndicatorStyles, segmentedItemStyles, segmentedTabsStyles } from './segmented-tabs.styles'
import type { SegmentedTabsProps } from './segmented-tabs.types'

/** One-of-many filter with a sliding highlight. */
const SegmentedTabs = <T extends string>({
  options,
  value,
  onValueChange,
  className,
  'aria-label': ariaLabel,
}: SegmentedTabsProps<T>) => (
  <SegmentedControl<T>
    aria-label={ariaLabel}
    value={value}
    onValueChange={(next) => next !== null && onValueChange(next)}
    className={cn(segmentedTabsStyles(), className)}
  >
    <SegmentedControlIndicator className={segmentedIndicatorStyles()} />
    {options.map((o) => (
      <SegmentedControlItem key={o.value} value={o.value} className={segmentedItemStyles()}>
        {o.label}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
)

export { SegmentedTabs }
