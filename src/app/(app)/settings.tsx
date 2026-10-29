import { RotateCcw } from 'lucide-react-native'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'

import { SubScreen } from '@/components/layout/sub-screen'
import { Card, Divider, Icon, Switch, Text } from '@/components/ui'
import {
  AboutSection,
  AppearanceSection,
  GeneralSection,
  LanguageItem,
  PrivacyItem,
  RemindersItem,
} from '@/features/settings'
import { useTarotStore } from '@/features/tarot'

export default function SettingsScreen() {
  const { t } = useTranslation()
  const reversals = useTarotStore((state) => state.reversals)
  return (
    <SubScreen title={t('settings.title')}>
      <Card>
        <View className="min-h-14 flex-row items-center gap-3 px-4 py-3">
          <Icon as={RotateCcw} size={20} color="muted-foreground" />
          <View className="flex-1">
            <Text>{t('tarotSettings.reversals')}</Text>
            <Text variant="caption" tone="muted">
              {t('tarotSettings.reversalsHint')}
            </Text>
          </View>
          <Switch
            value={reversals}
            onValueChange={(value) => useTarotStore.getState().setReversals(value)}
            accessibilityLabel={t('tarotSettings.reversals')}
          />
        </View>
      </Card>
      <GeneralSection />
      <AppearanceSection />
      <Card>
        <LanguageItem />
        <Divider className="ml-12" />
        <RemindersItem />
        <PrivacyItem />
      </Card>
      <AboutSection />
    </SubScreen>
  )
}
