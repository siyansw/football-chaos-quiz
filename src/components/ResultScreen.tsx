import type { Club } from '../data/types'
import { useState } from 'react'

type Props = {
  match: Club
  runnerUp: Club
  avoid: Club
  onRestart: () => void
}

export function ResultScreen({ match, runnerUp, avoid, onRestart }: Props) {
  const [showGossip, setShowGossip] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareText = `I took the Football Chaos Quiz and got matched with ${match.name}! "${match.tagline}" ⚽🔥\n\nFind your club → `

  function handleShare() {
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="min-h-svh flex flex-col items-center p-4 md:p-6">
      <div className="max-w-2xl w-full pt-8 md:pt-16">
        {/* Main result */}
        <div className="text-center mb-8">
          <p className="text-gray-400 text-sm uppercase tracking-widest mb-3">Your club is</p>
          <div
            className="text-8xl mb-4 animate-bounce"
            style={{ animationDuration: '2s' }}
          >
            {match.badge}
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
            {match.name}
          </h1>
          <p className="text-lg text-gray-400 flex items-center justify-center gap-2">
            {match.emoji} {match.country}
          </p>
        </div>

        {/* Tagline card */}
        <div
          className="rounded-2xl p-6 mb-6 text-center border"
          style={{
            background: `linear-gradient(135deg, ${match.color}15, ${match.color}05)`,
            borderColor: `${match.color}40`,
          }}
        >
          <p className="text-2xl font-bold text-white mb-3">"{match.tagline}"</p>
          <p className="text-gray-300 leading-relaxed">{match.description}</p>
        </div>

        {/* Gossip section */}
        <div className="mb-6">
          <button
            onClick={() => setShowGossip(!showGossip)}
            className="w-full flex items-center justify-between p-4 rounded-xl bg-gray-800/50 border border-gray-700 hover:border-gray-500 transition-colors cursor-pointer"
          >
            <span className="text-white font-semibold">
              🗞️ The Gossip File ({match.gossip.length} stories)
            </span>
            <span className="text-gray-400 text-xl">
              {showGossip ? '▲' : '▼'}
            </span>
          </button>

          {showGossip && (
            <div className="mt-3 space-y-3">
              {match.gossip.map((g, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-gray-800/30 border border-gray-700/50"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <p className="text-gray-300 text-sm leading-relaxed">{g.text}</p>
                  {g.year && (
                    <p className="text-gray-500 text-xs mt-2 font-mono">{g.year}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Runner up and avoid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="rounded-xl p-4 bg-gray-800/30 border border-gray-700/50 text-center">
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Runner Up</p>
            <p className="text-2xl mb-1">{runnerUp.badge}</p>
            <p className="text-white font-semibold text-sm">{runnerUp.name}</p>
            <p className="text-gray-400 text-xs mt-1 italic">"{runnerUp.tagline}"</p>
          </div>
          <div className="rounded-xl p-4 bg-red-900/10 border border-red-800/30 text-center">
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Stay Away From</p>
            <p className="text-2xl mb-1">{avoid.badge}</p>
            <p className="text-white font-semibold text-sm">{avoid.name}</p>
            <p className="text-gray-400 text-xs mt-1 italic">Not your vibe at all</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 mb-12">
          <button
            onClick={handleShare}
            className="flex-1 px-6 py-4 bg-white text-black font-bold rounded-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            {copied ? '✓ Copied!' : '📋 Share Result'}
          </button>
          <button
            onClick={onRestart}
            className="flex-1 px-6 py-4 bg-gray-800 text-white font-bold rounded-xl border border-gray-700 hover:border-gray-500 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            🔄 Try Again
          </button>
        </div>
      </div>
    </div>
  )
}
