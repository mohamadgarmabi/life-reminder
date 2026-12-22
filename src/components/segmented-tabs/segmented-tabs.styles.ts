import { cva } from 'class-variance-authority'

const segmentedTabsStyles = cva('relative isolate flex w-full items-center rounded-xl bg-fill p-1')

const segmentedIndicatorStyles = cva([
  'absolute top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) -z-10 hidden rounded-lg bg-popover shadow-sm data-visible:block',
  'h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width)',
  'transition-[left,width] duration-200 ease-out motion-reduce:transition-none',
])

const segmentedItemStyles = cva([
  'flex h-8 min-w-fit flex-1 cursor-pointer items-center justify-center rounded-lg px-3 text-[13px] font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none select-none',
  'focus-visible:ring-[3px] focus-visible:ring-ring/50 data-checked:font-semibold data-checked:text-foreground',
])

export { segmentedTabsStyles, segmentedIndicatorStyles, segmentedItemStyles }
