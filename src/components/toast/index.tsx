import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  toast,
  type ToastData,
} from '@ui-sdk/react/toast'
import { CircleCheck, Info, OctagonX, TriangleAlert, X, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { buttonVariants } from '#/components/button'
import {
  toastActionStyles,
  toastCloseStyles,
  toastIconVariants,
  toastRegionStyles,
  toastStyles,
  toastTextStyles,
} from './toast.styles'
import type { ToasterProps } from './toast.types'

const ICONS: Record<string, LucideIcon> = {
  success: CircleCheck,
  info: Info,
  warning: TriangleAlert,
  error: OctagonX,
}

const ToastIcon = ({ type }: { type: string | undefined }) => {
  const Icon = ICONS[type ?? '']
  return Icon ? <Icon data-type={type} className={toastIconVariants()} aria-hidden /> : null
}

/** Stands once at the app's root; `toast()` shows a message from anywhere. */
const Toaster = ({ closeLabel, ...props }: ToasterProps) => (
  <ToastRegion side="bottom" align="center" className={toastRegionStyles()} {...props}>
    {(data: ToastData<ReactNode>) => (
      <Toast className={toastStyles()}>
        <ToastIcon type={data.type} />
        <div className={toastTextStyles()}>
          <ToastTitle className="font-medium" />
          <ToastDescription className="text-muted-foreground" />
        </div>
        {data.action && (
          <ToastAction
            className={buttonVariants({ variant: 'secondary', size: 'sm', className: toastActionStyles() })}
          />
        )}
        <ToastClose aria-label={closeLabel} className={toastCloseStyles()}>
          <X aria-hidden />
        </ToastClose>
      </Toast>
    )}
  </ToastRegion>
)

export { Toaster, toast }
