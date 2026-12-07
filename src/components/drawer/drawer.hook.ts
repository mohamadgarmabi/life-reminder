import { useEffect, useRef, useState } from 'react'
import type { AnimationEventHandler, CSSProperties, TransitionEventHandler } from 'react'
import type { DrawerSize } from './drawer.types'

/** Whether the drawer's box reaches the top edge of the visible viewport. */
const fillsViewportAt = (node: HTMLElement, size: DrawerSize) => {
  const rect = node.getBoundingClientRect()
  const viewportHeight = window.visualViewport?.height ?? window.innerHeight
  return size === 'full' || (size === 'auto' && (rect.top <= 8 || rect.height >= viewportHeight - 8))
}

/** Tracks when a bottom drawer reaches the top edge of the visible viewport. */
const useDrawerViewport = ({
  size,
  onAnimationEnd,
  onTransitionEnd,
}: {
  size: DrawerSize
  onAnimationEnd?: AnimationEventHandler<HTMLDivElement>
  onTransitionEnd?: TransitionEventHandler<HTMLDivElement>
}) => {
  const contentRef = useRef<HTMLDivElement>(null)
  const [fillsViewport, setFillsViewport] = useState(size === 'full')

  const update = () => {
    const node = contentRef.current
    if (node) setFillsViewport(fillsViewportAt(node, size))
  }

  const handleAnimationEnd: AnimationEventHandler<HTMLDivElement> = (event) => {
    onAnimationEnd?.(event)
    update()
  }

  const handleTransitionEnd: TransitionEventHandler<HTMLDivElement> = (event) => {
    onTransitionEnd?.(event)
    update()
  }

  const contentStyle: CSSProperties = {
    borderTopLeftRadius: fillsViewport ? 0 : '1rem',
    borderTopRightRadius: fillsViewport ? 0 : '1rem',
  }

  useEffect(() => {
    const node = contentRef.current
    if (!node) return
    const measure = () => setFillsViewport(fillsViewportAt(node, size))
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    window.addEventListener('resize', measure)
    window.visualViewport?.addEventListener('resize', measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.visualViewport?.removeEventListener('resize', measure)
    }
  }, [size])

  return { contentRef, fillsViewport, contentStyle, handleAnimationEnd, handleTransitionEnd }
}

export { useDrawerViewport }
