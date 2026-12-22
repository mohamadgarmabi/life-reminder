import { cva } from 'class-variance-authority'

// ::after extends the hit area to 44px for touch.
const switchVariants = cva([
  'peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors outline-none',
  'after:absolute after:-inset-x-1 after:-inset-y-2.5 after:content-[""]',
  'focus-visible:ring-[3px] focus-visible:ring-ring/50',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'data-[size=default]:h-[26px] data-[size=default]:w-[44px]',
  'data-[size=sm]:h-5 data-[size=sm]:w-8',
  'data-[state=checked]:bg-success data-[state=unchecked]:bg-foreground/20',
])

const switchThumbVariants = cva([
  'pointer-events-none block rounded-full bg-white shadow-[0_2px_6px_rgb(0_0_0/0.2)] transition-transform',
  'group-data-[size=default]/switch:size-[22px] group-data-[size=sm]/switch:size-4',
  'group-data-[size=default]/switch:data-[state=checked]:translate-x-[18px] rtl:group-data-[size=default]/switch:data-[state=checked]:-translate-x-[18px]',
  'group-data-[size=sm]/switch:data-[state=checked]:translate-x-3 rtl:group-data-[size=sm]/switch:data-[state=checked]:-translate-x-3',
])

export { switchVariants, switchThumbVariants }
