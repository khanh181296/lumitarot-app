import { router } from 'expo-router'
import { BookOpen, Star } from 'lucide-react-native'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FlatList, Pressable, ScrollView, useWindowDimensions, View } from 'react-native'

import { Icon, SegmentedControl, Text } from '@/components/ui'
import { cn } from '@/lib/utils'

import { cardText } from '../content'
import { DECK, SUITS } from '../deck'
import { useTarotStore } from '../store'
import { CardFace } from './tarot-card'

type Tab = 'journal' | 'library'

/** Past readings (with favourites) and the full 78-card library */
export function JournalPage() {
  const { t } = useTranslation()
  const [tab, setTab] = useState<Tab>('journal')
  return (
    <View className="flex-1 gap-4 px-5 pt-2">
      <SegmentedControl
        options={[
          { value: 'journal', label: t('journal.tab') },
          { value: 'library', label: t('library.tab') },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'journal' ? <Readings /> : <Library />}
    </View>
  )
}

function Readings() {
  const { t, i18n } = useTranslation()
  const readings = useTarotStore((state) => state.readings)
  const [favorites, setFavorites] = useState(false)
  const list = [...readings].reverse().filter((reading) => !favorites || reading.favorite)
  const date = new Intl.DateTimeFormat(i18n.language, {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })

  if (readings.length === 0) {
    return (
      <View className="flex-1 items-center justify-center gap-3 px-6 pb-24">
        <Icon as={BookOpen} size={40} color="primary" />
        <Text variant="h3" className="text-center">
          {t('journal.emptyTitle')}
        </Text>
        <Text tone="muted" className="text-center">
          {t('journal.emptyBody')}
        </Text>
      </View>
    )
  }

  return (
    <FlatList
      data={list}
      keyExtractor={(item) => item.id}
      contentContainerClassName="gap-3 pb-16"
      ListHeaderComponent={
        <Pressable
          accessibilityRole="switch"
          accessibilityState={{ checked: favorites }}
          onPress={() => setFavorites((value) => !value)}
          className={cn(
            'mb-1 h-9 flex-row items-center gap-2 self-start rounded-full border px-3',
            favorites ? 'border-gold bg-gold/15' : 'border-border',
          )}
        >
          <Icon as={Star} size={14} color={favorites ? 'gold' : 'muted-foreground'} />
          <Text variant="label">{t('journal.favorites')}</Text>
        </Pressable>
      }
      ListEmptyComponent={
        <Text tone="muted" className="py-10 text-center">
          {t('journal.noFavorites')}
        </Text>
      }
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/journal/[id]', params: { id: item.id } })}
          className="gap-3 rounded-2xl border border-border bg-card/70 p-4 active:opacity-80"
        >
          <View className="flex-row items-center gap-2">
            <Text variant="h3" className="flex-1" numberOfLines={1}>
              {t(`spreads.${item.spread}.name`)}
            </Text>
            {item.favorite && <Icon as={Star} size={16} color="gold" />}
            <Text variant="caption" tone="muted">
              {date.format(new Date(item.createdAt))}
            </Text>
          </View>
          {item.question ? (
            <Text tone="muted" numberOfLines={2} className="italic">
              “{item.question}”
            </Text>
          ) : null}
          <View className="flex-row flex-wrap gap-1.5">
            {item.cards.slice(0, 10).map((drawn) => (
              <CardFace key={drawn.id} drawn={drawn} width={34} />
            ))}
          </View>
          <Text variant="caption" numberOfLines={1}>
            {item.cards.map((drawn) => cardText(drawn.id, i18n.language).name).join(' · ')}
          </Text>
        </Pressable>
      )}
    />
  )
}

function Library() {
  const { t } = useTranslation()
  const { width } = useWindowDimensions()
  const cardWidth = Math.floor((width - 40 - 3 * 10) / 4)
  const groups = [
    {
      key: 'major',
      title: t('library.major'),
      cards: DECK.filter((card) => card.arcana === 'major'),
    },
    ...SUITS.map((suit) => ({
      key: suit,
      title: t(`library.suits.${suit}`),
      cards: DECK.filter((card) => card.suit === suit),
    })),
  ]
  return (
    <ScrollView contentContainerClassName="gap-5 pb-16">
      {groups.map((group) => (
        <View key={group.key} className="gap-2">
          <Text variant="label" className="uppercase tracking-[2px] text-gold">
            {group.title}
          </Text>
          <View className="flex-row flex-wrap" style={{ gap: 10 }}>
            {group.cards.map((card) => (
              <Pressable
                key={card.id}
                accessibilityRole="button"
                onPress={() => router.push({ pathname: '/card/[id]', params: { id: card.id } })}
                className="active:opacity-80"
              >
                <CardFace drawn={{ id: card.id, reversed: false }} width={cardWidth} />
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  )
}
