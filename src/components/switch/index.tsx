import { Switch as SwitchPrimitive } from 'radix-ui'
import { cn } from '#/modules/shell/utils/cn'
import { switchThumbVariants, switchVariants } from './switch.styles'
import type { SwitchProps } from './switch.types'

const Switch = ({ className, size = 'default', ...props }: SwitchProps) => (
  <SwitchPrimitive.Root data-slot="switch" data-size={size} className={cn(switchVariants(), className)} {...props}>
    <SwitchPrimitive.Thumb data-slot="switch-thumb" className={switchThumbVariants()} />
  </SwitchPrimitive.Root>
)

export { Switch }
