'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function WaitingPage() {
  const router = useRouter()
  const [betAmount, setBetAmount] = useState<number>(5000)
  const [rivalJoined, setRivalJoined] = useState(false)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [expiryTime, setExpiryTime] = useState(300) // 5 minutes
  const [copied, setCopied] = useState(false)

  const roomLink = `https://doggy-pvp.vercel.app/arena?room=${Math.random().toString(36).substring(2, 10)}`

  useEffect(() => {
    // Get bet amount from session storage
    const stored = sessionStorage.getItem('betAmount')
    if (stored) {
      setBetAmount(parseInt(stored))
    }

    // Simulate rival joining after 3-5 seconds
    const joinDelay = 3000 + Math.random() * 2000
    const joinTimer = setTimeout(() => {
      setRivalJoined(true)
    }, joinDelay)

    // Expiry countdown
    const expiryInterval = setInterval(() => {
      setExpiryTime(t => Math.max(0, t - 1))
    }, 1000)

    return () => {
      clearTimeout(joinTimer)
      clearInterval(expiryInterval)
    }
  }, [])

  // Start countdown when rival joins
  useEffect(() => {
    if (rivalJoined) {
      setCountdown(3)
      const countdownInterval = setInterval(() => {
        setCountdown(c => {
          if (c === null) return null
          if (c <= 1) {
            clearInterval(countdownInterval)
            router.push('/arena')
            return null
          }
          return c - 1
        })
      }, 1000)
      return () => clearInterval(countdownInterval)
    }
  }, [rivalJoined, router])

  const copyLink = () => {
    navigator.clipboard.writeText(roomLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="w-full max-w-md flex justify-between items-center mb-8">
        <button
          onClick={() => router.push('/')}
          className="text-gray-500 hover:text-white transition-colors font-mono"
        >
          ← volver
        </button>
        <span className="font-head text-purple-400">DOGGY DEATHMATCH</span>
      </div>

      {/* Title */}
      <h1 className="font-head text-3xl text-white mb-2">SALA CREADA</h1>
      <div className="text-yellow-400 font-mono mb-8">{betAmount.toLocaleString()} DOGGY</div>

      {/* Player slots */}
      <div className="flex gap-8 mb-8">
        {/* Player */}
        <div className="text-center animate-slide-left">
          <div className="w-20 h-20 bg-green-500/20 border-2 border-green-500 rounded-lg flex items-center justify-center text-3xl mb-2">
            🐕
          </div>
          <div className="font-mono text-xs text-gray-400">YOU</div>
          <div className="mt-1 px-2 py-1 bg-green-500 text-black text-xs font-mono rounded">
            ✓ LISTO
          </div>
        </div>

        {/* Rival */}
        <div className="text-center animate-slide-right">
          <div className={`w-20 h-20 border-2 rounded-lg flex items-center justify-center text-3xl mb-2 ${
            rivalJoined 
              ? 'bg-red-500/20 border-red-500' 
              : 'bg-surface border-purple/30'
          }`}>
            {rivalJoined ? '💀' : '?'}
          </div>
          <div className="font-mono text-xs text-gray-400">RIVAL</div>
          <div className={`mt-1 px-2 py-1 text-xs font-mono rounded ${
            rivalJoined 
              ? 'bg-green-500 text-black' 
              : 'bg-surface text-gray-500 animate-pulse'
          }`}>
            {rivalJoined ? '✓ LISTO' : '○ VACÍO'}
          </div>
        </div>
      </div>

      {/* Countdown */}
      {countdown !== null && (
        <div className="text-center mb-8 animate-fade-in">
          <div className="font-head text-4xl text-yellow-400">{countdown}</div>
          <div className="text-gray-500 text-sm">La partida comienza en...</div>
        </div>
      )}

      {/* Share link */}
      {!rivalJoined && (
        <div className="w-full max-w-md mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={roomLink}
              readOnly
              className="flex-1 p-3 bg-surface border border-purple/30 rounded-lg font-mono text-sm text-gray-400"
            />
            <button
              onClick={copyLink}
              className={`px-4 py-3 rounded-lg font-mono transition-colors ${
                copied 
                  ? 'bg-green-500 text-black' 
                  : 'bg-purple-600 hover:bg-purple-500 text-white'
              }`}
            >
              {copied ? 'COPIADO ✓' : 'COPY'}
            </button>
          </div>
        </div>
      )}

      {/* Expiry timer */}
      {!rivalJoined && (
        <div className="text-center mb-8">
          <div className="text-xs text-gray-500 mb-1">Sala expira en</div>
          <div className={`font-mono text-xl ${expiryTime < 60 ? 'text-red-400' : 'text-gray-400'}`}>
            {formatTime(expiryTime)}
          </div>
        </div>
      )}

      {/* Cancel button */}
      {!rivalJoined && (
        <button
          onClick={() => router.push('/')}
          className="text-gray-500 hover:text-red-400 font-mono text-sm transition-colors"
        >
          CANCELAR SALA
        </button>
      )}
    </div>
  )
}
