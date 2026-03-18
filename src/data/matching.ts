import type { Dimensions, Answer } from './types'
import { clubs } from './clubs'

const DIMENSION_KEYS: (keyof Dimensions)[] = [
  'chaos', 'money', 'loyalty', 'ego', 'shithousery', 'delusion',
]

export function computeScores(answers: Answer[]): Dimensions {
  const scores: Dimensions = { chaos: 0, money: 0, loyalty: 0, ego: 0, shithousery: 0, delusion: 0 }
  for (const answer of answers) {
    for (const key of DIMENSION_KEYS) {
      scores[key] += answer.weights[key] ?? 0
    }
  }
  return scores
}

function normalize(d: Dimensions): Dimensions {
  const values = DIMENSION_KEYS.map(k => d[k])
  const max = Math.max(...values.map(Math.abs), 1)
  const result = { ...d }
  for (const k of DIMENSION_KEYS) {
    result[k] = d[k] / max
  }
  return result
}

export function matchClub(playerScores: Dimensions) {
  const normPlayer = normalize(playerScores)

  const ranked = clubs.map(club => {
    const normClub = normalize(club.profile)
    // cosine similarity + weighted euclidean
    let dot = 0, magA = 0, magB = 0, euclidean = 0
    for (const k of DIMENSION_KEYS) {
      dot += normPlayer[k] * normClub[k]
      magA += normPlayer[k] ** 2
      magB += normClub[k] ** 2
      euclidean += (normPlayer[k] - normClub[k]) ** 2
    }
    const cosine = magA && magB ? dot / (Math.sqrt(magA) * Math.sqrt(magB)) : 0
    const distance = Math.sqrt(euclidean)
    // combine: higher cosine = better, lower distance = better
    const score = cosine * 0.6 + (1 / (1 + distance)) * 0.4
    return { club, score }
  })

  ranked.sort((a, b) => b.score - a.score)
  return {
    match: ranked[0].club,
    runnerUp: ranked[1].club,
    avoid: ranked[ranked.length - 1].club,
    scores: ranked,
  }
}
