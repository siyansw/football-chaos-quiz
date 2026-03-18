import { useState } from 'react'
import { questions } from '../data/questions'
import type { Answer } from '../data/types'

type Props = {
  onComplete: (answers: Answer[]) => void
}

export function QuizScreen({ onComplete }: Props) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [transitioning, setTransitioning] = useState(false)

  const q = questions[current]
  const progress = ((current) / questions.length) * 100

  function handleSelect(answer: Answer, idx: number) {
    if (transitioning) return
    setSelected(idx)
    setTransitioning(true)

    const newAnswers = [...answers, answer]

    setTimeout(() => {
      if (current + 1 >= questions.length) {
        onComplete(newAnswers)
      } else {
        setAnswers(newAnswers)
        setCurrent(current + 1)
        setSelected(null)
        setTransitioning(false)
      }
    }, 400)
  }

  return (
    <div className="min-h-svh flex flex-col p-4 md:p-6">
      {/* Progress bar */}
      <div className="w-full max-w-2xl mx-auto mb-2">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Question {current + 1} of {questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow-400 via-red-500 to-purple-500 transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
        <div
          className={`w-full transition-all duration-300 ${
            transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-snug">
            {q.question}
          </h2>
          {q.subtitle && (
            <p className="text-gray-500 mb-6 italic">{q.subtitle}</p>
          )}
          {!q.subtitle && <div className="mb-6" />}

          <div className="space-y-3">
            {q.answers.map((answer, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(answer, idx)}
                disabled={transitioning}
                className={`w-full text-left p-4 md:p-5 rounded-xl border transition-all duration-200 cursor-pointer
                  ${
                    selected === idx
                      ? 'border-yellow-400 bg-yellow-400/10 scale-[1.02]'
                      : 'border-gray-700 bg-gray-800/50 hover:border-gray-500 hover:bg-gray-800'
                  }
                `}
              >
                <span className="text-gray-500 font-mono text-sm mr-3">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-gray-200">{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
