import { Maximize2, Minimize2 } from 'lucide-react'
import { motion } from 'motion/react'
import { useEditableWidget } from '#/modules/dashboard/hooks/widget.hook'
import type { WidgetProps } from '#/modules/dashboard/types'

/** A home tile in edit mode: drag to reorder, corner button resizes. Its own chunk, so Home loads without motion. */
const EditableWidget = (props: WidgetProps) => {
  const { id, className, surfaceClassName, isLarge, sizeLabel, handleDrag, handleToggleSize } = useEditableWidget(props)

  return (
    <motion.div
      layout
      data-widget={id}
      drag
      dragSnapToOrigin
      dragMomentum={false}
      whileDrag={{ scale: 1.05, zIndex: 20 }}
      onDrag={handleDrag}
      className={className}
    >
      {/* inert: links inside stop reacting so a press always grabs the tile. */}
      <div inert className={surfaceClassName}>
        {props.children}
      </div>
      <button
        type="button"
        aria-label={sizeLabel}
        onClick={handleToggleSize}
        className="absolute -top-2 -inset-s-2 z-10 grid size-7 place-items-center rounded-full bg-primary text-primary-foreground shadow-md outline-none after:absolute after:-inset-2 focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {isLarge && <Minimize2 className="size-3.5" aria-hidden />}
        {!isLarge && <Maximize2 className="size-3.5" aria-hidden />}
      </button>
    </motion.div>
  )
}

export default EditableWidget
