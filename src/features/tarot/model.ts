import { cardById, type CardId, DECK, type YesNo } from './deck'

export type Drawn = { id: CardId; reversed: boolean }

export const SPREADS = {
  single: ['card'],
  threeTime: ['past', 'present', 'future'],
  love: ['you', 'them', 'connection'],
  career: ['situation', 'challenge', 'outcome'],
  mindBodySpirit: ['mind', 'body', 'spirit'],
  yesNo: ['answer'],
  celtic: [
    'present',
    'challenge',
    'foundation',
    'past',
    'goal',
    'nearFuture',
    'self',
    'surroundings',
    'hopesFears',
    'outcome',
  ],
} as const

export type SpreadId = keyof typeof SPREADS
export type Position = (typeof SPREADS)[SpreadId][number]
export const SPREAD_IDS = Object.keys(SPREADS) as SpreadId[]

export type Reading = {
  id: string
  spread: SpreadId
  question: string
  cards: Drawn[]
  createdAt: number
  note: string
  favorite: boolean
}

/** Small, fast, seedable random numbers (mulberry32) */
export function seededRandom(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A string to a 32-bit number, for seeding */
export function hash(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** About a third of cards land reversed, as in a well-shuffled physical deck */
export const REVERSED_CHANCE = 0.3

/** A shuffled draw of `count` different cards */
export function draw(count: number, random = Math.random, reversals = true): Drawn[] {
  const ids = DECK.map((card) => card.id)
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j]!, ids[i]!]
  }
  return ids
    .slice(0, count)
    .map((id) => ({ id, reversed: reversals && random() < REVERSED_CHANCE }))
}

/** The card of the day: the same for the whole day on this device, new tomorrow */
export const dailyCard = (day: string, deviceSeed: number, reversals = true) =>
  draw(1, seededRandom(hash(`${day}:${deviceSeed}`)), reversals)[0]!

/** A yes/no reading: reversed cards soften a yes to maybe and a maybe to no */
export function yesNoAnswer(drawn: Drawn): YesNo {
  const base = cardById(drawn.id).yesNo
  if (!drawn.reversed) return base
  return base === 'yes' ? 'maybe' : 'no'
}

/** How the four elements balance in a reading; the dominant one colours the summary */
export function elementBalance(cards: Drawn[]) {
  const counts = { fire: 0, water: 0, air: 0, earth: 0 }
  for (const drawn of cards) counts[cardById(drawn.id).element] += 1
  const majors = cards.filter((drawn) => cardById(drawn.id).arcana === 'major').length
  const dominant = (Object.entries(counts) as [keyof typeof counts, number][]).sort(
    (a, b) => b[1] - a[1],
  )[0]!
  return { counts, majors, dominant: dominant[1] > 0 ? dominant[0] : null }
}

/** Days in a row the card of the day was turned, counting back from today (or yesterday) */
export function dailyStreak(daily: Record<string, { revealed: boolean }>, now = new Date()) {
  const key = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (!daily[key(cursor)]?.revealed) cursor.setDate(cursor.getDate() - 1)
  let count = 0
  while (daily[key(cursor)]?.revealed) {
    count++
    cursor.setDate(cursor.getDate() - 1)
  }
  return count
}
