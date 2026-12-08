import { Check } from 'lucide-react'
import { createElement } from 'react'
import type { SettingsPickerOption } from '#/modules/settings/types'

/** One sheet group of options; the selected one gets a check, the others an empty slot so labels line up. */
const pickerGroups = <T extends string>(
  options: readonly SettingsPickerOption<T>[],
  value: T,
  onSelect: (value: T) => void,
) => [
  {
    items: options.map((o) => ({
      key: o.value,
      label: o.label,
      icon:
        o.value === value
          ? createElement(Check, { className: 'size-5 text-primary', 'aria-hidden': true })
          : createElement('span', { className: 'size-5', 'aria-hidden': true }),
      onSelect: () => onSelect(o.value),
    })),
  },
]

/** Label of the selected option, shown on the picker button. */
const pickerLabel = <T extends string>(options: readonly SettingsPickerOption<T>[], value: T) =>
  options.find((o) => o.value === value)?.label ?? value

export { pickerGroups, pickerLabel }
