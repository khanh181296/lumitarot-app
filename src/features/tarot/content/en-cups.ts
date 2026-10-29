import type { Rank } from '../deck'
import type { CardText } from './types'

export const EN_CUPS: Record<Rank, CardText> = {
  ace: {
    name: 'Ace of Cups',
    up: ['new love', 'compassion', 'emotional renewal', 'intuition'],
    rev: ['blocked emotions', 'emptiness', 'self-love needed', 'repressed feelings'],
    upright:
      'The cup overflows. A new feeling, a new love or a deep sense of peace pours into your life.',
    reversed: 'Your heart feels closed or empty. Start by filling your own cup.',
    love: 'New love or a fresh, open-hearted start.',
    work: 'Work that feels meaningful; kindness at work.',
    advice: 'Open your heart and let it flow.',
  },
  '2': {
    name: 'Two of Cups',
    up: ['partnership', 'mutual attraction', 'connection', 'harmony'],
    rev: ['imbalance', 'broken communication', 'tension', 'separation'],
    upright: 'Two hearts meet as equals. A deep connection, a promise, a bond that goes both ways.',
    reversed: 'Something is out of balance between you. Talk honestly to restore the connection.',
    love: 'Soulmate energy, a meaningful match, reconciliation.',
    work: 'A good partnership or a trusted collaborator.',
    advice: 'Meet them halfway.',
  },
  '3': {
    name: 'Three of Cups',
    up: ['friendship', 'celebration', 'community', 'joy'],
    rev: ['gossip', 'isolation', 'overindulgence', 'third party'],
    upright:
      'Raise a glass with friends. The Three of Cups celebrates community, reunions and shared happiness.',
    reversed:
      'Too much partying or a friendship gone sour. Watch for gossip or someone coming between you.',
    love: 'Celebrating love with friends; a happy social time.',
    work: 'Team success and good company at work.',
    advice: 'Share the good moments with people you love.',
  },
  '4': {
    name: 'Four of Cups',
    up: ['apathy', 'contemplation', 'missed chances', 'discontent'],
    rev: ['renewed interest', 'acceptance', 'new awareness', 'moving on'],
    upright:
      'An offer floats beside you, but you are looking the other way. Boredom may be hiding a chance.',
    reversed: 'You are waking up from a slump and ready to say yes again.',
    love: 'Feeling bored or unsure; notice what is offered.',
    work: 'Unmotivated; look again at the opportunities you are ignoring.',
    advice: 'Look up from your thoughts.',
  },
  '5': {
    name: 'Five of Cups',
    up: ['loss', 'grief', 'regret', 'disappointment'],
    rev: ['acceptance', 'moving on', 'forgiveness', 'finding peace'],
    upright:
      'Three cups have spilled, but two still stand behind you. Grieve the loss, then turn around.',
    reversed: 'You are starting to heal and see what remains. Forgiveness opens the way forward.',
    love: 'Heartbreak or regret; healing is possible.',
    work: 'A setback that teaches; do not give up on everything.',
    advice: 'Mourn, then notice what is still here.',
  },
  '6': {
    name: 'Six of Cups',
    up: ['nostalgia', 'childhood', 'innocence', 'kindness'],
    rev: ['living in the past', 'moving forward', 'unrealistic memories', 'independence'],
    upright:
      'A sweet memory or someone from the past returns. Simple joys and kindness warm the heart.',
    reversed: 'The past is pulling too hard. Honour it, then live in today.',
    love: 'An old flame, or innocent, tender affection.',
    work: 'Returning to a past project or a familiar place.',
    advice: 'Remember with gratitude, then move forward.',
  },
  '7': {
    name: 'Seven of Cups',
    up: ['choices', 'fantasy', 'illusion', 'wishful thinking'],
    rev: ['clarity', 'decisiveness', 'reality check', 'focus'],
    upright: 'So many cups, so many dreams. Not every option is real; choose carefully.',
    reversed: 'The fog clears and one path stands out. Time to commit.',
    love: 'Daydreaming about someone; see them as they are.',
    work: 'Many options; pick the realistic one.',
    advice: 'Separate dreams from plans.',
  },
  '8': {
    name: 'Eight of Cups',
    up: ['walking away', 'seeking more', 'disillusion', 'letting go'],
    rev: ['fear of leaving', 'aimless drifting', 'staying too long', 'trying again'],
    upright: 'Something no longer fills you, so you walk away to find what will. Leaving is brave.',
    reversed:
      'You know it is time to go but cannot leave yet, or you are leaving too fast. Be honest about why.',
    love: 'Walking away from what does not fulfil you.',
    work: 'Leaving a job that has lost its meaning.',
    advice: 'Go where your heart is fed.',
  },
  '9': {
    name: 'Nine of Cups',
    up: ['contentment', 'wishes granted', 'satisfaction', 'gratitude'],
    rev: ['inner happiness', 'materialism', 'dissatisfaction', 'smugness'],
    upright: 'The wish card. What you hoped for is coming, and you can enjoy it fully.',
    reversed:
      'Getting what you wanted does not feel as good as expected. Look inward for lasting joy.',
    love: 'A happy, satisfying relationship; a wish come true.',
    work: 'Goals reached and a sense of pride.',
    advice: 'Make your wish and be grateful.',
  },
  '10': {
    name: 'Ten of Cups',
    up: ['happy family', 'harmony', 'fulfilment', 'lasting joy'],
    rev: ['family conflict', 'broken home', 'misaligned values', 'disconnection'],
    upright:
      'A rainbow over a happy home. Emotional fulfilment, family harmony and love that lasts.',
    reversed: 'Home or family feels off balance. Reconnect with what you share.',
    love: 'Long-term happiness, commitment, building a family.',
    work: 'Work-life balance and a team that feels like family.',
    advice: 'Cherish the people who feel like home.',
  },
  page: {
    name: 'Page of Cups',
    up: ['creative ideas', 'sensitivity', 'curiosity', 'a sweet message'],
    rev: ['emotional immaturity', 'creative block', 'insecurity', 'escapism'],
    upright: 'A fish pops out of the cup: a happy surprise, a creative idea or a sweet message.',
    reversed: 'Feelings are hurt easily or creativity is stuck. Be gentle with your inner child.',
    love: 'A sweet confession or new romantic interest.',
    work: 'A creative idea or an artistic opportunity.',
    advice: 'Stay open to surprises.',
  },
  knight: {
    name: 'Knight of Cups',
    up: ['romance', 'charm', 'following the heart', 'an offer'],
    rev: ['moodiness', 'unrealistic', 'jealousy', 'disappointment'],
    upright:
      'The romantic on a white horse. An invitation, a proposal or an idealistic offer arrives.',
    reversed:
      'Charm without substance, or feelings that change with the weather. Look past the words.',
    love: 'Romantic gestures, proposals, being swept off your feet.',
    work: 'An offer that appeals to your heart; check the details.',
    advice: 'Follow your heart, keep your feet on the ground.',
  },
  queen: {
    name: 'Queen of Cups',
    up: ['compassion', 'intuition', 'emotional security', 'care'],
    rev: ['codependency', 'emotional overwhelm', 'insecurity', 'neglecting self'],
    upright:
      'Deeply caring and intuitive. The Queen of Cups listens, understands and holds space for others.',
    reversed: 'You are absorbing everyone else’s feelings. Care for your own heart too.',
    love: 'Tender, devoted, emotionally deep love.',
    work: 'Caring roles; trust your read of people.',
    advice: 'Feel deeply, protect your heart.',
  },
  king: {
    name: 'King of Cups',
    up: ['emotional balance', 'diplomacy', 'calm', 'wisdom'],
    rev: ['moodiness', 'manipulation', 'coldness', 'emotional volatility'],
    upright:
      'Calm in the storm. The King of Cups balances heart and head with kindness and steady wisdom.',
    reversed:
      'Feelings are hidden or used to control. Balance has slipped; breathe and return to calm.',
    love: 'A mature, supportive partner.',
    work: 'Calm leadership; a wise advisor or mentor.',
    advice: 'Stay kind and steady.',
  },
}
