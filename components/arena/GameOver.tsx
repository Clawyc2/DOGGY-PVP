'use client'

import { useRouter } from 'next/navigation'

interface GameOverProps {
  winner: 'player' | 'rival' | null
  winCondition: 'liquidation' | 'timeout' | null
  playerBalance: number
  rivalBalance: number
  betAmount: number
}

export default function GameOver({ winner, winCondition, playerBalance, rivalBalance, betAmount }: GameOverProps) {
  const router = useRouter()

  if (!winner) return null

  const isWin = winner === 'player'
  const prize = Math.floor(betAmount * 1.8) // 90% of total pool

  return (
    <div className="absolute inset-0 z-50 bg-void/95 flex items-center justify-center animate-fade-in">
      <div className="text-center p-8">
        {isWin ? (
          <>
            <h1 className="font-head text-6xl text-green-400 mb-4">GG EZ 🏆</h1>
            <div className="text-yellow-400 text-2xl font-mono mb-2">+{prize.toLocaleString()} DOGGY</div>
            <p className="text-gray-400 text-sm mb-6">
              {winCondition === 'liquidation' ? 'rival fue LIQUIDADO 💀' : 'ganaste por balance al cierre'}
            </p>
          </>
        ) : (
          <>
            <h1 className="font-head text-6xl text-red-400 mb-4 animate-glitch">RUGGED 💀</h1>
            <div className="text-red-400 text-2xl font-mono mb-2">-{betAmount.toLocaleString()} DOGGY</div>
            <p className="text-gray-400 text-sm mb-6">
              {winCondition === 'liquidation' ? 'fuiste LIQUIDADO' : 'rival tenía mejor balance'}
            </p>
          </>
        )}

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded transition-colors"
          >
            PLAY AGAIN
          </button>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded transition-colors"
          >
            CRY MORE 😭
          </button>
        </div>
      </div>
    </div>
  )
}
