'use client'

import { useState, useEffect } from 'react'

interface LightsOutProps {
  active: boolean
  onComplete: () => void
  duration?: number
}

export default function LightsOut({ active, onComplete, duration = 9000 }: LightsOutProps) {
  const [countdown, setCountdown] = useState(duration / 1000)

  useEffect(() => {
    if (!active) return

    setCountdown(duration / 1000)
    const interval = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) {
          clearInterval(interval)
          onComplete()
          return 0
        }
        return c - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [active, duration, onComplete])

  if (!active) return null

  return (
    <div className="absolute inset-0 z-50 bg-black/95 flex flex-col items-center justify-center pointer-events-auto">
      <div className="text-center">
        <div className="font-head text-4xl text-red-500 animate-pulse mb-4">🌑 LIGHTS OUT</div>
        <div className="font-mono text-gray-400 mb-2">— rival te cegó —</div>
        <div className="font-head text-6xl text-purple-400">{countdown}</div>
      </div>
    </div>
  )
}
