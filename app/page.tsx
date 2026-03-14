'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const BET_OPTIONS = [
  { label: '1,000', value: 1000, desc: 'Micro degen' },
  { label: '5,000', value: 5000, desc: 'Degen normal' },
  { label: '10,000', value: 10000, desc: 'Full degen' },
]

const RECENT_MATCHES = [
  { winner: 'whale69420', loser: 'paperhands', amount: '10,000 DOGGY', time: '2m ago' },
  { winner: 'hodlordmexas', loser: 'rugsurvivor', amount: '5,000 DOGGY', time: '5m ago' },
  { winner: 'diamondhandz', loser: 'anonymous_rug', amount: '1,000 DOGGY', time: '8m ago' },
]

export default function LobbyPage() {
  const router = useRouter()
  const [betAmount, setBetAmount] = useState<number>(5000)
  const [customAmount, setCustomAmount] = useState<string>('')
  const [joinLink, setJoinLink] = useState<string>('')
  const [isCustom, setIsCustom] = useState(false)

  const handleCreateRoom = () => {
    const finalBet = isCustom ? parseInt(customAmount) || 1000 : betAmount
    sessionStorage.setItem('betAmount', finalBet.toString())
    router.push('/waiting')
  }

  const handleJoinRoom = () => {
    if (joinLink.trim()) {
      // Extract room ID from link
      const roomId = joinLink.split('/').pop()
      if (roomId) {
        router.push(`/arena?room=${roomId}`)
      }
    }
  }

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="font-head text-5xl md:text-7xl text-purple-400 animate-glitch">
          🐕 DOGGY DEATHMATCH
        </h1>
        <p className="font-mono text-gray-500 mt-2">Solo un degen sobrevive</p>
      </div>

      {/* Bet selector card */}
      <div className="bg-panel border border-purple/20 rounded-xl p-6 w-full max-w-md animate-slide-up">
        <h2 className="font-head text-lg text-purple-300 mb-4">SELECCIONA TU APUESTA</h2>
        
        {/* Bet chips */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {BET_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { setBetAmount(opt.value); setIsCustom(false) }}
              className={`p-3 rounded-lg border-2 transition-all ${
                !isCustom && betAmount === opt.value
                  ? 'bg-yellow-500 border-yellow-400 text-black'
                  : 'bg-surface border-purple/30 hover:border-purple/50 text-white'
              }`}
            >
              <div className="font-mono text-lg">{opt.label}</div>
              <div className="text-xs opacity-60">{opt.desc}</div>
            </button>
          ))}
        </div>

        {/* Custom input */}
        <div className="mb-4">
          <button
            onClick={() => setIsCustom(!isCustom)}
            className={`w-full p-3 rounded-lg border-2 transition-all ${
              isCustom
                ? 'bg-yellow-500 border-yellow-400 text-black'
                : 'bg-surface border-purple/30 hover:border-purple/50 text-white'
            }`}
          >
            <div className="font-mono">CUSTOM</div>
          </button>
          {isCustom && (
            <input
              type="number"
              min="100"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Mínimo 100 DOGGY"
              className="w-full mt-2 p-3 bg-surface border border-purple/30 rounded-lg font-mono text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
            />
          )}
        </div>

        {/* Create room button */}
        <button
          onClick={handleCreateRoom}
          className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-head text-xl rounded-lg transition-colors"
        >
          CREAR SALA →
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-purple/20"></div>
          <span className="text-gray-500 font-mono text-sm">—— o ——</span>
          <div className="flex-1 h-px bg-purple/20"></div>
        </div>

        {/* Join room */}
        <div className="flex gap-2">
          <input
            type="text"
            value={joinLink}
            onChange={(e) => setJoinLink(e.target.value)}
            placeholder="pega el link de la sala aquí..."
            className="flex-1 p-3 bg-surface border border-purple/30 rounded-lg font-mono text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
          />
          <button
            onClick={handleJoinRoom}
            disabled={!joinLink.trim()}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-purple/30 disabled:cursor-not-allowed text-white font-head rounded-lg transition-colors"
          >
            UNIRSE
          </button>
        </div>
      </div>

      {/* Recent matches ticker */}
      <div className="mt-8 w-full max-w-2xl overflow-hidden">
        <div className="text-xs text-gray-500 font-mono mb-2 text-center">PARTIDAS RECIENTES</div>
        <div className="flex gap-6 animate-marquee">
          {[...RECENT_MATCHES, ...RECENT_MATCHES].map((match, i) => (
            <div key={i} className="flex-shrink-0 bg-surface/50 px-4 py-2 rounded-lg font-mono text-xs">
              <span className="text-green-400">{match.winner}</span>
              <span className="text-gray-500"> vs </span>
              <span className="text-red-400">{match.loser}</span>
              <span className="text-yellow-400 ml-2">{match.amount}</span>
              <span className="text-gray-600 ml-2">{match.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
