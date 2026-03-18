export function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-svh flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-xl">
        <div className="text-7xl mb-6">⚽🔥</div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
          Which Football Club
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-purple-500">
            Deserves Your Chaos?
          </span>
        </h1>
        <p className="text-lg text-gray-400 mb-3">
          Forget tactics. Forget formations. This quiz matches you to a club based on the only things that matter:
        </p>
        <p className="text-xl text-gray-200 font-semibold mb-8">
          Scandals. Drama. Gossip. Vibes.
        </p>
        <button
          onClick={onStart}
          className="px-8 py-4 bg-white text-black font-bold text-lg rounded-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg shadow-white/10"
        >
          Find My Club →
        </button>
        <p className="text-sm text-gray-500 mt-6">
          15 questions. 20 clubs. Zero boring football knowledge required.
        </p>
      </div>
    </div>
  )
}
