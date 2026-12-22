import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { WidgetConfig, WidgetId, WidgetProps } from '#/modules/dashboard/types'
import { SIZE_LABEL, WIDGET_LABEL } from '#/modules/dashboard/utils/dashboard.constants'
import { cn } from '#/modules/shell/utils/cn'
import { t } from '#/modules/shell/utils/i18n'

const LONG_PRESS_MS = 500
// After a swap the neighbours animate under the finger; without a pause they would swap straight back.
const MOVE_COOLDOWN_MS = 250

const SPAN = {
  // Square grid cells (home view): mini 1×1, small 2×2, so tiles can be mixed in any order.
  mini: 'col-span-1',
  small: 'col-span-2 row-span-2',
  large: 'col-span-4 min-h-40',
} as const

const tileStyles = ({ id, size }: WidgetConfig, editing: boolean) => ({
  className: cn(
    'relative min-w-0 select-none [-webkit-touch-callout:none]',
    SPAN[size],
    id === 'focus' && 'min-h-0', // shrinks to its header once the day's tasks are done
    editing && 'touch-none cursor-grab active:cursor-grabbing',
  ),
  surfaceClassName: cn(
    'surface relative flex h-full flex-col rounded-3xl',
    size === 'mini' ? 'p-2.5' : 'p-4',
    editing && 'widget-wiggle',
  ),
})

const useWidget = ({ config, editing, onLongPress }: WidgetProps) => {
  const pressTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const cancelPress = () => clearTimeout(pressTimer.current)
  useEffect(() => () => clearTimeout(pressTimer.current), [])

  return {
    id: config.id,
    ...tileStyles(config, false),
    pressHandlers: {
      onPointerDown: (e: ReactPointerEvent) => {
        if (!editing && e.isPrimary) pressTimer.current = setTimeout(onLongPress, LONG_PRESS_MS)
      },
      onPointerUp: cancelPress,
      onPointerLeave: cancelPress,
      onPointerCancel: cancelPress,
      // A scroll starting on the widget is not a long press.
      onPointerMove: (e: ReactPointerEvent) =>
        Math.abs(e.movementX) + Math.abs(e.movementY) > 4 ? cancelPress() : undefined,
    },
  }
}

const useEditableWidget = ({ config, onMove, onToggleSize }: WidgetProps) => {
  const lastMove = useRef(0)

  const handleDrag = (event: PointerEvent) => {
    if (performance.now() - lastMove.current < MOVE_COOLDOWN_MS) return
    const target = document
      .elementsFromPoint(event.clientX, event.clientY)
      .map((el) => el.closest<HTMLElement>('[data-widget]'))
      .find((el) => el && el.dataset.widget !== config.id)
    if (!target) return
    lastMove.current = performance.now()
    onMove(config.id, target.dataset.widget as WidgetId)
  }

  return {
    id: config.id,
    ...tileStyles(config, true),
    isLarge: config.size === 'large',
    sizeLabel: t('dashboard.size.toggle', { label: t(WIDGET_LABEL[config.id]), size: t(SIZE_LABEL[config.size]) }),
    handleDrag,
    handleToggleSize: () => onToggleSize(config.id),
  }
}

export { useWidget, useEditableWidget }
