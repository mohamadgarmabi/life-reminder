import { cva } from 'class-variance-authority'

const progressVariants = cva('relative h-2 w-full overflow-hidden rounded-full bg-primary/20')

const progressIndicatorVariants = cva(
  'h-full rounded-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none',
)

export { progressVariants, progressIndicatorVariants }
