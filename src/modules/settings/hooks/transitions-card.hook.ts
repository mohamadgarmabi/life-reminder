import { useSelector } from '@tanstack/react-store'
import { settingsStore, updateSettings } from '#/modules/settings/stores/settings.store'
import type { SettingsPickerOption } from '#/modules/settings/types'
import { pickerGroups, pickerLabel } from '#/modules/settings/utils/settings-picker'
import { useI18n } from '#/modules/shell/hooks/i18n.hook'

type Choice = 'on' | 'off'

const useTransitionsCard = () => {
  const { t } = useI18n()
  const value: Choice = useSelector(settingsStore, (s) => s.pageTransitions) ? 'on' : 'off'

  const options: SettingsPickerOption<Choice>[] = [
    { value: 'on', label: t('settings.transitionsOn') },
    { value: 'off', label: t('settings.transitionsOff') },
  ]

  return {
    t,
    currentLabel: pickerLabel(options, value),
    transitionGroups: pickerGroups(options, value, (next) => updateSettings({ pageTransitions: next === 'on' })),
  }
}

export { useTransitionsCard }
