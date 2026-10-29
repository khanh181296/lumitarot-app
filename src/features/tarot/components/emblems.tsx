import { Circle, Ellipse, G, Line, Path, Polygon, Rect } from 'react-native-svg'

import type { MajorId, Suit } from '../deck'

/** Card ink and foil, the same in light and dark mode: cards are physical objects */
export const INK = '#3A0D1E'
export const GOLD = '#C9A15A'
export const ROSE = '#B5475F'

const stroke = {
  stroke: INK,
  strokeWidth: 3,
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** A five-pointed star centred on (cx, cy) */
const starPoints = (cx: number, cy: number, r: number, inner = 0.42, points = 5, rotate = -90) =>
  Array.from({ length: points * 2 }, (_, i) => {
    const radius = i % 2 === 0 ? r : r * inner
    const angle = ((rotate + (i * 180) / points) * Math.PI) / 180
    return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`
  }).join(' ')

/**
 * One emblem per trump, drawn on a 100×100 grid: each picks the symbol the Rider–Waite–Smith
 * card is best known for, drawn from scratch.
 */
export function MajorEmblem({ id }: { id: MajorId }) {
  switch (id) {
    case 'fool':
      return (
        <G>
          <Circle cx={70} cy={26} r={12} fill={GOLD} />
          <Path d="M14 84 L46 84 L62 66" {...stroke} />
          <Path d="M36 44 L56 30" {...stroke} />
          <Circle cx={58} cy={28} r={6} {...stroke} />
          <Path d="M30 60 q8 -14 16 0 q-8 10 -16 0z" fill={ROSE} />
        </G>
      )
    case 'magician':
      return (
        <G>
          <Path
            d="M30 30 c-14 -14 -14 14 0 0 c14 -14 14 14 0 0"
            transform="translate(20 0)"
            {...stroke}
          />
          <Line x1={50} y1={46} x2={50} y2={86} {...stroke} />
          <Circle cx={50} cy={44} r={4} fill={GOLD} />
          <Path d="M24 86 h52" {...stroke} />
        </G>
      )
    case 'highPriestess':
      return (
        <G>
          <Rect x={18} y={20} width={12} height={66} fill={INK} />
          <Rect x={70} y={20} width={12} height={66} {...stroke} />
          <Path d="M58 34 a14 14 0 1 1 0 26 a10 10 0 1 0 0 -26z" fill={GOLD} />
        </G>
      )
    case 'empress':
      return (
        <G>
          <Circle cx={50} cy={38} r={16} {...stroke} />
          <Line x1={50} y1={54} x2={50} y2={84} {...stroke} />
          <Line x1={38} y1={70} x2={62} y2={70} {...stroke} />
          <Path
            d="M20 84 q6 -20 12 0 M68 84 q6 -20 12 0"
            stroke={GOLD}
            strokeWidth={4}
            fill="none"
          />
        </G>
      )
    case 'emperor':
      return (
        <G>
          <Rect x={26} y={44} width={48} height={42} rx={4} {...stroke} />
          <Path d="M34 44 c-14 -8 -8 -26 6 -20 M66 44 c14 -8 8 -26 -6 -20" {...stroke} />
          <Circle cx={50} cy={58} r={6} fill={GOLD} />
          <Line x1={50} y1={64} x2={50} y2={78} stroke={GOLD} strokeWidth={4} />
        </G>
      )
    case 'hierophant':
      return (
        <G>
          <Line x1={50} y1={14} x2={50} y2={88} {...stroke} />
          <Line x1={40} y1={26} x2={60} y2={26} {...stroke} />
          <Line x1={34} y1={38} x2={66} y2={38} {...stroke} />
          <Line x1={28} y1={50} x2={72} y2={50} {...stroke} />
          <Circle cx={50} cy={14} r={4} fill={GOLD} />
        </G>
      )
    case 'lovers':
      return (
        <G>
          <Circle cx={50} cy={22} r={10} fill={GOLD} />
          <Path
            d="M38 52 c-12 -14 -28 4 0 26 c28 -22 12 -40 0 -26z"
            fill={ROSE}
            transform="translate(-4 4)"
          />
          <Path
            d="M62 52 c-12 -14 -28 4 0 26 c28 -22 12 -40 0 -26z"
            {...stroke}
            transform="translate(4 4)"
          />
        </G>
      )
    case 'chariot':
      return (
        <G>
          <Rect x={22} y={30} width={56} height={34} rx={4} {...stroke} />
          <Polygon points={starPoints(36, 22, 5)} fill={GOLD} />
          <Polygon points={starPoints(50, 18, 6)} fill={GOLD} />
          <Polygon points={starPoints(64, 22, 5)} fill={GOLD} />
          <Circle cx={32} cy={78} r={10} {...stroke} />
          <Circle cx={68} cy={78} r={10} {...stroke} />
        </G>
      )
    case 'strength':
      return (
        <G>
          <Path
            d="M30 22 c-14 -14 -14 14 0 0 c14 -14 14 14 0 0"
            transform="translate(20 0)"
            stroke={GOLD}
            strokeWidth={3}
            fill="none"
          />
          <Circle cx={50} cy={62} r={20} {...stroke} />
          <Path
            d="M36 50 l-8 -8 M64 50 l8 -8 M30 62 h-8 M70 62 h8 M36 76 l-8 8 M64 76 l8 8"
            {...stroke}
          />
          <Circle cx={43} cy={58} r={2.5} fill={INK} />
          <Circle cx={57} cy={58} r={2.5} fill={INK} />
        </G>
      )
    case 'hermit':
      return (
        <G>
          <Path d="M40 30 h20 l6 12 v30 h-32 v-30z" {...stroke} />
          <Polygon points={starPoints(50, 56, 11, 0.4, 6)} fill={GOLD} />
          <Line x1={50} y1={14} x2={50} y2={30} {...stroke} />
          <Line x1={78} y1={20} x2={78} y2={88} {...stroke} />
        </G>
      )
    case 'wheel':
      return (
        <G>
          <Circle cx={50} cy={50} r={34} {...stroke} />
          <Circle cx={50} cy={50} r={20} stroke={GOLD} strokeWidth={3} fill="none" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4
            return (
              <Line
                key={i}
                x1={50 + 8 * Math.cos(a)}
                y1={50 + 8 * Math.sin(a)}
                x2={50 + 34 * Math.cos(a)}
                y2={50 + 34 * Math.sin(a)}
                {...stroke}
              />
            )
          })}
          <Circle cx={50} cy={50} r={6} fill={GOLD} />
        </G>
      )
    case 'justice':
      return (
        <G>
          <Line x1={50} y1={16} x2={50} y2={86} {...stroke} />
          <Line x1={20} y1={30} x2={80} y2={30} {...stroke} />
          <Path d="M20 30 l-10 24 h20z M80 30 l-10 24 h20z" {...stroke} />
          <Path d="M10 54 a10 6 0 0 0 20 0 M70 54 a10 6 0 0 0 20 0" fill={GOLD} />
          <Path d="M36 86 h28" {...stroke} />
        </G>
      )
    case 'hangedMan':
      return (
        <G>
          <Path d="M22 18 h56 M50 18 v18" {...stroke} />
          <Polygon points="50,36 34,64 66,64" stroke={INK} strokeWidth={3} fill="none" />
          <Circle cx={50} cy={74} r={10} fill={GOLD} />
        </G>
      )
    case 'death':
      return (
        <G>
          <Rect x={18} y={40} width={12} height={44} {...stroke} />
          <Rect x={70} y={40} width={12} height={44} {...stroke} />
          <Path d="M34 84 a16 16 0 0 1 32 0z" fill={GOLD} />
          <Circle cx={50} cy={34} r={10} {...stroke} />
          <Path d="M44 32 q6 -8 12 0 q-6 6 -12 0z M50 44 v14" {...stroke} />
        </G>
      )
    case 'temperance':
      return (
        <G>
          <Path d="M20 30 h20 l-4 22 h-12z" {...stroke} />
          <Path d="M60 50 h20 l-4 22 h-12z" {...stroke} />
          <Path d="M36 40 C 56 34 52 58 66 56" stroke={GOLD} strokeWidth={4} fill="none" />
          <Polygon points="50,14 46,22 54,22" fill={GOLD} />
          <Path d="M18 86 h64" {...stroke} />
        </G>
      )
    case 'devil':
      return (
        <G>
          <Polygon
            points={starPoints(50, 40, 22, 0.42, 5, 90)}
            stroke={INK}
            strokeWidth={3}
            fill="none"
          />
          <Path d="M30 70 q-4 10 4 14 q8 4 8 -6 M70 70 q4 10 -4 14 q-8 4 -8 -6" {...stroke} />
          <Line
            x1={42}
            y1={64}
            x2={42}
            y2={84}
            stroke={GOLD}
            strokeWidth={3}
            strokeDasharray="4 3"
          />
          <Line
            x1={58}
            y1={64}
            x2={58}
            y2={84}
            stroke={GOLD}
            strokeWidth={3}
            strokeDasharray="4 3"
          />
        </G>
      )
    case 'tower':
      return (
        <G>
          <Path d="M36 88 v-52 h28 v52" {...stroke} />
          <Path d="M32 36 l6 -10 h24 l6 10" {...stroke} />
          <Path
            d="M72 8 l-14 22 h10 l-12 22"
            stroke={GOLD}
            strokeWidth={4}
            fill="none"
            strokeLinejoin="round"
          />
          <Rect x={46} y={50} width={8} height={12} {...stroke} />
        </G>
      )
    case 'star':
      return (
        <G>
          <Polygon points={starPoints(50, 40, 24, 0.38, 8)} fill={GOLD} />
          {[
            [20, 22],
            [80, 22],
            [16, 54],
            [84, 54],
            [30, 78],
            [70, 78],
            [50, 86],
          ].map(([x, y], i) => (
            <Polygon key={i} points={starPoints(x!, y!, 5, 0.4, 8)} fill={INK} />
          ))}
        </G>
      )
    case 'moon':
      return (
        <G>
          <Path d="M62 18 a30 30 0 1 0 0 56 a24 24 0 1 1 0 -56z" fill={GOLD} />
          {[28, 40, 52, 64, 76].map((x, i) => (
            <Path key={i} d={`M${x} ${80 + (i % 2) * 6} q3 6 0 8 q-3 -2 0 -8z`} fill={INK} />
          ))}
        </G>
      )
    case 'sun':
      return (
        <G>
          <Circle cx={50} cy={50} r={20} fill={GOLD} />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i * Math.PI) / 8
            const long = i % 2 === 0
            return (
              <Line
                key={i}
                x1={50 + 26 * Math.cos(a)}
                y1={50 + 26 * Math.sin(a)}
                x2={50 + (long ? 40 : 34) * Math.cos(a)}
                y2={50 + (long ? 40 : 34) * Math.sin(a)}
                {...stroke}
              />
            )
          })}
        </G>
      )
    case 'judgement':
      return (
        <G>
          <Path d="M24 64 l40 -30 l6 8 l-40 30z" {...stroke} />
          <Path d="M64 34 l14 -14 l6 6 l-14 14" fill={GOLD} />
          {[0, 1, 2].map((i) => (
            <Path
              key={i}
              d={`M${70 + i * 6} ${46 + i * 8} q8 4 12 12`}
              stroke={GOLD}
              strokeWidth={3}
              fill="none"
            />
          ))}
          <Path d="M18 88 q32 -18 64 0" {...stroke} />
        </G>
      )
    case 'world':
      return (
        <G>
          <Ellipse cx={50} cy={50} rx={26} ry={36} stroke={GOLD} strokeWidth={6} fill="none" />
          <Ellipse
            cx={50}
            cy={50}
            rx={26}
            ry={36}
            stroke={INK}
            strokeWidth={2}
            strokeDasharray="3 5"
            fill="none"
          />
          {[
            [14, 14],
            [86, 14],
            [14, 86],
            [86, 86],
          ].map(([x, y], i) => (
            <Circle key={i} cx={x} cy={y} r={5} fill={INK} />
          ))}
        </G>
      )
  }
}

/** A suit symbol on a 24×24 grid, centred on (0, 0) once translated */
export function SuitSymbol({ suit, color = INK }: { suit: Suit; color?: string }) {
  const s = {
    stroke: color,
    strokeWidth: 2,
    fill: 'none',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const
  switch (suit) {
    case 'wands':
      return (
        <G>
          <Line x1={-6} y1={10} x2={6} y2={-10} {...s} />
          <Path d="M2 -4 q5 -1 6 -5 M-1 1 q-5 0 -7 -3" {...s} />
        </G>
      )
    case 'cups':
      return (
        <G>
          <Path d="M-8 -9 h16 q0 10 -8 12 q-8 -2 -8 -12z" {...s} />
          <Path d="M0 3 v5 M-5 9 h10" {...s} />
        </G>
      )
    case 'swords':
      return (
        <G>
          <Path d="M0 -11 l2.5 4 v12 h-5 v-12z" {...s} />
          <Path d="M-6 5 h12 M0 5 v6" {...s} />
        </G>
      )
    case 'pentacles':
      return (
        <G>
          <Circle r={10} {...s} />
          <Polygon points={starPoints(0, 0, 8, 0.4)} {...s} />
        </G>
      )
  }
}

/** Pip positions (on a 100×100 grid) for two to ten suit symbols, laid out like a printed deck */
export const PIPS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [
    [50, 22],
    [50, 78],
  ],
  3: [
    [50, 18],
    [50, 50],
    [50, 82],
  ],
  4: [
    [30, 26],
    [70, 26],
    [30, 74],
    [70, 74],
  ],
  5: [
    [30, 24],
    [70, 24],
    [50, 50],
    [30, 76],
    [70, 76],
  ],
  6: [
    [30, 20],
    [70, 20],
    [30, 50],
    [70, 50],
    [30, 80],
    [70, 80],
  ],
  7: [
    [30, 18],
    [70, 18],
    [50, 34],
    [30, 50],
    [70, 50],
    [30, 82],
    [70, 82],
  ],
  8: [
    [30, 16],
    [70, 16],
    [50, 32],
    [30, 50],
    [70, 50],
    [50, 68],
    [30, 84],
    [70, 84],
  ],
  9: [
    [30, 14],
    [70, 14],
    [30, 38],
    [70, 38],
    [50, 50],
    [30, 62],
    [70, 62],
    [30, 86],
    [70, 86],
  ],
  10: [
    [30, 12],
    [70, 12],
    [50, 26],
    [30, 40],
    [70, 40],
    [30, 60],
    [70, 60],
    [50, 74],
    [30, 88],
    [70, 88],
  ],
}

/** Court cards: a mark on top of the suit symbol (page = small star, knight = helm, queen = tiara, king = crown) */
export function CourtMark({ rank }: { rank: 'page' | 'knight' | 'queen' | 'king' }) {
  switch (rank) {
    case 'page':
      return <Polygon points={starPoints(50, 22, 8)} fill={GOLD} />
    case 'knight':
      return (
        <Path
          d="M36 30 q14 -22 28 0 v6 h-28z M44 30 h12"
          stroke={INK}
          strokeWidth={3}
          fill={GOLD}
        />
      )
    case 'queen':
      return (
        <Path
          d="M34 32 q16 -18 32 0 M42 24 l8 -10 l8 10"
          stroke={INK}
          strokeWidth={3}
          fill="none"
        />
      )
    case 'king':
      return (
        <Path
          d="M32 34 l4 -18 l8 10 l6 -14 l6 14 l8 -10 l4 18z"
          stroke={INK}
          strokeWidth={2.5}
          fill={GOLD}
        />
      )
  }
}
