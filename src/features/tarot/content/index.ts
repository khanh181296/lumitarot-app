import type { Language } from '@/lib/i18n'

import { type CardId, type Rank, RANKS, type Suit, SUITS } from '../deck'
import { EN_CUPS } from './en-cups'
import { EN_MAJOR } from './en-major'
import { EN_PENTACLES } from './en-pentacles'
import { EN_SWORDS } from './en-swords'
import { EN_WANDS } from './en-wands'
import { ES_CUPS } from './es-cups'
import { ES_MAJOR } from './es-major'
import { ES_PENTACLES } from './es-pentacles'
import { ES_SWORDS } from './es-swords'
import { ES_WANDS } from './es-wands'
import { FR_MAJOR } from './fr-major'
import { FR_MINOR } from './fr-minor'
import { PT_MAJOR } from './pt-major'
import { PT_MINOR } from './pt-minor'
import type { CardText, DeckText } from './types'
import { VI_CUPS } from './vi-cups'
import { VI_MAJOR } from './vi-major'
import { VI_PENTACLES } from './vi-pentacles'
import { VI_SWORDS } from './vi-swords'
import { VI_WANDS } from './vi-wands'

export type { CardText, DeckText } from './types'

const build = (major: object, suits: Record<Suit, Record<Rank, CardText>>): DeckText => {
  const deck = { ...major } as DeckText
  for (const suit of SUITS) for (const rank of RANKS) deck[`${suit}-${rank}`] = suits[suit][rank]
  return deck
}

export const DECK_TEXT: Record<Language, DeckText> = {
  en: build(EN_MAJOR, {
    wands: EN_WANDS,
    cups: EN_CUPS,
    swords: EN_SWORDS,
    pentacles: EN_PENTACLES,
  }),
  vi: build(VI_MAJOR, {
    wands: VI_WANDS,
    cups: VI_CUPS,
    swords: VI_SWORDS,
    pentacles: VI_PENTACLES,
  }),
  es: build(ES_MAJOR, {
    wands: ES_WANDS,
    cups: ES_CUPS,
    swords: ES_SWORDS,
    pentacles: ES_PENTACLES,
  }),
  pt: build(PT_MAJOR, PT_MINOR),
  fr: build(FR_MAJOR, FR_MINOR),
}

/** A card's words in the given language, falling back to English */
export const cardText = (id: CardId, language: string): CardText =>
  (DECK_TEXT[language as Language] ?? DECK_TEXT.en)[id] ?? DECK_TEXT.en[id]
