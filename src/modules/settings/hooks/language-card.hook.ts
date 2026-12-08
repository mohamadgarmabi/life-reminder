import { updateSettings } from '#/modules/settings/stores/settings.store'
import type { SettingsPickerOption } from '#/modules/settings/types'
import { pickerGroups, pickerLabel } from '#/modules/settings/utils/settings-picker'
import { useI18n } from '#/modules/shell/hooks/i18n.hook'
import type { Language } from '#/modules/shell/utils/i18n'

const LANGUAGES: SettingsPickerOption<Language>[] = [
  { value: 'fa', label: 'فارسی' },
  { value: 'en', label: 'English' },
]

const useLanguageCard = () => {
  const { lang, t } = useI18n()

  return {
    t,
    currentLabel: pickerLabel(LANGUAGES, lang),
    languageGroups: pickerGroups(LANGUAGES, lang, (language) => updateSettings({ language })),
  }
}

export { useLanguageCard }
