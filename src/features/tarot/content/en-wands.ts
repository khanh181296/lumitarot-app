import type { Rank } from '../deck'
import type { CardText } from './types'

export const EN_WANDS: Record<Rank, CardText> = {
  ace: {
    name: 'Ace of Wands',
    up: ['inspiration', 'new energy', 'a spark', 'potential'],
    rev: ['delays', 'lack of motivation', 'false starts', 'blocked creativity'],
    upright:
      'A spark of inspiration arrives. The Ace of Wands is raw creative fire: an idea, a passion or an opportunity ready to be lit.',
    reversed:
      'The spark is there but will not catch yet. Wait for the right moment, or clear what is blocking your drive.',
    love: 'A rush of attraction or renewed passion.',
    work: 'A new venture or idea worth starting now.',
    advice: 'Act on the idea while it is warm.',
  },
  '2': {
    name: 'Two of Wands',
    up: ['planning', 'decisions', 'future vision', 'leaving comfort'],
    rev: ['fear of change', 'playing it safe', 'poor planning', 'indecision'],
    upright:
      'You hold the world in your hand and look to the horizon. Plan the next step; bigger plans are within reach.',
    reversed:
      'Comfort is keeping you from going further. A small step out of the familiar makes the plan real.',
    love: 'Deciding where a relationship is going; plans for the future.',
    work: 'Long-term planning, expansion, choosing between paths.',
    advice: 'Look further than where you stand.',
  },
  '3': {
    name: 'Three of Wands',
    up: ['expansion', 'foresight', 'progress', 'opportunities abroad'],
    rev: ['setbacks', 'delays', 'limited vision', 'frustration'],
    upright: 'Your ships are coming in. Early efforts start paying off and wider horizons open up.',
    reversed:
      'Plans move slower than you hoped. Adjust the route rather than giving up the journey.',
    love: 'A relationship grows; possibly long distance working out.',
    work: 'Growth, travel or business beyond your usual reach.',
    advice: 'Keep watching the horizon; it is coming.',
  },
  '4': {
    name: 'Four of Wands',
    up: ['celebration', 'home', 'harmony', 'milestones'],
    rev: ['tension at home', 'cancelled plans', 'transition', 'lack of support'],
    upright:
      'A joyful milestone. The Four of Wands celebrates homecomings, weddings and the stable ground you have built.',
    reversed: 'Celebration is delayed or home feels unsettled. Care for the people around you.',
    love: 'Engagement, moving in, a happy shared home.',
    work: 'Celebrating a finished stage; a supportive team.',
    advice: 'Celebrate how far you have come.',
  },
  '5': {
    name: 'Five of Wands',
    up: ['competition', 'conflict', 'disagreement', 'tension'],
    rev: ['avoiding conflict', 'resolution', 'inner conflict', 'finding common ground'],
    upright:
      'Everyone is talking and no one is listening. Friction can sharpen ideas, if it does not turn into a fight.',
    reversed:
      'The squabbling is ending, or you are avoiding a needed conversation. Find common ground.',
    love: 'Arguments and small clashes; pick your battles.',
    work: 'Competition or a team pulling in different directions.',
    advice: 'Turn the struggle into play, not war.',
  },
  '6': {
    name: 'Six of Wands',
    up: ['victory', 'recognition', 'confidence', 'public success'],
    rev: ['ego', 'lack of recognition', 'fall from grace', 'self-doubt'],
    upright: 'You ride in to applause. Success and recognition come for work done well.',
    reversed: 'Praise is late, or pride gets in the way. Your worth does not depend on applause.',
    love: 'Feeling proud of each other; a public relationship.',
    work: 'Promotion, praise, a win others notice.',
    advice: 'Accept the win with grace.',
  },
  '7': {
    name: 'Seven of Wands',
    up: ['standing your ground', 'defence', 'perseverance', 'challenge'],
    rev: ['giving up', 'overwhelm', 'defensiveness', 'yielding'],
    upright:
      'You hold the high ground. Others challenge you, but you have good reason to stand firm.',
    reversed: 'You feel worn out by the fight. Decide which ground is worth defending.',
    love: 'Protecting your relationship or your boundaries.',
    work: 'Competition rises; defend your position with confidence.',
    advice: 'Stand firm for what matters.',
  },
  '8': {
    name: 'Eight of Wands',
    up: ['speed', 'movement', 'news', 'action'],
    rev: ['delays', 'frustration', 'waiting', 'hasty decisions'],
    upright: 'Things move fast now. Messages, travel and progress arrive all at once.',
    reversed: 'Momentum stalls or plans rush ahead too quickly. Slow down to aim well.',
    love: 'Quick developments, flirty messages, love that moves fast.',
    work: 'Fast progress, emails, travel for work.',
    advice: 'Move with the momentum.',
  },
  '9': {
    name: 'Nine of Wands',
    up: ['resilience', 'persistence', 'last stretch', 'boundaries'],
    rev: ['exhaustion', 'paranoia', 'giving up', 'overwhelm'],
    upright: 'Bruised but still standing. You are close to the end; one more push gets you there.',
    reversed: 'You are running on empty. Rest is not quitting.',
    love: 'Guarded after past hurt; let trust be earned step by step.',
    work: 'Nearly done; keep going but protect your energy.',
    advice: 'Hold on; the finish line is near.',
  },
  '10': {
    name: 'Ten of Wands',
    up: ['burden', 'responsibility', 'hard work', 'overload'],
    rev: ['letting go', 'delegating', 'release', 'burnout'],
    upright:
      'You are carrying too much. The goal is in sight, but the load is heavier than it needs to be.',
    reversed:
      'You are learning to put some of it down. Share the weight or drop what is not yours.',
    love: 'One person carrying the relationship; share the effort.',
    work: 'Too many tasks; delegate before burnout.',
    advice: 'Put down what is not yours to carry.',
  },
  page: {
    name: 'Page of Wands',
    up: ['curiosity', 'enthusiasm', 'exploration', 'free spirit'],
    rev: ['lack of direction', 'procrastination', 'hasty ideas', 'boredom'],
    upright:
      'An eager messenger with big ideas. The Page brings excitement, discovery and good news.',
    reversed: 'Lots of sparks, little follow-through. Pick one idea and see it grow.',
    love: 'Playful flirting and an exciting new crush.',
    work: 'A fresh idea or learning a new skill.',
    advice: 'Explore with curiosity.',
  },
  knight: {
    name: 'Knight of Wands',
    up: ['passion', 'adventure', 'energy', 'boldness'],
    rev: ['impulsiveness', 'haste', 'scattered energy', 'frustration'],
    upright: 'Bold, charming and full of fire. The Knight charges ahead on passion and adventure.',
    reversed: 'Rushing without a plan burns out fast. Channel the fire.',
    love: 'Exciting, passionate romance; maybe a little unpredictable.',
    work: 'Bold moves, travel, a project started with energy.',
    advice: 'Go for it, with your eyes open.',
  },
  queen: {
    name: 'Queen of Wands',
    up: ['confidence', 'warmth', 'determination', 'charisma'],
    rev: ['self-doubt', 'jealousy', 'demanding', 'insecurity'],
    upright:
      'Warm, bold and magnetic. The Queen of Wands knows who she is and lights up every room.',
    reversed: 'Your fire is dimmed by doubt or turns into jealousy. Remember your own light.',
    love: 'Confident, attractive and loyal love.',
    work: 'Leadership with charisma; you inspire others.',
    advice: 'Shine without apologising.',
  },
  king: {
    name: 'King of Wands',
    up: ['vision', 'leadership', 'entrepreneurship', 'honour'],
    rev: ['impulsiveness', 'arrogance', 'high expectations', 'ruthlessness'],
    upright:
      'A natural leader with a big vision. The King of Wands inspires and makes bold ideas happen.',
    reversed: 'Vision becomes impatience or ego. Lead with others, not over them.',
    love: 'A passionate, protective partner who knows what they want.',
    work: 'Entrepreneurship, leading a team toward a vision.',
    advice: 'Lead by example and big heart.',
  },
}
