'use client'

import { useEffect, useRef } from 'react'
import type { Candle } from '@/types/game'

interface CandleChartProps {
  candles: Candle[]
  flipped?: boolean
}

export default function CandleChart({ candles, flipped = false }: CandleChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current || candles.length === 0) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * window.devicePixelRatio
    canvas.height = rect.height * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    const width = rect.width
    const height = rect.height

    // Clear
    ctx.fillStyle = '#07070f'
    ctx.fillRect(0, 0, width, height)

    // Find price range
    const prices = candles.flatMap(c => [c.high, c.low])
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)
    const priceRange = maxPrice - minPrice || 1

    const candleWidth = width / candles.length
    const padding = 10

    candles.forEach((candle, i) => {
      const x = i * candleWidth + candleWidth / 2
      const isUp = candle.close >= candle.open
      const color = isUp ? '#00e676' : '#ff1744'

      // Scale prices to canvas
      const openY = padding + ((maxPrice - candle.open) / priceRange) * (height - padding * 2)
      const closeY = padding + ((maxPrice - candle.close) / priceRange) * (height - padding * 2)
      const highY = padding + ((maxPrice - candle.high) / priceRange) * (height - padding * 2)
      const lowY = padding + ((maxPrice - candle.low) / priceRange) * (height - padding * 2)

      // Draw wick
      ctx.strokeStyle = color
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x, highY)
      ctx.lineTo(x, lowY)
      ctx.stroke()

      // Draw body
      const bodyTop = Math.min(openY, closeY)
      const bodyHeight = Math.abs(closeY - openY) || 1

      ctx.fillStyle = color
      ctx.fillRect(x - candleWidth / 3, bodyTop, candleWidth * 0.66, bodyHeight)
    })
  }, [candles])

  return (
    <div className={`flex-1 relative bg-void ${flipped ? 'scale-y-[-1]' : ''}`}>
      {flipped && (
        <div className="absolute top-2 left-2 z-10 bg-red-500/20 border border-red-500 text-red-400 text-xs font-mono px-2 py-1 rounded">
          ⚠️ CHART FLIPPED
        </div>
      )}
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  )
}
