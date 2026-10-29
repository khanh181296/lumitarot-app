import { router, useLocalSearchParams } from 'expo-router'
import { Share2, Star, Trash2 } from 'lucide-react-native'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable, TextInput, View } from 'react-native'

import { dialog, toast } from '@/components/feedback'
import { SubScreen } from '@/components/layout/sub-screen'
import { Button, EmptyState, Icon, Text } from '@/components/ui'
import {
  CardFace,
  CardMeaning,
  cardText,
  SPREADS,
  useTarotStore,
  yesNoAnswer,
} from '@/features/tarot'
import { shareText } from '@/lib/share'
import { useThemeColors } from '@/lib/theme'

const MAX_NOTE = 1000

/** A past reading: its cards and meanings, with a note, a star and delete */
export default function JournalEntryScreen() {
  const { t, i18n } = useTranslation()
  const { colors } = useThemeColors()
  const { id } = useLocalSearchParams<{ id: string }>()
  const reading = useTarotStore((state) => state.readings.find((item) => item.id === id))
  const [note, setNote] = useState(reading?.note ?? '')

  if (!reading) {
    return (
      <SubScreen title={t('journal.tab')}>
        <EmptyState title={t('journal.missing')} />
      </SubScreen>
    )
  }

  const positions = SPREADS[reading.spread]
  const share = async () => {
    const lines = reading.cards.map((drawn, index) => {
      const text = cardText(drawn.id, i18n.language)
      return `${index + 1}. ${t(`positions.${positions[index]!}`)}: ${text.name}${drawn.reversed ? ` (${t('tarot.reversed')})` : ''} — ${drawn.reversed ? text.reversed : text.upright}`
    })
    const message = [
      `🔮 ${t(`spreads.${reading.spread}.name`)}`,
      reading.question ? `“${reading.question}”` : '',
      ...lines,
      t('journal.shareFooter'),
    ]
      .filter(Boolean)
      .join('\n\n')
    const result = await shareText(message)
    if (result === 'copied') toast.success(t('share.copied'))
    if (result === 'failed') toast.error(t('share.failed'))
  }
  const remove = async () => {
    const ok = await dialog.confirm({
      title: t('journal.deleteTitle'),
      message: t('journal.deleteBody'),
      confirmLabel: t('common.delete'),
      destructive: true,
    })
    if (!ok) return
    useTarotStore.getState().deleteReading(reading.id)
    router.back()
  }

  return (
    <SubScreen
      title={t(`spreads.${reading.spread}.name`)}
      subtitle={new Intl.DateTimeFormat(i18n.language, {
        dateStyle: 'long',
        timeStyle: 'short',
      }).format(new Date(reading.createdAt))}
    >
      <View className="flex-row gap-2">
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: reading.favorite }}
          onPress={() =>
            useTarotStore.getState().updateReading(reading.id, { favorite: !reading.favorite })
          }
          className="h-10 flex-row items-center gap-2 rounded-full border border-border px-4"
        >
          <Icon as={Star} size={16} color={reading.favorite ? 'gold' : 'muted-foreground'} />
          <Text variant="label">{reading.favorite ? t('journal.starred') : t('journal.star')}</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => void share()}
          className="h-10 flex-row items-center gap-2 rounded-full border border-border px-4"
        >
          <Icon as={Share2} size={16} color="muted-foreground" />
          <Text variant="label">{t('journal.share')}</Text>
        </Pressable>
      </View>
      {reading.question ? (
        <Text className="text-center font-serif text-xl italic">“{reading.question}”</Text>
      ) : null}
      <View className="flex-row flex-wrap justify-center gap-2">
        {reading.cards.map((drawn) => (
          <CardFace key={drawn.id} drawn={drawn} width={reading.cards.length > 3 ? 56 : 96} />
        ))}
      </View>
      {reading.spread === 'yesNo' && reading.cards[0] && (
        <Text className="text-center font-serif-bold text-3xl text-gold">
          {t(`yesNo.${yesNoAnswer(reading.cards[0])}`)}
        </Text>
      )}
      {reading.cards.map((drawn, index) => (
        <CardMeaning
          key={drawn.id}
          drawn={drawn}
          position={`${index + 1}. ${t(`positions.${positions[index]!}`)}`}
          compact={reading.cards.length > 3}
        />
      ))}
      <View className="gap-2">
        <Text variant="label" tone="muted">
          {t('journal.noteLabel')}
        </Text>
        <TextInput
          value={note}
          onChangeText={(value) => {
            setNote(value)
            useTarotStore.getState().updateReading(reading.id, { note: value })
          }}
          maxLength={MAX_NOTE}
          multiline
          placeholder={t('journal.notePlaceholder')}
          placeholderTextColor={colors['muted-foreground']}
          selectionColor={colors.primary}
          className="min-h-28 rounded-2xl border border-border bg-card/60 p-4 font-sans text-base text-foreground"
          style={{ textAlignVertical: 'top' }}
        />
      </View>
      <Button
        variant="outline"
        icon={Trash2}
        label={t('journal.delete')}
        onPress={() => void remove()}
      />
    </SubScreen>
  )
}
