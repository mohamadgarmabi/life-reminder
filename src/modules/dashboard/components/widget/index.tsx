import { lazy, Suspense } from 'react'
import { useWidget } from '#/modules/dashboard/hooks/widget.hook'
import type { WidgetProps } from '#/modules/dashboard/types'

const EditableWidget = lazy(() => import('#/modules/dashboard/components/editable-widget'))

/** Home-screen tile. Long-press (or the header's edit button) enters edit mode, see EditableWidget. */
const Widget = (props: WidgetProps) => {
  const { id, className, surfaceClassName, pressHandlers } = useWidget(props)
  const tile = (
    <div data-widget={id} className={className} {...pressHandlers}>
      <div className={surfaceClassName}>{props.children}</div>
    </div>
  )
  if (!props.editing) return tile
  return (
    <Suspense fallback={tile}>
      <EditableWidget {...props} />
    </Suspense>
  )
}

export { Widget }
