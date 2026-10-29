import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable, View } from 'react-native'
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import Svg, { Circle, G, Line, Path, Polygon, Rect } from 'react-native-svg'

import { Text } from '@/components/ui'

import { cardText } from '../content'
import { cardById, cardNumeral, type MajorId } from '../deck'
import type { Drawn } from '../model'
import { CourtMark, GOLD, INK, MajorEmblem, PIPS, SuitSymbol } from './emblems'

/** Card proportions of a standard 70 × 120 mm tarot deck */
export const CARD_RATIO = 1.71

const PARCHMENT = '#F6EBD3'
const WINE = '#5B1830'

/** The picture in the middle of a face: a trump's emblem, pips, or a court's crowned suit */
function Picture({ drawn, size }: { drawn: Drawn; size: number }) {
  const card = cardById(drawn.id)
  if (card.arcana === 'major') {
    return (
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <MajorEmblem id={card.id as MajorId} />
      </Svg>
    )
  }
  const rank = card.rank!
  if (rank === 'page' || rank === 'knight' || rank === 'queen' || rank === 'king') {
    return (
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <CourtMark rank={rank} />
        <G transform="translate(50 62) scale(2.2)">
          <SuitSymbol suit={card.suit!} />
        </G>
      </Svg>
    )
  }
  const count = rank === 'ace' ? 1 : Number(rank)
  const scale = count === 1 ? 3 : count <= 4 ? 1.5 : count <= 7 ? 1.2 : 1
  return (
    <Svg width={size} height={size * 1.15} viewBox="0 0 100 115">
      {PIPS[count]!.map(([x, y], index) => (
        <G key={index} transform={`translate(${x} ${y * 1.15}) scale(${scale})`}>
          <SuitSymbol suit={card.suit!} />
        </G>
      ))}
    </Svg>
  )
}

/** The printed face: parchment, a double gold frame, numeral, picture and name */
export function CardFace({ drawn, width }: { drawn: Drawn; width: number }) {
  const { i18n } = useTranslation()
  const height = width * CARD_RATIO
  const card = cardById(drawn.id)
  const name = cardText(drawn.id, i18n.language).name
  const small = width < 90
  return (
    <View
      style={{
        width,
        height,
        borderRadius: width * 0.08,
        backgroundColor: PARCHMENT,
        overflow: 'hidden',
        transform: drawn.reversed ? [{ rotate: '180deg' }] : undefined,
      }}
    >
      <Svg width={width} height={height} style={{ position: 'absolute' }}>
        <Rect
          x={width * 0.04}
          y={width * 0.04}
          width={width * 0.92}
          height={height - width * 0.08}
          rx={width * 0.06}
          stroke={GOLD}
          strokeWidth={Math.max(1.5, width * 0.018)}
          fill="none"
        />
        <Rect
          x={width * 0.08}
          y={width * 0.08}
          width={width * 0.84}
          height={height - width * 0.16}
          rx={width * 0.04}
          stroke={INK}
          strokeOpacity={0.35}
          strokeWidth={1}
          fill="none"
        />
      </Svg>
      <View
        className="flex-1 items-center justify-between"
        style={{ paddingVertical: width * 0.1 }}
      >
        <Text
          className="font-serif-bold"
          style={{
            color: INK,
            fontSize: small ? 10 : width * 0.11,
            lineHeight: small ? 13 : width * 0.15,
          }}
        >
          {cardNumeral(card) || ' '}
        </Text>
        <Picture drawn={drawn} size={width * 0.64} />
        {!small && (
          <Text
            numberOfLines={2}
            adjustsFontSizeToFit
            className="text-center font-serif-bold"
            style={{
              color: INK,
              fontSize: width * 0.105,
              lineHeight: width * 0.13,
              paddingHorizontal: width * 0.1,
            }}
          >
            {name}
          </Text>
        )}
      </View>
    </View>
  )
}

/** The back every card shares: wine velvet with a gold moon, star and lattice */
export function CardBack({ width }: { width: number }) {
  const height = width * CARD_RATIO
  const w = width
  const lattice = []
  const step = w / 5
  for (let i = -6; i < 12; i++) {
    lattice.push(
      <Line
        key={`a${i}`}
        x1={i * step}
        y1={0}
        x2={i * step + height}
        y2={height}
        stroke={GOLD}
        strokeOpacity={0.18}
        strokeWidth={1}
      />,
      <Line
        key={`b${i}`}
        x1={i * step}
        y1={height}
        x2={i * step + height}
        y2={0}
        stroke={GOLD}
        strokeOpacity={0.18}
        strokeWidth={1}
      />,
    )
  }
  const cx = w / 2
  const cy = height / 2
  const r = w * 0.2
  return (
    <View
      style={{ width, height, borderRadius: w * 0.08, overflow: 'hidden', backgroundColor: WINE }}
    >
      <Svg width={w} height={height}>
        {lattice}
        <Rect
          x={w * 0.05}
          y={w * 0.05}
          width={w * 0.9}
          height={height - w * 0.1}
          rx={w * 0.06}
          stroke={GOLD}
          strokeWidth={Math.max(1.5, w * 0.02)}
          fill="none"
        />
        <Circle cx={cx} cy={cy} r={r * 1.35} stroke={GOLD} strokeWidth={1.5} fill={WINE} />
        <Path
          d={`M${cx + r * 0.3} ${cy - r} A${r} ${r} 0 1 0 ${cx + r * 0.3} ${cy + r} A${r * 1.25} ${r * 1.25} 0 0 1 ${cx + r * 0.3} ${cy - r} Z`}
          fill={GOLD}
        />
        <Polygon
          points={Array.from({ length: 8 }, (_, i) => {
            const radius = i % 2 === 0 ? r * 0.45 : r * 0.16
            const a = ((-90 + i * 45) * Math.PI) / 180
            return `${cx + r * 0.55 + radius * Math.cos(a)},${cy - r * 0.2 + radius * Math.sin(a)}`
          }).join(' ')}
          fill={GOLD}
        />
      </Svg>
    </View>
  )
}

/**
 * A card that turns over in 3D: the back shows until `revealed`, then it spins to the
 * face. Tapping calls `onPress` (for example to reveal or open the meaning).
 */
export function FlipCard({
  drawn,
  width,
  revealed,
  onPress,
  accessibilityLabel,
}: {
  drawn: Drawn
  width: number
  revealed: boolean
  onPress?: () => void
  accessibilityLabel?: string
}) {
  const turn = useSharedValue(revealed ? 1 : 0)
  useEffect(() => {
    turn.value = withTiming(revealed ? 1 : 0, { duration: 650, easing: Easing.inOut(Easing.cubic) })
  }, [revealed, turn])

  const back = useAnimatedStyle(() => ({
    opacity: turn.value < 0.5 ? 1 : 0,
    transform: [
      { perspective: 900 },
      { rotateY: `${interpolate(turn.value, [0, 1], [0, 180])}deg` },
    ],
  }))
  const face = useAnimatedStyle(() => ({
    opacity: turn.value >= 0.5 ? 1 : 0,
    transform: [
      { perspective: 900 },
      { rotateY: `${interpolate(turn.value, [0, 1], [-180, 0])}deg` },
    ],
  }))
  const lift = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + Math.sin(turn.value * Math.PI) * 0.08 }],
  }))

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={!onPress}
      onPress={onPress}
    >
      <Animated.View style={[{ width, height: width * CARD_RATIO }, lift]}>
        <Animated.View style={[{ position: 'absolute' }, back]}>
          <CardBack width={width} />
        </Animated.View>
        <Animated.View style={[{ position: 'absolute' }, face]}>
          <CardFace drawn={drawn} width={width} />
        </Animated.View>
      </Animated.View>
    </Pressable>
  )
}
