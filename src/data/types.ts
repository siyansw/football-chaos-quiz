// 6 "drama dimensions" that define your football soul
export type Dimensions = {
  chaos: number       // love of disorder, drama, unpredictability
  money: number       // tolerance for sugar daddy clubs / financial excess
  loyalty: number     // ride-or-die vs fair-weather
  ego: number         // love of galacticos, superstar culture
  shithousery: number // appreciation for dark arts, time-wasting, anti-football
  delusion: number    // "next year is our year" energy
}

export type Answer = {
  text: string
  weights: Partial<Dimensions>
}

export type Question = {
  id: number
  question: string
  subtitle?: string
  answers: Answer[]
}

export type ClubGossip = {
  text: string
  year?: string
}

export type Club = {
  id: string
  name: string
  country: string
  emoji: string // flag emoji
  badge: string // club crest emoji or icon
  color: string // primary brand color (hex)
  profile: Dimensions
  tagline: string
  description: string
  gossip: ClubGossip[]
}
