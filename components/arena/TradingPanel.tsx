'use client'

import { useState } from 'react'

interface TradingPanelProps {
  doggyBalance: number
  tokenBalance: number
  pnl: number
  currentPrice: number
  onBuy: (percentage: number) => void
  onSell: (percentage: number) => void
}

export default function TradingPanel({ 
  doggyBalance, 
  tokenBalance, 
  pnl, 
  currentPrice,
  onBuy,
  onSell 
}: TradingPanelProps) {
  const sizes = [10, 25, 50, 100]
  const [selectedSize, setSelectedSize] = useState(50)
  const pnlColor = pnl >= 0 ? 'text-green-400' : 'text-red-400'
  const pnlSign = pnl >= 0 ? '+' : ''

  return (
    <div className="h-[72px] bg-deep border-t border-purple/20 flex items-center justify-between px-4">
      <div className="flex items-center gap-6 font-mono text-sm">
        <div>
          <span className="text-gray-500 text-xs">DOGGY</span>
          <div className="text-green-400">{Math.floor(doggyBalance).toLocaleString()}</div>
        </div>
        <div>
          <span className="text-gray-500 text-xs">TOKENS</span>
          <div className="text-cyan">{Math.floor(tokenBalance).toLocaleString()}</div>
        </div>
        <div>
          <span className="text-gray-500 text-xs">P&L</span>
          <div className={pnlColor}>{pnlSign}{Math.floor(pnl).toLocaleString()}</div>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => setSelectedSize(size)}
            className={`px-3 py-1 text-xs font-mono rounded border transition-colors ${
              selectedSize === size 
                ? 'bg-yellow-500 border-yellow-400 text-black' 
                : 'bg-surface border-purple/30 hover:border-purple/50 text-white'
            }`}
          >
            {size === 100 ? 'MAX' : `${size}%`}
          </button>
        ))}
      </div>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={() => onBuy(selectedSize)}
          className="px-6 py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded transition-colors"
        >
          BUY
        </button>
        <button 
          onClick={() => onSell(selectedSize)}
          className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded transition-colors"
        >
          SELL
        </button>
      </div>
    </div>
  )
}
