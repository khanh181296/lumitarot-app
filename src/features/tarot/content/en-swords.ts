import type { Rank } from '../deck'
import type { CardText } from './types'

export const EN_SWORDS: Record<Rank, CardText> = {
  ace: {
    name: 'Ace of Swords',
    up: ['clarity', 'breakthrough', 'truth', 'a sharp mind'],
    rev: ['confusion', 'misinformation', 'clouded thinking', 'harsh words'],
    upright:
      'The fog lifts. A clear idea, an honest truth or a breakthrough cuts through confusion.',
    reversed: 'Thoughts are muddled or words cut too deep. Get the facts before you decide.',
    love: 'An honest conversation that clears the air.',
    work: 'A fresh idea or a decision made with clarity.',
    advice: 'Speak the truth clearly and kindly.',
  },
  '2': {
    name: 'Two of Swords',
    up: ['indecision', 'stalemate', 'difficult choice', 'avoidance'],
    rev: ['information overload', 'confusion', 'finally choosing', 'lesser of two evils'],
    upright:
      'Blindfolded, holding two swords. You are avoiding a choice, hoping it will make itself.',
    reversed: 'Too much input makes it harder to choose. Take off the blindfold and decide.',
    love: 'Torn between two options or avoiding a talk.',
    work: 'A tough decision that cannot wait forever.',
    advice: 'Look at both sides, then choose.',
  },
  '3': {
    name: 'Three of Swords',
    up: ['heartbreak', 'grief', 'painful truth', 'sorrow'],
    rev: ['healing', 'forgiveness', 'releasing pain', 'recovery'],
    upright:
      'A painful truth or a loss pierces the heart. Let yourself feel it; that is how it heals.',
    reversed: 'The worst is passing. You are learning to forgive and let the pain go.',
    love: 'Heartache, separation or a hurtful truth.',
    work: 'Disappointment or harsh feedback; learn and recover.',
    advice: 'Let the tears fall; healing follows.',
  },
  '4': {
    name: 'Four of Swords',
    up: ['rest', 'recovery', 'meditation', 'retreat'],
    rev: ['restlessness', 'burnout', 'stagnation', 'returning to action'],
    upright:
      'Time to rest. The Four of Swords brings recovery, quiet and a pause to restore your strength.',
    reversed:
      'You have been pushing without rest, or it is time to get up again after a long pause.',
    love: 'A calm break to reflect; give each other space.',
    work: 'Take a break before burnout; plan quietly.',
    advice: 'Rest is part of the work.',
  },
  '5': {
    name: 'Five of Swords',
    up: ['conflict', 'winning at a cost', 'tension', 'betrayal'],
    rev: ['reconciliation', 'making amends', 'past resentment', 'walking away'],
    upright: 'Someone won, but everyone lost something. Ask whether this fight is worth it.',
    reversed: 'Ready to make peace or walk away from a bitter fight.',
    love: 'Arguments where pride wins; choose kindness over being right.',
    work: 'Office politics and unfair wins; keep your integrity.',
    advice: 'Not every battle is worth winning.',
  },
  '6': {
    name: 'Six of Swords',
    up: ['transition', 'moving on', 'travel', 'calmer waters'],
    rev: ['stuck', 'unfinished business', 'resisting change', 'baggage'],
    upright:
      'Crossing to calmer shores. You are leaving trouble behind and heading somewhere better.',
    reversed: 'You want to move on but something still holds you. Resolve it so you can leave.',
    love: 'Moving past a hard time together, or moving on.',
    work: 'A change of job or location toward something calmer.',
    advice: 'Keep rowing; calm water ahead.',
  },
  '7': {
    name: 'Seven of Swords',
    up: ['deception', 'strategy', 'secrecy', 'getting away with it'],
    rev: ['coming clean', 'conscience', 'being caught', 'rethinking'],
    upright:
      'Someone sneaks away with the swords. Watch for deceit, or check if you are cutting corners.',
    reversed: 'Secrets come out, or a guilty conscience calls for honesty.',
    love: 'Hidden feelings or dishonesty; trust needs proof.',
    work: 'Be strategic but honest; protect your ideas.',
    advice: 'Play smart, and play fair.',
  },
  '8': {
    name: 'Eight of Swords',
    up: ['feeling trapped', 'self-imposed limits', 'helplessness', 'fear'],
    rev: ['freedom', 'new perspective', 'self-acceptance', 'release'],
    upright:
      'Bound and blindfolded, but the swords do not block the way. The trap is mostly in the mind.',
    reversed: 'You are untying the knots. Freedom starts with a new thought.',
    love: 'Feeling stuck; you have more choice than you think.',
    work: 'Limiting beliefs hold you back; take one small step.',
    advice: 'Take off the blindfold.',
  },
  '9': {
    name: 'Nine of Swords',
    up: ['anxiety', 'worry', 'sleepless nights', 'fear'],
    rev: ['hope', 'reaching out', 'despair easing', 'facing fears'],
    upright:
      'Worry keeps you up at night. Most of these fears are bigger in the dark than in daylight.',
    reversed: 'The worst of the worry is lifting. Talking to someone helps.',
    love: 'Overthinking; ask instead of imagining the worst.',
    work: 'Stress about work; break it into small steps.',
    advice: 'Share the worry; it gets lighter.',
  },
  '10': {
    name: 'Ten of Swords',
    up: ['rock bottom', 'ending', 'betrayal', 'painful closure'],
    rev: ['recovery', 'regeneration', 'resisting an ending', 'surviving'],
    upright:
      'It is over, and it hurts. But the sky is already brightening: the only way from here is up.',
    reversed: 'You survived the worst and are slowly rising again.',
    love: 'A painful ending that makes space for healing.',
    work: 'A collapse or loss; rebuild with the lessons learned.',
    advice: 'Let it end; dawn follows.',
  },
  page: {
    name: 'Page of Swords',
    up: ['curiosity', 'new ideas', 'vigilance', 'eagerness to learn'],
    rev: ['gossip', 'all talk', 'hasty words', 'defensiveness'],
    upright: 'Sharp, curious and quick. The Page of Swords asks questions and watches closely.',
    reversed: 'Words fly before thought. Watch for gossip and think before speaking.',
    love: 'Lively conversation; say what you mean.',
    work: 'Learning, research and asking smart questions.',
    advice: 'Stay curious and alert.',
  },
  knight: {
    name: 'Knight of Swords',
    up: ['ambition', 'action', 'fast thinking', 'drive'],
    rev: ['recklessness', 'impatience', 'tactlessness', 'burnout'],
    upright: 'Charging ahead at full speed. Ambitious and direct, the Knight goes after the goal.',
    reversed: 'Rushing ahead without thinking hurts people. Slow down and aim.',
    love: 'Fast and intense; take time to listen.',
    work: 'Drive and quick action; mind how you treat others.',
    advice: 'Move fast, but think first.',
  },
  queen: {
    name: 'Queen of Swords',
    up: ['clear boundaries', 'independence', 'honesty', 'perception'],
    rev: ['coldness', 'bitterness', 'harshness', 'closed heart'],
    upright:
      'She sees through everything. The Queen of Swords is honest, fair and clear about what she will accept.',
    reversed: 'Sharp words or an old hurt have made you cold. Let warmth back in.',
    love: 'Honest love with clear boundaries.',
    work: 'Fair judgement, clear communication, independence.',
    advice: 'Speak plainly, with kindness.',
  },
  king: {
    name: 'King of Swords',
    up: ['intellect', 'authority', 'truth', 'clear thinking'],
    rev: ['manipulation', 'cruelty', 'misuse of power', 'rigid thinking'],
    upright:
      'Logic and fairness rule. The King of Swords makes decisions with a clear, ethical mind.',
    reversed: 'Intelligence used to control or wound. Check the ethics behind the logic.',
    love: 'A rational partner; express feelings too.',
    work: 'Strategy, law, expertise and fair leadership.',
    advice: 'Decide with a clear head and a fair heart.',
  },
}
