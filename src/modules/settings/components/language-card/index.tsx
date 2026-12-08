import { Languages } from 'lucide-react'
import { SettingsPicker } from '#/modules/settings/components/settings-picker'
import { SettingsRow } from '#/modules/settings/components/settings-row'
import { useLanguageCard } from '#/modules/settings/hooks/language-card.hook'

const LanguageCard = () => {
  const { t, currentLabel, languageGroups } = useLanguageCard()

  return (
    <SettingsRow
      icon={Languages}
      tone="bg-emerald-500"
      title={t('settings.language')}
      description={t('settings.languageHint')}
      trailing={<SettingsPicker title={t('settings.language')} label={currentLabel} groups={languageGroups} />}
    />
  )
}

export { LanguageCard }
