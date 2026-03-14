'use client'

import type { PowerupState, PowerupId } from '@/types/game'
import { POWERUPS_CONFIG } from '@/lib/constants'

interface PowerupsBarProps {
  powerups: Record<PowerupId, PowerupState>
  playerDoggy: number
  onUsePowerup: (id: PowerupId) => void
}

export default function PowerupsBar({ powerups, playerDoggy, onUsePowerup }: PowerupsBarProps) {
  const powerupList = Object.values(powerups)

  return (
    <div className="h-[52px] bg-panel border-t border-purple/20 flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-500 font-mono">POWERUPS:</span>
        {powerupList.map((p) => {
          const config = POWERUPS_CONFIG[p.id]
          const canUse = p.available > 0 && !p.onCooldown && playerDoggy >= p.cost
          
          return (
            <button
              key={p.id}
              onClick={() => canUse && onUsePowerup(p.id)}
              disabled={!canUse}
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg transition-all border ${
                canUse 
                  ? 'bg-surface hover:bg-hover hover:scale-110 border-purple/20 cursor-pointer' 
                  : 'bg-surface/30 border-purple/10 cursor-not-allowed opacity-50'
              }`}
              title={`${p.name} - ${p.cost} DOGGY`}
            >
              {p.emoji}
            </button>
          )
        })}
      </div>
      
      <div className="text-xs text-gray-500 font-mono">
        Recarga: <span className="text-purple-400">3 días (ORO)</span>
      </div>
    </div>
  )
}
