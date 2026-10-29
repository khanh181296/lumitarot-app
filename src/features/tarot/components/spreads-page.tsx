import { router } from 'expo-router'
import { ChevronRight } from 'lucide-react-native'
import { useTranslation } from 'react-i18next'
import { Pressable, ScrollView, View } from 'react-native'
import Svg, { Rect } from 'react-native-svg'

import { Icon, Text } from '@/components/ui'

import { SPREAD_IDS, type SpreadId, SPREADS } from '../model'
import { GOLD } from './emblems'

/** Tiny face-down cards in the shape of a spread, as its icon */
function SpreadIcon({ spread }: { spread: SpreadId }) {
  const count = SPREADS[spread].length
  if (spread === 'celtic') {
    const cells = [
      [22, 18],
      [26, 18],
      [22, 4],
      [10, 18],
      [22, 32],
      [34, 18],
      [48, 34],
      [48, 22],
      [48, 10],
      [48, -2],
    ]
    return (
      <Svg width={60} height={48} viewBox="0 -4 60 52">
        {cells.map(([x, y], i) => (
          <Rect
            key={i}
            x={x}
            y={y}
            width={8}
            height={12}
            rx={1.5}
            fill={i === 1 ? 'none' : '#5B1830'}
            stroke={GOLD}
            strokeWidth={1}
            transform={i === 1 ? `rotate(90 ${x! + 4} ${y! + 6})` : undefined}
          />
        ))}
      </Svg>
    )
  }
  const w = 12
  const gap = 4
  const total = count * w + (count - 1) * gap
  return (
    <Svg width={60} height={48}>
      {Array.from({ length: count }, (_, i) => (
        <Rect
          key={i}
          x={(60 - total) / 2 + i * (w + gap)}
          y={14}
          width={w}
          height={20}
          rx={2}
          fill="#5B1830"
          stroke={GOLD}
          strokeWidth={1.2}
        />
      ))}
    </Svg>
  )
}

/** Every spread on offer, each with what it is for and how many cards it uses */
export function SpreadsPage() {
  const { t } = useTranslation()
  return (
    <ScrollView contentContainerClassName="gap-3 px-5 pb-16 pt-2">
      <View className="items-center gap-1 pb-2">
        <Text variant="label" className="uppercase tracking-[3px] text-gold">
          {t('spreads.title')}
        </Text>
        <Text tone="muted" className="text-center">
          {t('spreads.subtitle')}
        </Text>
      </View>
      {SPREAD_IDS.map((spread) => (
        <Pressable
          key={spread}
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/reading', params: { spread } })}
          className="flex-row items-center gap-3 rounded-2xl border border-border bg-card/70 p-4 active:opacity-80"
        >
          <SpreadIcon spread={spread} />
          <View className="flex-1 gap-0.5">
            <Text variant="h3">{t(`spreads.${spread}.name`)}</Text>
            <Text variant="caption" tone="muted">
              {t(`spreads.${spread}.about`)}
            </Text>
            <Text variant="caption" className="text-gold">
              {t('spreads.cards', { count: SPREADS[spread].length })}
            </Text>
          </View>
          <Icon as={ChevronRight} size={18} color="muted-foreground" />
        </Pressable>
      ))}
    </ScrollView>
  )
}
