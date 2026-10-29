import { DECK } from '../deck'
import { DECK_TEXT } from '.'

describe('deck text', () => {
  it.each(Object.keys(DECK_TEXT))('has every field for all 78 cards in %s', (language) => {
    const text = DECK_TEXT[language as keyof typeof DECK_TEXT]
    expect(DECK).toHaveLength(78)
    for (const card of DECK) {
      const entry = text[card.id]
      expect(entry).toBeDefined()
      for (const field of ['name', 'upright', 'reversed', 'love', 'work', 'advice'] as const) {
        expect(entry[field].trim().length).toBeGreaterThan(2)
      }
      expect(entry.up.length).toBeGreaterThanOrEqual(3)
      expect(entry.rev.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('gives every card a different name', () => {
    for (const text of Object.values(DECK_TEXT)) {
      expect(new Set(DECK.map((card) => text[card.id].name)).size).toBe(78)
    }
  })
})
