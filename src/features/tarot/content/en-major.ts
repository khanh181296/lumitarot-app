import type { MajorId } from '../deck'
import type { CardText } from './types'

export const EN_MAJOR: Record<MajorId, CardText> = {
  fool: {
    name: 'The Fool',
    up: ['new beginnings', 'trust', 'spontaneity', 'a leap of faith'],
    rev: ['recklessness', 'hesitation', 'naivety', 'a missed start'],
    upright:
      'A fresh chapter opens and you do not need every answer to begin. The Fool steps forward with an open heart, trusting the road to teach what it needs to.',
    reversed:
      'You may be rushing in without looking, or holding back from a start out of fear. Find the middle: keep the courage, add a little care.',
    love: 'A light, playful beginning, or a chance to fall for someone in a new way.',
    work: 'A new job, project or path you have never tried; learn as you go.',
    advice: 'Say yes to the adventure, but pack the essentials.',
  },
  magician: {
    name: 'The Magician',
    up: ['willpower', 'skill', 'manifestation', 'focus'],
    rev: ['scattered energy', 'manipulation', 'untapped talent', 'trickery'],
    upright:
      'Everything you need is already on your table. The Magician turns intention into action: name what you want and put your skills to work.',
    reversed:
      'Talent is going unused, or someone is promising more than they can deliver. Check motives, including your own, and gather your focus.',
    love: 'Clear, confident attraction; say what you want instead of hinting.',
    work: 'A strong moment to pitch, launch or show what you can do.',
    advice: 'Choose one goal and point all your tools at it.',
  },
  highPriestess: {
    name: 'The High Priestess',
    up: ['intuition', 'mystery', 'inner knowing', 'stillness'],
    rev: ['secrets', 'ignoring intuition', 'confusion', 'surface thinking'],
    upright:
      'The answer is quieter than you expect. The High Priestess asks you to listen inward, notice dreams and signs, and wait before you act.',
    reversed:
      'You may be tuning out your gut or something is being kept hidden. Make space for silence and the truth will surface.',
    love: 'Unspoken feelings; a bond that grows through patience, not pressure.',
    work: 'Keep plans private for now and trust what you sense about people.',
    advice: 'Be still long enough to hear yourself.',
  },
  empress: {
    name: 'The Empress',
    up: ['abundance', 'nurturing', 'creativity', 'beauty'],
    rev: ['creative block', 'dependence', 'neglecting self-care', 'smothering'],
    upright:
      'Life is ripe and growing. The Empress brings comfort, pleasure and fertile ideas; care for what you love and it flourishes.',
    reversed:
      'You may be giving so much that you have run dry, or creativity feels stuck. Tend your own garden first.',
    love: 'Warmth, affection and deepening care; sometimes news of a family.',
    work: 'Creative projects thrive; let ideas grow rather than forcing them.',
    advice: 'Nourish yourself the way you nourish others.',
  },
  emperor: {
    name: 'The Emperor',
    up: ['structure', 'authority', 'stability', 'leadership'],
    rev: ['control', 'rigidity', 'domination', 'lack of discipline'],
    upright:
      'Order brings safety. The Emperor builds firm foundations with rules, plans and steady leadership; take charge of your domain.',
    reversed:
      'Structure has become a cage, or there is no structure at all. Look at where control is too tight or too loose.',
    love: 'Commitment and protection; watch that care does not turn into control.',
    work: 'Lead with a clear plan; a boss or mentor may play a key role.',
    advice: 'Set the boundaries and keep them kindly.',
  },
  hierophant: {
    name: 'The Hierophant',
    up: ['tradition', 'guidance', 'learning', 'shared values'],
    rev: ['rebellion', 'dogma', 'unconventional paths', 'questioning rules'],
    upright:
      'There is wisdom in what has been tested. The Hierophant points to teachers, rituals and communities that help you grow.',
    reversed:
      'Old rules may no longer fit you. It is fine to question tradition and walk your own way, as long as you know why.',
    love: 'A committed, conventional bond; sometimes marriage or meeting the family.',
    work: 'Study, certification or a mentor; follow the proven method.',
    advice: 'Learn the rules well before you break them.',
  },
  lovers: {
    name: 'The Lovers',
    up: ['love', 'union', 'choice', 'alignment'],
    rev: ['disharmony', 'imbalance', 'a hard choice', 'misaligned values'],
    upright:
      'A meaningful connection or a choice of the heart. The Lovers ask you to choose what truly matches your values, not just what is easy.',
    reversed:
      'Something is out of balance between you and someone else, or between your head and heart. Honest talk restores harmony.',
    love: 'Deep attraction and partnership; a relationship that feels like a match.',
    work: 'A partnership or decision that should line up with your values.',
    advice: 'Choose with your whole self.',
  },
  chariot: {
    name: 'The Chariot',
    up: ['determination', 'victory', 'willpower', 'momentum'],
    rev: ['lack of direction', 'aggression', 'obstacles', 'losing control'],
    upright:
      'You win by holding the reins. The Chariot brings drive and discipline to pull opposing forces in one direction.',
    reversed:
      'You may be pulled in two directions or pushing too hard. Stop, pick a course and steer again.',
    love: 'Moving forward together; take the lead in what you want.',
    work: 'Push through challenges; success comes from focus and grit.',
    advice: 'Keep your eyes on the destination.',
  },
  strength: {
    name: 'Strength',
    up: ['courage', 'patience', 'compassion', 'inner strength'],
    rev: ['self-doubt', 'low energy', 'raw emotion', 'insecurity'],
    upright:
      'True strength is gentle. Like the woman calming the lion, you meet fear and anger with patience and win without force.',
    reversed:
      'Doubt or frustration may be getting the upper hand. Be kind to yourself; confidence returns with small steps.',
    love: 'Patience and tenderness heal tension; love that is brave and soft.',
    work: 'Stay calm under pressure; your steadiness earns respect.',
    advice: 'Lead with a calm heart, not a loud voice.',
  },
  hermit: {
    name: 'The Hermit',
    up: ['solitude', 'reflection', 'inner guidance', 'wisdom'],
    rev: ['isolation', 'loneliness', 'withdrawal', 'losing your way'],
    upright:
      'Step back from the noise. The Hermit carries his own lantern: time alone brings the clarity that busy days hide.',
    reversed:
      'Solitude has turned into isolation, or you are avoiding the inner work. Reach out, or make real space to reflect.',
    love: 'Time to understand yourself before or within a relationship.',
    work: 'Deep, focused work; seek a mentor rather than the crowd.',
    advice: 'Go quiet and follow your own light.',
  },
  wheel: {
    name: 'Wheel of Fortune',
    up: ['change', 'cycles', 'luck', 'turning point'],
    rev: ['bad luck', 'resisting change', 'repeating patterns', 'setbacks'],
    upright:
      'The wheel turns and fortune shifts in your favour. Ride the change: what goes around is coming around.',
    reversed:
      'A downturn or a pattern that keeps repeating. You cannot stop the wheel, but you can change how you respond.',
    love: 'Fated meetings or a new phase in your relationship.',
    work: 'Unexpected opportunities; timing is on your side.',
    advice: 'Flow with the change instead of fighting it.',
  },
  justice: {
    name: 'Justice',
    up: ['fairness', 'truth', 'cause and effect', 'accountability'],
    rev: ['unfairness', 'dishonesty', 'avoiding responsibility', 'bias'],
    upright:
      'What is true and fair will be seen. Justice weighs every choice; act with integrity and the outcome will match.',
    reversed:
      'Something feels unfair, or someone is dodging responsibility. Be honest with yourself about your own part.',
    love: 'Balance and honesty between partners; agreements made fairly.',
    work: 'Contracts, legal matters and decisions go well when you are honest.',
    advice: 'Do the right thing, even when no one is looking.',
  },
  hangedMan: {
    name: 'The Hanged Man',
    up: ['pause', 'surrender', 'new perspective', 'letting go'],
    rev: ['stalling', 'resistance', 'pointless sacrifice', 'indecision'],
    upright:
      'Progress comes from stopping. The Hanged Man sees the world upside down and finds an answer only patience reveals.',
    reversed:
      'You may be stuck waiting for something that will not come, or resisting a needed pause. Decide or let go.',
    love: 'Give the relationship room; looking from their side changes everything.',
    work: 'A delay that offers a better view; do not force the outcome.',
    advice: 'Turn the problem upside down.',
  },
  death: {
    name: 'Death',
    up: ['endings', 'transformation', 'transition', 'clearing space'],
    rev: ['resisting change', 'stagnation', 'fear of endings', 'holding on'],
    upright:
      'Rarely literal, Death marks an ending that makes room for something new. Let the old chapter close so the next can begin.',
    reversed: 'You may be clinging to what is already over. Holding on costs more than letting go.',
    love: 'A relationship transforms, or one chapter closes for a healthier one.',
    work: 'A role or project ends; a new direction is forming.',
    advice: 'Release what has finished its season.',
  },
  temperance: {
    name: 'Temperance',
    up: ['balance', 'moderation', 'patience', 'healing'],
    rev: ['excess', 'imbalance', 'impatience', 'clashing forces'],
    upright:
      'Mix the right things in the right amounts. Temperance blends opposites slowly and the result is healing and harmony.',
    reversed:
      'Something is overdone or out of balance: work, food, feelings or spending. Find your middle path again.',
    love: 'A calm, balanced bond built through compromise.',
    work: 'Steady progress and good teamwork beat rushing.',
    advice: 'Go slowly and find the blend that works.',
  },
  devil: {
    name: 'The Devil',
    up: ['attachment', 'temptation', 'shadow self', 'restriction'],
    rev: ['release', 'breaking free', 'awareness', 'reclaiming power'],
    upright:
      'Something holds you that you could walk away from: a habit, a desire, a fear. The chains in the card are loose.',
    reversed:
      'You are starting to see the chain and take it off. Freedom from an old pattern is close.',
    love: 'Intense attraction or an unhealthy tie; know the difference.',
    work: 'Feeling trapped by money or a role; see what truly binds you.',
    advice: 'Name what controls you, then loosen its grip.',
  },
  tower: {
    name: 'The Tower',
    up: ['upheaval', 'sudden change', 'revelation', 'awakening'],
    rev: ['avoiding disaster', 'fear of change', 'delayed collapse', 'inner shift'],
    upright:
      'What was built on shaky ground comes down fast. It is a shock, but it clears the way for something truer.',
    reversed:
      'Change is coming either way; resisting it only delays the fall. The shift may be happening inside you.',
    love: 'A sudden truth comes out; what survives is honest.',
    work: 'Unexpected change at work; rebuild on firmer foundations.',
    advice: 'Let it fall, and build better.',
  },
  star: {
    name: 'The Star',
    up: ['hope', 'healing', 'faith', 'renewal'],
    rev: ['discouragement', 'lost faith', 'disconnection', 'feeling uninspired'],
    upright:
      'After the storm, a calm and hopeful night. The Star brings healing, inspiration and the quiet faith that things will be well.',
    reversed:
      'Hope feels far away right now. Small acts of care for yourself will light the way back.',
    love: 'Healing and sincere love; a gentle, hopeful connection.',
    work: 'Inspiration returns; follow the goal that feels meaningful.',
    advice: 'Keep believing; the light is real.',
  },
  moon: {
    name: 'The Moon',
    up: ['illusion', 'intuition', 'dreams', 'the unknown'],
    rev: ['clarity returning', 'released fear', 'truth revealed', 'confusion lifting'],
    upright:
      'Not everything is what it seems. The Moon lights the path only dimly; trust your intuition and move carefully through uncertainty.',
    reversed: 'Fog begins to lift and fears lose their power. What was hidden comes to light.',
    love: 'Unclear feelings or doubts; do not assume, ask.',
    work: 'Missing information; read the details before deciding.',
    advice: 'Feel your way, but check the facts.',
  },
  sun: {
    name: 'The Sun',
    up: ['joy', 'success', 'vitality', 'positivity'],
    rev: ['temporary gloom', 'delayed success', 'overconfidence', 'inner child hurt'],
    upright:
      'One of the brightest cards in the deck. The Sun brings joy, warmth, success and the freedom to be fully yourself.',
    reversed:
      'The light is only behind a cloud. Joy is still here; you may need to look for it or let go of high expectations.',
    love: 'Happy, open love; a relationship you can show the world.',
    work: 'Recognition and success; your work shines.',
    advice: 'Enjoy it fully; you have earned it.',
  },
  judgement: {
    name: 'Judgement',
    up: ['awakening', 'reckoning', 'renewal', 'answering a calling'],
    rev: ['self-doubt', 'ignoring the call', 'harsh self-judgement', 'regret'],
    upright:
      'A wake-up call. Judgement asks you to look back honestly, forgive, and rise into the person you are meant to become.',
    reversed:
      'You may be judging yourself too harshly or ignoring a calling. Learn from the past without living in it.',
    love: 'A second chance or a turning point that brings a relationship to life.',
    work: 'A calling becomes clear; a big decision about your path.',
    advice: 'Answer the call; forgive and begin again.',
  },
  world: {
    name: 'The World',
    up: ['completion', 'wholeness', 'achievement', 'travel'],
    rev: ['unfinished business', 'delays', 'lack of closure', 'shortcuts'],
    upright:
      'A cycle completes beautifully. The World brings fulfilment, achievement and the sense that everything has come together.',
    reversed:
      'Something is almost finished but not quite. Tie up the loose ends before you start the next journey.',
    love: 'A complete, fulfilling bond; sometimes a love from far away.',
    work: 'A goal achieved; recognition or work that reaches abroad.',
    advice: 'Finish well, then celebrate.',
  },
}
