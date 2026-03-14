'use client'

interface PlayerBarsProps {
  playerBalance: number
  rivalBalance: number
  betAmount: number
}

export default function PlayerBars({ playerBalance, rivalBalance, betAmount }: PlayerBarsProps) {
  const playerPercent = Math.min(100, (playerBalance / (betAmount * 2)) * 100)
  const rivalPercent = Math.min(100, (rivalBalance / (betAmount * 2)) * 100)
  
  return (
    <div className="h-9 bg-deep/50 border-b border-purple/20 flex items-center justify-between px-4 text-xs font-mono">
      <div className="flex items-center gap-2">
        <span className="text-green-400">YOU</span>
        <div className="w-24 h-2 bg-panel rounded-full overflow-hidden">
          <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${playerPercent}%` }} />
        </div>
        <span className="text-green-400">{Math.floor(playerBalance).toLocaleString()} DOGGY</span>
      </div>
      
      <div className="text-purple-400 font-bold">VS</div>
      
      <div className="flex items-center gap-2">
        <span className="text-red-400">{Math.floor(rivalBalance).toLocaleString()} DOGGY</span>
        <div className="w-24 h-2 bg-panel rounded-full overflow-hidden">
          <div className="h-full bg-red-500 transition-all duration-500" style={{ width: `${rivalPercent}%` }} />
        </div>
        <span className="text-red-400">RIVAL</span>
      </div>
    </div>
  )
}
