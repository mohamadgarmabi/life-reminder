import { Slider as SliderPrimitive } from 'radix-ui'
import { cn } from '#/modules/shell/utils/cn'
import { sliderRangeVariants, sliderThumbVariants, sliderTrackVariants, sliderVariants } from './slider.styles'
import type { SliderProps } from './slider.types'

const Slider = ({ className, label, ...props }: SliderProps) => (
  <SliderPrimitive.Root data-slot="slider" className={cn(sliderVariants(), className)} {...props}>
    <SliderPrimitive.Track className={sliderTrackVariants()}>
      <SliderPrimitive.Range className={sliderRangeVariants()} />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb aria-label={label} className={sliderThumbVariants()} />
  </SliderPrimitive.Root>
)

export { Slider }
