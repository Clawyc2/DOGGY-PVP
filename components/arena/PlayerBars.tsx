'use client'

export default function PlayerBars() {
  return (
    <div className="h-9 bg-deep/50 border-b border-purple/20 flex items-center justify-between px-4 text-xs font-mono">
      {/* Player bar */}
      <div className="flex items-center gap-2">
        <span className="text-green-400">YOU</span>
        <div className="w-24 h-2 bg-panel rounded-full overflow-hidden">
          <div className="h-full bg-green-500" style={{ width: '75%' }} />
        </div>
        <span className="text-green-400">7,500 DOGGY</span>
      </div>
      
      {/* VS */}
      <div className="text-purple-400 font-bold">VS</div>
      
      {/* Rival bar */}
      <div className="flex items-center gap-2">
        <span className="text-red-400">8,200 DOGGY</span>
        <div className="w-24 h-2 bg-panel rounded-full overflow-hidden">
          <div className="h-full bg-red-500" style={{ width: '82%' }} />
        </div>
        <span className="text-red-400">RIVAL</span>
      </div>
    </div>
  )
}
