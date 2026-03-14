'use client'

const POWERUPS = [
  { emoji: '📰', name: 'Fake Alpha', cost: 500 },
  { emoji: '🌑', name: 'Lights Out', cost: 300 },
  { emoji: '📊', name: 'Chart Flip', cost: 400 },
  { emoji: '🐋', name: 'Fake Whale', cost: 250 },
  { emoji: '⏱️', name: 'Time Warp', cost: 600 },
  { emoji: '🔮', name: 'Rug Signal', cost: 350 },
]

export default function PowerupsBar() {
  return (
    <div className="h-[52px] bg-panel border-t border-purple/20 flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-500 font-mono">POWERUPS:</span>
        {POWERUPS.map((p, i) => (
          <button
            key={i}
            className="w-10 h-10 bg-surface hover:bg-hover rounded-lg flex items-center justify-center text-lg transition-all hover:scale-110 border border-purple/20"
            title={`${p.name} - ${p.cost} DOGGY`}
          >
            {p.emoji}
          </button>
        ))}
      </div>
      
      <div className="text-xs text-gray-500 font-mono">
        Recarga: <span className="text-purple-400">3 días (ORO)</span>
      </div>
    </div>
  )
}
