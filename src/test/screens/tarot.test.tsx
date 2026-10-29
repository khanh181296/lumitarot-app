import { screen } from '@testing-library/react-native'

import { CardBack, CardFace, CardMeaning, DECK, SpreadsPage } from '@/features/tarot'

import { renderScreen } from '../render'

describe('tarot cards', () => {
  it('draws every face in the deck, upright and reversed', async () => {
    await renderScreen(
      <>
        {DECK.map((card, index) => (
          <CardFace
            key={card.id}
            drawn={{ id: card.id, reversed: index % 2 === 1 }}
            width={index % 3 === 0 ? 60 : 120}
          />
        ))}
        <CardBack width={100} />
      </>,
    )
    expect(screen.getByText('The Magician')).toBeTruthy()
    expect(screen.getByText('King of Pentacles')).toBeTruthy()
  })

  it('shows the meaning that matches the orientation', async () => {
    await renderScreen(<CardMeaning drawn={{ id: 'tower', reversed: true }} position="Present" />)
    expect(screen.getByText('Reversed')).toBeTruthy()
    expect(screen.getByText(/resisting it only delays the fall/)).toBeTruthy()
    expect(screen.getByText('Advice')).toBeTruthy()
  })

  it('lists every spread', async () => {
    await renderScreen(<SpreadsPage />)
    expect(screen.getByText('Celtic Cross')).toBeTruthy()
    expect(screen.getByText('10 cards')).toBeTruthy()
  })
})
