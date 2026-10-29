import { useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'

import { SubScreen } from '@/components/layout/sub-screen'
import { SegmentedControl, Text } from '@/components/ui'
import { cardById, CardFace, type CardId, CardMeaning, cardText, DECK } from '@/features/tarot'

/** One card in full: its face, both orientations, element, astrology and yes/no lean */
export default function CardScreen() {
  const { t, i18n } = useTranslation()
  const { id } = useLocalSearchParams<{ id: string }>()
  const valid = DECK.some((card) => card.id === id)
  const cardId = (valid ? id : 'fool') as CardId
  const [reversed, setReversed] = useState(false)
  const card = cardById(cardId)
  const text = cardText(cardId, i18n.language)

  return (
    <SubScreen title={text.name}>
      <View className="items-center">
        <CardFace drawn={{ id: cardId, reversed }} width={200} />
      </View>
      <SegmentedControl
        options={[
          { value: 'up', label: t('tarot.upright') },
          { value: 'rev', label: t('tarot.reversed') },
        ]}
        value={reversed ? 'rev' : 'up'}
        onChange={(value) => setReversed(value === 'rev')}
      />
      <CardMeaning drawn={{ id: cardId, reversed }} />
      <View className="flex-row gap-3">
        <Fact label={t('tarot.element')} value={t(`elements.${card.element}`)} />
        <Fact label={t('tarot.astrology')} value={t(`astro.${card.astrology}`)} />
        <Fact label={t('tarot.yesNo')} value={t(`yesNo.${card.yesNo}`)} />
      </View>
      <Text variant="caption" tone="muted" className="text-center">
        {card.arcana === 'major'
          ? t('library.majorNote')
          : t('library.minorNote', { suit: t(`library.suits.${card.suit!}`) })}
      </Text>
    </SubScreen>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-1 items-center gap-1 rounded-2xl border border-border bg-card/60 px-2 py-3">
      <Text variant="caption" tone="muted">
        {label}
      </Text>
      <Text variant="label" className="text-center">
        {value}
      </Text>
    </View>
  )
}
