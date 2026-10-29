import type { CardId } from '../deck'

/** Everything a reading shows about one card, in one language */
export type CardText = {
  name: string
  /** Keywords, upright */
  up: string[]
  /** Keywords, reversed */
  rev: string[]
  upright: string
  reversed: string
  love: string
  work: string
  advice: string
}

export type DeckText = Record<CardId, CardText>
