import { cn } from '#/modules/shell/utils/cn'
import type { ImageProps } from './image.type'

/** Fills its box by default; the caller's className (e.g. object-cover, size-20) wins. Decodes off the main thread. */
const Image = ({ className, alt = '', ...props }: ImageProps) => (
  <img alt={alt} decoding="async" className={cn('size-full', className)} {...props} />
)

export default Image
