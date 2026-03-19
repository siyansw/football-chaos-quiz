import type { Question } from './types'

export const questions: Question[] = [
  {
    id: 1,
    question: "Your club's star player just liked an Instagram post from a rival team. You:",
    subtitle: "The transfer saga begins...",
    answers: [
      { text: "Track his private jet on FlightRadar24 immediately", weights: { chaos: 3, delusion: 2 } },
      { text: "\"He's just liking his friend's post, relax\" (while crying inside)", weights: { loyalty: 3, delusion: 1 } },
      { text: "Good, sell him for £150M and buy three replacements", weights: { money: 3, ego: 1 } },
      { text: "Post a 40-tweet thread analyzing the geopolitical implications", weights: { chaos: 2, delusion: 3 } },
    ],
  },
  {
    id: 2,
    question: "The boardroom is on fire. What kind of fire do you enjoy watching?",
    subtitle: "Some men just want to watch the board burn",
    answers: [
      { text: "President vs manager, public slanging match, leaked WhatsApp messages", weights: { chaos: 3, ego: 2 } },
      { text: "Billionaire owner rage-buying players like it's FIFA Career Mode", weights: { money: 3, chaos: 1 } },
      { text: "Players secretly recording the coach's halftime speech and leaking it", weights: { chaos: 3, shithousery: 2 } },
      { text: "Fan protests, banners, a whole soap opera — the club IS the drama", weights: { loyalty: 3, chaos: 2 } },
    ],
  },
  {
    id: 3,
    question: "Your ideal transfer window energy is:",
    subtitle: "January/Summer vibes check",
    answers: [
      { text: "Announce Mbappé at 11:59pm deadline day with a cringe rap video", weights: { ego: 3, money: 2 } },
      { text: "Sign a 17-year-old wonderkid from the Brazilian 4th division, trust the process", weights: { delusion: 2, loyalty: 2 } },
      { text: "Sign nobody, sell your best player, post \"we tried\" on the official account", weights: { chaos: 2, shithousery: 2 } },
      { text: "Buy 8 midfielders when you need a striker. Vibes-based recruitment.", weights: { chaos: 3, delusion: 2 } },
    ],
  },
  {
    id: 4,
    question: "A referee just made a terrible call against your team. Your take?",
    subtitle: "Justice is a social construct",
    answers: [
      { text: "It's a conspiracy. UEFA/FIFA/the Illuminati are clearly involved.", weights: { delusion: 3, chaos: 1 } },
      { text: "Post the freeze-frame on Twitter with red circles and arrows", weights: { delusion: 2, chaos: 2 } },
      { text: "Our coach will get a 3-match ban for his post-match rant and it will be ICONIC", weights: { shithousery: 3, chaos: 1 } },
      { text: "Doesn't matter, we should've scored 5 anyway", weights: { ego: 2, loyalty: 2 } },
    ],
  },
  {
    id: 5,
    question: "Pick your preferred dressing room scandal:",
    answers: [
      { text: "Two players fighting at training, caught on a fan's shaky iPhone video", weights: { chaos: 3, shithousery: 1 } },
      { text: "Captain having a secret affair with the manager's daughter", weights: { chaos: 2, ego: 2 } },
      { text: "Player shows up to training in a Lamborghini the day after a 4-0 loss", weights: { money: 2, ego: 3 } },
      { text: "The whole squad unfollows the club on Instagram simultaneously", weights: { chaos: 3, loyalty: -1 } },
    ],
  },
  {
    id: 6,
    question: "Your club just got a new billionaire owner. What do you hope for?",
    subtitle: "Money changes everything (or does it?)",
    answers: [
      { text: "Unlimited transfer budget, buy ALL the Ballon d'Or winners", weights: { money: 3, ego: 3 } },
      { text: "I don't care where the money comes from as long as we win", weights: { money: 2, shithousery: 2 } },
      { text: "Actually I preferred it when we were poor and had soul", weights: { loyalty: 3, money: -2 } },
      { text: "Hope he's chaotic enough to live-tweet board meetings", weights: { chaos: 3, money: 1 } },
    ],
  },
  {
    id: 7,
    question: "How do you feel about time-wasting, tactical fouls, and general dark arts?",
    subtitle: "Football heritage, some would say",
    answers: [
      { text: "It's disgusting and everything wrong with modern football", weights: { shithousery: -2, ego: 2 } },
      { text: "It's called game management, darling", weights: { shithousery: 3, loyalty: 1 } },
      { text: "Rolling on the ground for 3 minutes then sprinting back? Chef's kiss.", weights: { shithousery: 3, chaos: 2 } },
      { text: "I only hate it when other teams do it", weights: { shithousery: 1, delusion: 3 } },
    ],
  },
  {
    id: 8,
    question: "Pick the hill you'd die on:",
    answers: [
      { text: "VAR has ruined football and should be abolished", weights: { chaos: 2, delusion: 1 } },
      { text: "Financial Fair Play is a joke invented to stop ambitious clubs", weights: { money: 3, ego: 1 } },
      { text: "The Champions League anthem is the greatest piece of music ever composed", weights: { ego: 3, loyalty: 1 } },
      { text: "A club with no local fans has no soul", weights: { loyalty: 3, shithousery: 1 } },
    ],
  },
  {
    id: 9,
    question: "Your manager just parked the bus against a small team and won 1-0. Thoughts?",
    subtitle: "The beautiful game, they said",
    answers: [
      { text: "Three points is three points. Haters can cope.", weights: { shithousery: 3, loyalty: 1 } },
      { text: "I need my team to play beautiful football or what's the point of living", weights: { ego: 3, shithousery: -2 } },
      { text: "The post-match meltdown from rival fans makes it worth it", weights: { shithousery: 2, chaos: 2 } },
      { text: "We should have won 5-0, the manager is a fraud", weights: { delusion: 3, ego: 1 } },
    ],
  },
  {
    id: 10,
    question: "What's your relationship with your club's history?",
    answers: [
      { text: "We have more trophies than your club has years of existence", weights: { ego: 3, delusion: 1 } },
      { text: "Our history is mostly pain, but it's OUR pain", weights: { loyalty: 3, chaos: 1 } },
      { text: "History started when our new owner arrived, everything before was prehistory", weights: { money: 3, loyalty: -1 } },
      { text: "We peaked in 1987 and I'm still dining out on it", weights: { delusion: 3, loyalty: 2 } },
    ],
  },
  {
    id: 11,
    question: "The player your club just signed has a... controversial past. You:",
    subtitle: "Character concerns, the scouts said",
    answers: [
      { text: "If he scores goals, I don't know him personally", weights: { shithousery: 2, money: 1 } },
      { text: "Already ordered the shirt with his name on it", weights: { chaos: 1, loyalty: 2 } },
      { text: "Start a fan campaign to cancel the transfer immediately", weights: { loyalty: 2, chaos: 2 } },
      { text: "\"Every sinner has a future\" — write a 3-paragraph defense on Reddit", weights: { delusion: 3, loyalty: 1 } },
    ],
  },
  {
    id: 12,
    question: "Your club is in a financial crisis. What's your reaction?",
    subtitle: "When the spreadsheet hits different",
    answers: [
      { text: "Start a GoFundMe, buy the club with the fans, how hard can it be?", weights: { loyalty: 3, delusion: 2 } },
      { text: "This is actually more exciting than when we were winning", weights: { chaos: 3, loyalty: 1 } },
      { text: "Jump ship to whoever's winning right now, no shame", weights: { money: 2, ego: 2, loyalty: -2 } },
      { text: "\"It's a long-term project\" (the project is suffering)", weights: { delusion: 2, shithousery: 1, loyalty: 2 } },
    ],
  },
  {
    id: 13,
    question: "What's your take on football Twitter/X?",
    answers: [
      { text: "It's where I get all my transfer news (from accounts with 47 followers)", weights: { chaos: 2, delusion: 2 } },
      { text: "I'm the one posting \"ratio\" under rival fans' tweets", weights: { shithousery: 3, chaos: 1 } },
      { text: "I have a burner account dedicated to defending my club's honor", weights: { loyalty: 3, delusion: 1 } },
      { text: "I only follow accounts that post xG charts and heat maps", weights: { ego: 1, shithousery: -1 } },
    ],
  },
  {
    id: 14,
    question: "Your biggest rival just signed a great player. Your move?",
    subtitle: "Keep your enemies closer",
    answers: [
      { text: "Buy him from them next year. If you can't beat them, buy their whole squad.", weights: { ego: 3, shithousery: 3 } },
      { text: "Outspend them 10x and sign someone even better from South America", weights: { money: 3, ego: 2 } },
      { text: "Start a petition claiming it violates FFP, flood Reddit with 'evidence'", weights: { delusion: 3, chaos: 1 } },
      { text: "Honestly? Good for them. Competition makes football better.", weights: { loyalty: 2, shithousery: -2 } },
    ],
  },
  {
    id: 15,
    question: "Pick the most attractive quality in a football club:",

    answers: [
      { text: "A trophy cabinet so big it needs its own museum", weights: { ego: 3, money: 1 } },
      { text: "A fanbase so loyal they'd tattoo the badge on their face", weights: { loyalty: 3, shithousery: 1 } },
      { text: "An owner so rich that FFP is just a suggestion", weights: { money: 3, shithousery: 1 } },
      { text: "A club so chaotic that Netflix already made a documentary about them", weights: { chaos: 3, delusion: 1 } },
    ],
  },
  {
    id: 16,
    question: "Final question: what does football mean to you, really?",
    subtitle: "Be honest. No one's watching.",
    answers: [
      { text: "It's the only socially acceptable way to have a public meltdown every weekend", weights: { chaos: 2, loyalty: 2 } },
      { text: "It's a global soap opera and the ball is just a prop", weights: { chaos: 3, ego: 1 } },
      { text: "Winning. Everything else is noise. You don't need money, just dominance.", weights: { ego: 3, shithousery: 1 } },
      { text: "It's about belonging to something bigger, even when it hurts", weights: { loyalty: 3, delusion: 1 } },
    ],
  },
]
