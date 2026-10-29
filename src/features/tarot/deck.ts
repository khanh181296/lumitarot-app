/**
 * The 78-card Rider–Waite–Smith deck: 22 Major Arcana and 56 Minor Arcana in four suits.
 * Correspondences follow the Golden Dawn tradition the deck was designed from.
 */

export const MAJOR_IDS = [
  'fool',
  'magician',
  'highPriestess',
  'empress',
  'emperor',
  'hierophant',
  'lovers',
  'chariot',
  'strength',
  'hermit',
  'wheel',
  'justice',
  'hangedMan',
  'death',
  'temperance',
  'devil',
  'tower',
  'star',
  'moon',
  'sun',
  'judgement',
  'world',
] as const

export const SUITS = ['wands', 'cups', 'swords', 'pentacles'] as const
export const RANKS = [
  'ace',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'page',
  'knight',
  'queen',
  'king',
] as const

export type MajorId = (typeof MAJOR_IDS)[number]
export type Suit = (typeof SUITS)[number]
export type Rank = (typeof RANKS)[number]
export type MinorId = `${Suit}-${Rank}`
export type CardId = MajorId | MinorId

export type Element = 'fire' | 'water' | 'air' | 'earth'

/** Planets, signs and (for aces and pages) the suit's own element */
export type Astro =
  | 'sun'
  | 'moon'
  | 'mercury'
  | 'venus'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'
  | 'pluto'
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces'
  | Element
export type YesNo = 'yes' | 'no' | 'maybe'

export type Card = {
  id: CardId
  arcana: 'major' | 'minor'
  /** 0–21 for the Major Arcana */
  number?: number
  suit?: Suit
  rank?: Rank
  element: Element
  /** Planet or zodiac sign (Major Arcana) or the decan's ruler (Minor), as a symbol key */
  astrology: Astro
  /** The card's usual answer in a yes/no reading, upright */
  yesNo: YesNo
}

export const SUIT_ELEMENT: Record<Suit, Element> = {
  wands: 'fire',
  cups: 'water',
  swords: 'air',
  pentacles: 'earth',
}

/** Golden Dawn attributions for the trumps */
const MAJOR_META: Record<MajorId, { element: Element; astrology: Astro; yesNo: YesNo }> = {
  fool: { element: 'air', astrology: 'uranus', yesNo: 'yes' },
  magician: { element: 'air', astrology: 'mercury', yesNo: 'yes' },
  highPriestess: { element: 'water', astrology: 'moon', yesNo: 'maybe' },
  empress: { element: 'earth', astrology: 'venus', yesNo: 'yes' },
  emperor: { element: 'fire', astrology: 'aries', yesNo: 'yes' },
  hierophant: { element: 'earth', astrology: 'taurus', yesNo: 'yes' },
  lovers: { element: 'air', astrology: 'gemini', yesNo: 'yes' },
  chariot: { element: 'water', astrology: 'cancer', yesNo: 'yes' },
  strength: { element: 'fire', astrology: 'leo', yesNo: 'yes' },
  hermit: { element: 'earth', astrology: 'virgo', yesNo: 'maybe' },
  wheel: { element: 'fire', astrology: 'jupiter', yesNo: 'yes' },
  justice: { element: 'air', astrology: 'libra', yesNo: 'maybe' },
  hangedMan: { element: 'water', astrology: 'neptune', yesNo: 'maybe' },
  death: { element: 'water', astrology: 'scorpio', yesNo: 'no' },
  temperance: { element: 'fire', astrology: 'sagittarius', yesNo: 'yes' },
  devil: { element: 'earth', astrology: 'capricorn', yesNo: 'no' },
  tower: { element: 'fire', astrology: 'mars', yesNo: 'no' },
  star: { element: 'air', astrology: 'aquarius', yesNo: 'yes' },
  moon: { element: 'water', astrology: 'pisces', yesNo: 'maybe' },
  sun: { element: 'fire', astrology: 'sun', yesNo: 'yes' },
  judgement: { element: 'fire', astrology: 'pluto', yesNo: 'yes' },
  world: { element: 'earth', astrology: 'saturn', yesNo: 'yes' },
}

/**
 * The usual yes/no reading of each Minor card, by suit and rank. Hard cards (the threes,
 * fives, sevens and tens of Swords and similar) lean no; most others lean yes.
 */
const MINOR_YES_NO: Record<Suit, Record<Rank, YesNo>> = {
  wands: {
    ace: 'yes',
    '2': 'maybe',
    '3': 'yes',
    '4': 'yes',
    '5': 'no',
    '6': 'yes',
    '7': 'maybe',
    '8': 'yes',
    '9': 'maybe',
    '10': 'no',
    page: 'yes',
    knight: 'yes',
    queen: 'yes',
    king: 'yes',
  },
  cups: {
    ace: 'yes',
    '2': 'yes',
    '3': 'yes',
    '4': 'no',
    '5': 'no',
    '6': 'yes',
    '7': 'maybe',
    '8': 'no',
    '9': 'yes',
    '10': 'yes',
    page: 'yes',
    knight: 'yes',
    queen: 'yes',
    king: 'yes',
  },
  swords: {
    ace: 'yes',
    '2': 'maybe',
    '3': 'no',
    '4': 'maybe',
    '5': 'no',
    '6': 'maybe',
    '7': 'no',
    '8': 'no',
    '9': 'no',
    '10': 'no',
    page: 'maybe',
    knight: 'yes',
    queen: 'maybe',
    king: 'yes',
  },
  pentacles: {
    ace: 'yes',
    '2': 'maybe',
    '3': 'yes',
    '4': 'maybe',
    '5': 'no',
    '6': 'yes',
    '7': 'maybe',
    '8': 'yes',
    '9': 'yes',
    '10': 'yes',
    page: 'yes',
    knight: 'yes',
    queen: 'yes',
    king: 'yes',
  },
}

/** Planet ruling each suit's cards in the Golden Dawn decan scheme, ace and courts by element */
const MINOR_ASTROLOGY: Record<Suit, Record<Rank, Astro>> = {
  wands: {
    ace: 'fire',
    '2': 'mars',
    '3': 'sun',
    '4': 'venus',
    '5': 'saturn',
    '6': 'jupiter',
    '7': 'mars',
    '8': 'mercury',
    '9': 'moon',
    '10': 'saturn',
    page: 'fire',
    knight: 'sagittarius',
    queen: 'aries',
    king: 'leo',
  },
  cups: {
    ace: 'water',
    '2': 'venus',
    '3': 'mercury',
    '4': 'moon',
    '5': 'mars',
    '6': 'sun',
    '7': 'venus',
    '8': 'saturn',
    '9': 'jupiter',
    '10': 'mars',
    page: 'water',
    knight: 'pisces',
    queen: 'cancer',
    king: 'scorpio',
  },
  swords: {
    ace: 'air',
    '2': 'moon',
    '3': 'saturn',
    '4': 'jupiter',
    '5': 'venus',
    '6': 'mercury',
    '7': 'moon',
    '8': 'jupiter',
    '9': 'mars',
    '10': 'sun',
    page: 'air',
    knight: 'gemini',
    queen: 'libra',
    king: 'aquarius',
  },
  pentacles: {
    ace: 'earth',
    '2': 'jupiter',
    '3': 'mars',
    '4': 'sun',
    '5': 'mercury',
    '6': 'moon',
    '7': 'saturn',
    '8': 'sun',
    '9': 'venus',
    '10': 'mercury',
    page: 'earth',
    knight: 'virgo',
    queen: 'capricorn',
    king: 'taurus',
  },
}

export const DECK: readonly Card[] = [
  ...MAJOR_IDS.map((id, number): Card => ({ id, arcana: 'major', number, ...MAJOR_META[id] })),
  ...SUITS.flatMap((suit) =>
    RANKS.map((rank): Card => ({
      id: `${suit}-${rank}`,
      arcana: 'minor',
      suit,
      rank,
      element: SUIT_ELEMENT[suit],
      astrology: MINOR_ASTROLOGY[suit][rank],
      yesNo: MINOR_YES_NO[suit][rank],
    })),
  ),
]

export const cardById = (id: CardId) => DECK.find((card) => card.id === id)!

const ROMAN = [
  '0',
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
  'XIII',
  'XIV',
  'XV',
  'XVI',
  'XVII',
  'XVIII',
  'XIX',
  'XX',
  'XXI',
]

/** The number printed on top of the card: Roman for trumps, 1–10 or blank for courts */
export function cardNumeral(card: Card) {
  if (card.arcana === 'major') return ROMAN[card.number!]!
  if (card.rank === 'ace') return 'I'
  if (/^\d+$/.test(card.rank!)) return ROMAN[Number(card.rank)]!
  return ''
}
