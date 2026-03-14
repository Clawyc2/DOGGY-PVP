'use client'

export default function TweetFeed() {
  return (
    <div className="w-[200px] flex-shrink-0 bg-panel border-r border-purple/20 overflow-y-auto p-2 space-y-2">
      <div className="text-xs text-gray-500 font-mono mb-2">CRYPTOX FEED</div>
      
      {/* Placeholder tweets */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-surface/50 p-2 rounded text-xs animate-slide-left" style={{ animationDelay: `${i * 100}ms` }}>
          <div className="flex items-center gap-1 mb-1">
            <span>🇺🇸</span>
            <span className="text-purple-400 font-mono">@DonaldTrompas</span>
            {i === 1 && <span className="text-cyan">✓</span>}
          </div>
          <p className="text-gray-300">ESTE TOKEN ES GRANDE, BIGLY. YO LO DIJE 🇺🇸</p>
        </div>
      ))}
    </div>
  )
}
