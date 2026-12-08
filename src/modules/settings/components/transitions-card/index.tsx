import { Layers } from 'lucide-react'
import { SettingsPicker } from '#/modules/settings/components/settings-picker'
import { SettingsRow } from '#/modules/settings/components/settings-row'
import { useTransitionsCard } from '#/modules/settings/hooks/transitions-card.hook'

const TransitionsCard = () => {
  const { t, currentLabel, transitionGroups } = useTransitionsCard()

  return (
    <SettingsRow
      icon={Layers}
      tone="bg-sky-500"
      title={t('settings.transitions')}
      trailing={<SettingsPicker title={t('settings.transitions')} label={currentLabel} groups={transitionGroups} />}
    />
  )
}

export { TransitionsCard }
