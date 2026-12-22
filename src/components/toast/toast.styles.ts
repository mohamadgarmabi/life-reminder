import { cva } from 'class-variance-authority'

// The stack (offsets, swipe, enter/leave) is plain CSS in styles.css under `.app-toast`: it is driven by the
// variables and data attributes @ui-sdk/react/toast sets.
const toastRegionStyles = cva('app-toast-region')

const toastStyles = cva(
  'app-toast flex items-center gap-3 rounded-2xl bg-popover py-3 ps-4 pe-2 text-sm text-popover-foreground shadow-[var(--material-shadow)] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
)

const toastIconVariants = cva(
  'size-5 shrink-0 data-[type=error]:text-destructive data-[type=info]:text-primary data-[type=success]:text-success data-[type=warning]:text-warning',
)

const toastTextStyles = cva('min-w-0 flex-1 break-words whitespace-pre-line [&>:empty]:hidden')

const toastActionStyles = cva('shrink-0')

const toastCloseStyles = cva(
  'grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4',
)

export { toastRegionStyles, toastStyles, toastIconVariants, toastTextStyles, toastActionStyles, toastCloseStyles }
