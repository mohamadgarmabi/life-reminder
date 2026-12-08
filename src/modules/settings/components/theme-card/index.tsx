import { Palette } from 'lucide-react'
import { SettingsPicker } from '#/modules/settings/components/settings-picker'
import { SettingsRow } from '#/modules/settings/components/settings-row'
import { useThemeCard } from '#/modules/settings/hooks/theme-card.hook'

const ThemeCard = () => {
  const { t, currentLabel, themeGroups } = useThemeCard()

  return (
    <SettingsRow
      icon={Palette}
      tone="bg-indigo-500"
      title={t('settings.theme')}
      description={t('settings.themeHint')}
      trailing={<SettingsPicker title={t('settings.theme')} label={currentLabel} groups={themeGroups} />}
    />
  )
}

export { ThemeCard }
