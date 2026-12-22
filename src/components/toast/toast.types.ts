import type { ToastRegionProps } from '@ui-sdk/react/toast'

type ToasterProps = Omit<ToastRegionProps, 'children' | 'className'> & {
  /** Accessible name of each toast's close button. */
  closeLabel: string
}

export type { ToasterProps }
