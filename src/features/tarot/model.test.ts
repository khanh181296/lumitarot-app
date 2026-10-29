import { DECK } from './deck'
import {
  dailyCard,
  dailyStreak,
  draw,
  elementBalance,
  hash,
  seededRandom,
  SPREADS,
  yesNoAnswer,
} from './model'

describe('tarot model', () => {
  it('draws different cards and can turn off reversals', () => {
    const cards = draw(78, seededRandom(7))
    expect(new Set(cards.map((card) => card.id)).size).toBe(78)
    expect(draw(10, seededRandom(1), false).every((card) => !card.reversed)).toBe(true)
  })

  it('reverses roughly a third of cards over many draws', () => {
    const random = seededRandom(42)
    let reversed = 0
    for (let i = 0; i < 2000; i++) if (draw(1, random)[0]!.reversed) reversed++
    expect(reversed / 2000).toBeGreaterThan(0.25)
    expect(reversed / 2000).toBeLessThan(0.35)
  })

  it('keeps the card of the day for the whole day', () => {
    expect(dailyCard('2026-10-29', 5)).toEqual(dailyCard('2026-10-29', 5))
    const week = ['01', '02', '03', '04', '05', '06', '07'].map(
      (d) => dailyCard(`2026-11-${d}`, 5).id,
    )
    expect(new Set(week).size).toBeGreaterThan(3)
  })

  it('softens yes/no answers when reversed', () => {
    expect(yesNoAnswer({ id: 'sun', reversed: false })).toBe('yes')
    expect(yesNoAnswer({ id: 'sun', reversed: true })).toBe('maybe')
    expect(yesNoAnswer({ id: 'tower', reversed: true })).toBe('no')
  })

  it('counts elements and major cards', () => {
    const balance = elementBalance([
      { id: 'sun', reversed: false },
      { id: 'wands-ace', reversed: false },
      { id: 'cups-2', reversed: true },
    ])
    expect(balance).toMatchObject({ majors: 1, dominant: 'fire' })
  })

  it('has a full Celtic Cross and a deck of 78', () => {
    expect(SPREADS.celtic).toHaveLength(10)
    expect(DECK).toHaveLength(78)
    expect(hash('a')).not.toBe(hash('b'))
  })
})

describe('daily streak', () => {
  const now = new Date(2026, 9, 29, 9)
  it('counts days in a row, even before today’s card is turned', () => {
    const daily = { '2026-10-27': { revealed: true }, '2026-10-28': { revealed: true } }
    expect(dailyStreak(daily, now)).toBe(2)
    expect(dailyStreak({ ...daily, '2026-10-29': { revealed: true } }, now)).toBe(3)
    expect(dailyStreak({ '2026-10-26': { revealed: true } }, now)).toBe(0)
  })
})
