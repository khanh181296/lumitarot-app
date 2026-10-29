import { useTarotStore } from './store'

const store = () => useTarotStore.getState()

describe('tarot store', () => {
  beforeEach(() => useTarotStore.setState({ readings: [], daily: {}, reversals: true }))

  it('remembers the card of the day and its note', () => {
    store().revealDaily('2026-10-29')
    expect(store().daily['2026-10-29']).toEqual({ revealed: true, note: '' })
    store().setDailyNote('2026-10-29', 'Patience today')
    store().revealDaily('2026-10-29')
    expect(store().daily['2026-10-29']!.note).toBe('Patience today')
  })

  it('saves, stars, notes and deletes readings', () => {
    const id = store().saveReading({
      spread: 'threeTime',
      question: 'Work?',
      cards: [
        { id: 'sun', reversed: false },
        { id: 'moon', reversed: true },
        { id: 'star', reversed: false },
      ],
    })
    store().updateReading(id, { favorite: true, note: 'Felt right' })
    expect(store().readings[0]).toMatchObject({
      favorite: true,
      note: 'Felt right',
      spread: 'threeTime',
    })
    store().deleteReading(id)
    expect(store().readings).toEqual([])
  })

  it('can turn reversals off', () => {
    store().setReversals(false)
    expect(store().reversals).toBe(false)
  })
})
