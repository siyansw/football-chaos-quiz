import { useState } from 'react'
import { StartScreen } from './components/StartScreen'
import { QuizScreen } from './components/QuizScreen'
import { ResultScreen } from './components/ResultScreen'
import { computeScores, matchClub } from './data/matching'
import type { Answer, Club } from './data/types'

type Screen = 'start' | 'quiz' | 'result'

function App() {
  const [screen, setScreen] = useState<Screen>('start')
  const [result, setResult] = useState<{
    match: Club
    runnerUp: Club
    avoid: Club
  } | null>(null)

  function handleComplete(answers: Answer[]) {
    const scores = computeScores(answers)
    const { match, runnerUp, avoid } = matchClub(scores)
    setResult({ match, runnerUp, avoid })
    setScreen('result')
  }

  function handleRestart() {
    setResult(null)
    setScreen('start')
  }

  return (
    <div className="min-h-svh bg-[#0a0a0f]">
      {screen === 'start' && <StartScreen onStart={() => setScreen('quiz')} />}
      {screen === 'quiz' && <QuizScreen onComplete={handleComplete} />}
      {screen === 'result' && result && (
        <ResultScreen
          match={result.match}
          runnerUp={result.runnerUp}
          avoid={result.avoid}
          onRestart={handleRestart}
        />
      )}
    </div>
  )
}

export default App
