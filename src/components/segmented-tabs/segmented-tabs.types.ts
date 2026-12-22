type SegmentedOption<T extends string> = { value: T; label: string }

type SegmentedTabsProps<T extends string> = {
  options: readonly SegmentedOption<T>[]
  value: T
  onValueChange: (value: T) => void
  'aria-label': string
  className?: string
}

export type { SegmentedOption, SegmentedTabsProps }
