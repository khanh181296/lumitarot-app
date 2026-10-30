import * as Haptics from 'expo-haptics'
import { router } from 'expo-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ScrollView, TextInput, useWindowDimensions, View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'

import { Button, Text } from '@/components/ui'
import { playEffect } from '@/lib/sound'
import { useThemeColors } from '@/lib/theme'
import { entering, useToday } from '@/lib/utils'

import { dailyCard, dailyStreak } from '../model'
import { useTarotStore } from '../store'
import { CardMeaning } from './meaning'
import { FlipCard } from './tarot-card'

const MAX_NOTE = 500

/** The card of the day: face down until tapped, then its meaning and a place for a note */
export function TodayPage() {
  const { t, i18n } = useTranslation()
  const { width } = useWindowDimensions()
  const { colors } = useThemeColors()
  const today = useToday()
  const seed = useTarotStore((state) => state.deviceSeed)
  const reversals = useTarotStore((state) => state.reversals)
  const entry = useTarotStore((state) => state.daily[today])
  const [noteDay, setNoteDay] = useState(today)
  const [note, setNote] = useState(entry?.note ?? '')
  // A new day brings its own empty note
  if (noteDay !== today) {
    setNoteDay(today)
    setNote(entry?.note ?? '')
  }
  const drawn = dailyCard(today, seed, reversals)
  const daily = useTarotStore((state) => state.daily)
  const streak = dailyStreak(daily)
  const revealed = entry?.revealed ?? false
  const date = new Intl.DateTimeFormat(i18n.language, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date())

  const reveal = () => {
    if (revealed) {
      router.push({ pathname: '/card/[id]', params: { id: drawn.id } })
      return
    }
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    playEffect('badge')
    useTarotStore.getState().revealDaily(today)
  }

  return (
    <ScrollView contentContainerClassName="items-center gap-5 px-6 pb-16 pt-2">
      <View className="items-center gap-1">
        <Text variant="label" className="uppercase tracking-[3px] text-gold">
          {t('today.title')}
        </Text>
        <Text tone="muted" className="capitalize">
          {date}
        </Text>
        {streak > 1 && (
          <Text variant="caption" className="text-gold">
            {t('today.streak', { count: streak })}
          </Text>
        )}
      </View>
      <FlipCard
        drawn={drawn}
        width={Math.min(230, width * 0.56)}
        revealed={revealed}
        onPress={reveal}
        accessibilityLabel={revealed ? t('today.openCard') : t('today.tapToReveal')}
      />
      {!revealed ? (
        <Text tone="muted" className="text-center">
          {t('today.hint')}
        </Text>
      ) : (
        <Animated.View entering={entering(FadeInDown.duration(500))}>
          <View className="w-full gap-5">
            <CardMeaning drawn={drawn} />
            <View className="gap-2">
              <Text variant="label" tone="muted">
                {t('today.noteLabel')}
              </Text>
              <TextInput
                value={note}
                maxLength={MAX_NOTE}
                multiline
                placeholder={t('today.notePlaceholder')}
                placeholderTextColor={colors['muted-foreground']}
                selectionColor={colors.primary}
                onChangeText={(value) => {
                  setNote(value)
                  useTarotStore.getState().setDailyNote(today, value)
                }}
                className="min-h-24 rounded-2xl border border-border bg-card/60 p-4 font-sans text-base text-foreground"
                style={{ textAlignVertical: 'top' }}
              />
            </View>
            <Button
              variant="outline"
              label={t('today.moreAbout')}
              onPress={() => router.push({ pathname: '/card/[id]', params: { id: drawn.id } })}
            />
          </View>
        </Animated.View>
      )}
    </ScrollView>
  )
}
