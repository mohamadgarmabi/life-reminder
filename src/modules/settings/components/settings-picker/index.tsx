import { ChevronDown } from 'lucide-react'
import { Button } from '#/components/button'
import type { SettingsPickerProps } from '#/modules/settings/types'
import { ActionSheet } from '#/modules/shell/components/action-sheet'

/** Compact value button at the end of a settings row; opens a bottom sheet to pick another value. */
const SettingsPicker = ({ id, title, label, groups }: SettingsPickerProps) => {
  return (
    <ActionSheet
      title={title}
      groups={groups}
      trigger={
        <Button id={id} variant="ghost" size="sm" className="shrink-0 gap-1 text-muted-foreground">
          {label}
          <ChevronDown aria-hidden />
        </Button>
      }
    />
  )
}

export { SettingsPicker }
