'use client'

import { useState, useEffect } from 'react'

interface RugAlertProps {
  active: boolean
  duration?: number
}

export default function RugAlert({ active, duration = 8000 }: RugAlertProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!active) {
      setVisible(false)
      return
    }
    
    setVisible(true)
    const timer = setTimeout(() => setVisible(false), duration)
    return () => clearTimeout(timer)
  }, [active, duration])

  if (!visible) return null

  return (
    <div className="absolute bottom-4 left-4 right-4 z-40 bg-red-900/80 border-2 border-red-500 p-4 rounded-lg animate-slide-up pointer-events-none">
      <div className="flex items-center gap-3">
        <span className="text-3xl animate-blink">🚨</span>
        <div>
          <div className="font-head text-red-400 text-lg">RUG PULL DETECTED</div>
          <div className="font-mono text-sm text-gray-300">Dev wallet activa — VENDE AHORA</div>
        </div>
      </div>
    </div>
  )
}
