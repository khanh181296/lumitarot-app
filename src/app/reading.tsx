import * as Haptics from 'expo-haptics'
import { router, useLocalSearchParams } from 'expo-router'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BackHandler, Pressable, TextInput, useWindowDimensions, View } from 'react-native'
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated'

import { dialog } from '@/components/feedback'
import { SubScreen } from '@/components/layout/sub-screen'
import { Button, Text } from '@/components/ui'
import {
  CardBack,
  CardMeaning,
  draw,
  type Drawn,
  elementBalance,
  FlipCard,
  type SpreadId,
  SPREADS,
  useTarotStore,
  yesNoAnswer,
} from '@/features/tarot'
import { maybeShowInterstitial, prepareInterstitial } from '@/lib/ads'
import { maybeAskForReview } from '@/lib/review'
import { playEffect } from '@/lib/sound'
import { useThemeColors } from '@/lib/theme'
import { cn, entering } from '@/lib/utils'

type Step = 'ask' | 'shuffle' | 'pick' | 'reveal'

/** Face-down cards fanned out to choose from */
const FAN = 21
const MAX_QUESTION = 140

/**
 * A reading from start to finish: ask, shuffle, pick cards from the fan, turn them over,
 * then read each position. The reading is kept in the journal once every card is face up.
 */
export default function ReadingScreen() {
  const { t } = useTranslation()
  const { spread: param } = useLocalSearchParams<{ spread?: string }>()
  const spread: SpreadId = param && param in SPREADS ? (param as SpreadId) : 'threeTime'
  const positions = SPREADS[spread]
  const reversals = useTarotStore((state) => state.reversals)
  const { colors } = useThemeColors()
  const [step, setStep] = useState<Step>('ask')
  const [question, setQuestion] = useState('')
  const [cards, setCards] = useState<Drawn[]>([])
  const [picked, setPicked] = useState<number[]>([])
  const [shown, setShown] = useState<boolean[]>([])
  const [savedId, setSavedId] = useState<string | null>(null)

  const allShown = shown.length > 0 && shown.every(Boolean)
  // Cards drawn but the reading not kept yet: leaving would lose it
  const midway = (step === 'pick' || step === 'reveal') && !savedId

  const leave = useCallback(async () => {
    if (
      midway &&
      !(await dialog.confirm({
        title: t('reading.leaveTitle'),
        message: t('reading.leaveBody'),
        confirmLabel: t('reading.leave'),
        destructive: true,
      }))
    ) {
      return
    }
    router.back()
  }, [midway, t])

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      void leave()
      return true
    })
    return () => subscription.remove()
  }, [leave])

  const shuffle = () => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
    playEffect('shuffle')
    setCards(draw(positions.length, Math.random, reversals))
    setPicked([])
    setStep('shuffle')
    void prepareInterstitial()
  }

  const pick = (slot: number) => {
    if (picked.includes(slot) || picked.length >= positions.length) return
    void Haptics.selectionAsync()
    playEffect('flip')
    const next = [...picked, slot]
    setPicked(next)
    if (next.length === positions.length) {
      setTimeout(() => {
        setShown(positions.map(() => false))
        setStep('reveal')
      }, 450)
    }
  }

  const show = (next: boolean[]) => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
    playEffect('chime')
    setShown(next)
    if (next.every(Boolean) && !savedId) {
      const id = useTarotStore.getState().saveReading({ spread, question: question.trim(), cards })
      setSavedId(id)
      void maybeAskForReview(useTarotStore.getState().readings.length)
      // A finished reading is a natural pause; the ad only shows if it is already loaded
      setTimeout(maybeShowInterstitial, 2500)
    }
  }

  const turn = (index: number) => {
    if (!shown[index]) show(shown.map((value, i) => value || i === index))
  }

  const turnAll = () => show(shown.map(() => true))

  return (
    <SubScreen title={t(`spreads.${spread}.name`)} onBack={() => void leave()}>
      {step === 'ask' && (
        <Animated.View entering={entering(FadeIn)}>
          <View className="gap-5">
            <Text tone="muted" className="text-center">
              {t(`spreads.${spread}.about`)}
            </Text>
            <View className="flex-row flex-wrap justify-center gap-2">
              {positions.map((position, index) => (
                <View key={position} className="rounded-full border border-border px-3 py-1">
                  <Text variant="caption">
                    {index + 1}. {t(`positions.${position}`)}
                  </Text>
                </View>
              ))}
            </View>
            <View className="gap-2">
              <Text variant="label">
                {spread === 'yesNo' ? t('reading.questionYesNo') : t('reading.question')}
              </Text>
              <TextInput
                value={question}
                onChangeText={setQuestion}
                maxLength={MAX_QUESTION}
                multiline
                placeholder={t(
                  spread === 'yesNo' ? 'reading.placeholderYesNo' : 'reading.placeholder',
                )}
                placeholderTextColor={colors['muted-foreground']}
                selectionColor={colors.primary}
                className="min-h-20 rounded-2xl border border-border bg-card/60 p-4 font-sans text-base text-foreground"
                style={{ textAlignVertical: 'top' }}
              />
              <Text variant="caption" tone="muted">
                {t('reading.questionHint')}
              </Text>
            </View>
            <Button size="lg" label={t('reading.shuffle')} onPress={shuffle} />
          </View>
        </Animated.View>
      )}

      {step === 'shuffle' && <Shuffle onDone={() => setStep('pick')} />}

      {step === 'pick' && (
        <Fan
          count={FAN}
          picked={picked}
          need={positions.length}
          onPick={pick}
          onReshuffle={shuffle}
        />
      )}

      {step === 'reveal' && (
        <Reveal
          spread={spread}
          cards={cards}
          shown={shown}
          question={question.trim()}
          onTurn={turn}
          onTurnAll={turnAll}
          done={allShown}
          savedId={savedId}
        />
      )}
    </SubScreen>
  )
}

/** A short shuffle: five backs slide out and back in, then the fan opens */
function Shuffle({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation()
  useEffect(() => {
    const id = setTimeout(onDone, 1700)
    return () => clearTimeout(id)
  }, [onDone])
  return (
    <View className="items-center gap-6 py-10">
      <View style={{ width: 120, height: 200 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <ShuffleCard key={i} index={i} />
        ))}
      </View>
      <Text tone="muted" className="italic">
        {t('reading.shuffling')}
      </Text>
    </View>
  )
}

function ShuffleCard({ index }: { index: number }) {
  const x = useSharedValue(0)
  useEffect(() => {
    const side = index % 2 === 0 ? 1 : -1
    x.value = withDelay(
      index * 90,
      withRepeat(
        withSequence(
          withTiming(side * 70, { duration: 220, easing: Easing.out(Easing.quad) }),
          withTiming(0, { duration: 220, easing: Easing.in(Easing.quad) }),
        ),
        3,
      ),
    )
  }, [index, x])
  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { rotate: `${x.value / 8}deg` }],
  }))
  return (
    <Animated.View style={[{ position: 'absolute', top: index * -2, left: 0 }, style]}>
      <CardBack width={116} />
    </Animated.View>
  )
}

/** Face-down cards spread in an arc; tapping one draws it */
function Fan({
  count,
  picked,
  need,
  onPick,
  onReshuffle,
}: {
  count: number
  picked: number[]
  need: number
  onPick: (slot: number) => void
  onReshuffle: () => void
}) {
  const { t } = useTranslation()
  const { width } = useWindowDimensions()
  const cardWidth = Math.min(64, width / 6.2)
  const spreadAngle = 70
  const radius = width * 1.05
  return (
    <Animated.View entering={entering(FadeIn)}>
      <View className="items-center gap-4">
        <Text className="text-center font-serif text-xl">
          {t('reading.pickCards', { count: need - picked.length })}
        </Text>
        <View style={{ width: '100%', height: cardWidth * 1.71 + 90 }}>
          {Array.from({ length: count }, (_, slot) => {
            const angle = -spreadAngle / 2 + (spreadAngle * slot) / (count - 1)
            const rad = (angle * Math.PI) / 180
            const chosen = picked.includes(slot)
            return (
              <Pressable
                key={slot}
                accessibilityRole="button"
                accessibilityLabel={t('reading.cardSlot', { number: slot + 1 })}
                onPress={() => onPick(slot)}
                disabled={chosen}
                style={{
                  position: 'absolute',
                  left: width / 2 - 20 - cardWidth / 2 + Math.sin(rad) * radius * 0.42,
                  top: 40 + (1 - Math.cos(rad)) * radius * 0.42 - (chosen ? 34 : 0),
                  transform: [{ rotate: `${angle}deg` }],
                  opacity: chosen ? 0.35 : 1,
                }}
              >
                <CardBack width={cardWidth} />
              </Pressable>
            )
          })}
        </View>
        <View className="w-full flex-row justify-center gap-2">
          {Array.from({ length: need }, (_, i) => (
            <View
              key={i}
              className={cn('size-2.5 rounded-full', i < picked.length ? 'bg-gold' : 'bg-border')}
            />
          ))}
        </View>
        <Button variant="ghost" label={t('reading.reshuffle')} onPress={onReshuffle} />
      </View>
    </Animated.View>
  )
}

/** The chosen cards laid out face down; turn each, then read every position */
function Reveal({
  spread,
  cards,
  shown,
  question,
  onTurn,
  onTurnAll,
  done,
  savedId,
}: {
  spread: SpreadId
  cards: Drawn[]
  shown: boolean[]
  question: string
  onTurn: (index: number) => void
  onTurnAll: () => void
  done: boolean
  savedId: string | null
}) {
  const { t } = useTranslation()
  const { width } = useWindowDimensions()
  const positions = SPREADS[spread]
  const columns = positions.length === 1 ? 1 : positions.length <= 3 ? 3 : 5
  const cardWidth = Math.min(
    positions.length === 1 ? 190 : 120,
    (width - 40 - (columns - 1) * 10) / columns,
  )
  const balance = useMemo(() => elementBalance(cards), [cards])
  const answer = spread === 'yesNo' && cards[0] ? yesNoAnswer(cards[0]) : null

  return (
    <View className="gap-6">
      {question ? (
        <Text className="text-center font-serif text-xl italic">“{question}”</Text>
      ) : null}
      <View className="flex-row flex-wrap justify-center" style={{ gap: 10 }}>
        {cards.map((drawn, index) => (
          <View key={drawn.id} className="items-center gap-1" style={{ width: cardWidth }}>
            <FlipCard
              drawn={drawn}
              width={cardWidth}
              revealed={shown[index] ?? false}
              onPress={() => onTurn(index)}
              accessibilityLabel={t('reading.turnCard', {
                position: t(`positions.${positions[index]!}`),
              })}
            />
            <Text variant="caption" tone="muted" numberOfLines={1} className="text-center">
              {index + 1}. {t(`positions.${positions[index]!}`)}
            </Text>
          </View>
        ))}
      </View>
      {!done ? (
        <View className="items-center gap-2">
          <Text tone="muted">{t('reading.tapToTurn')}</Text>
          <Button variant="outline" label={t('reading.turnAll')} onPress={onTurnAll} />
        </View>
      ) : (
        <Animated.View entering={entering(FadeInDown.duration(500))}>
          <View className="gap-8">
            {answer && (
              <View className="items-center gap-1 rounded-2xl border border-gold/60 bg-gold/10 p-5">
                <Text variant="label" className="uppercase tracking-[3px] text-gold">
                  {t('reading.answerTitle')}
                </Text>
                <Text className="font-serif-bold text-4xl">{t(`yesNo.${answer}`)}</Text>
                <Text tone="muted" className="text-center">
                  {t(`yesNo.${answer}Hint`)}
                </Text>
              </View>
            )}
            {cards.map((drawn, index) => (
              <CardMeaning
                key={drawn.id}
                drawn={drawn}
                position={`${index + 1}. ${t(`positions.${positions[index]!}`)}`}
                compact={positions.length > 3}
              />
            ))}
            {cards.length > 1 && (
              <View className="gap-2 rounded-2xl border border-border bg-card/60 p-5">
                <Text variant="h3">{t('reading.summaryTitle')}</Text>
                <Text className="leading-6">
                  {balance.dominant
                    ? t(`elements.${balance.dominant}Reading`)
                    : t('reading.summaryBalanced')}
                </Text>
                {balance.majors > 0 && (
                  <Text tone="muted" className="leading-6">
                    {t('reading.majors', { count: balance.majors })}
                  </Text>
                )}
              </View>
            )}
            <View className="gap-3">
              {savedId && (
                <Button
                  variant="outline"
                  label={t('reading.addNote')}
                  onPress={() =>
                    router.replace({ pathname: '/journal/[id]', params: { id: savedId } })
                  }
                />
              )}
              <Button label={t('reading.done')} onPress={() => router.back()} />
              <Text variant="caption" tone="muted" className="text-center">
                {t('reading.disclaimer')}
              </Text>
            </View>
          </View>
        </Animated.View>
      )}
    </View>
  )
}
