'use client'

import type { OnChainTx } from '@/types/game'

interface OnChainFeedProps {
  transactions: OnChainTx[]
}

export default function OnChainFeed({ transactions }: OnChainFeedProps) {
  return (
    <div className="flex-1 bg-panel border-b border-purple/20 overflow-y-auto p-2 space-y-1">
      <div className="text-xs text-gray-500 font-mono mb-2 sticky top-0 bg-panel">ON-CHAIN FEED</div>
      
      {transactions.map((tx) => (
        <div 
          key={tx.id} 
          className="flex items-center gap-2 text-xs font-mono animate-slide-right"
        >
          <span>
            {tx.type === 'buy' ? '🟢' : tx.type === 'sell' ? '🔴' : tx.type === 'whale' ? '🐋' : tx.type === 'rug' ? '⚠️' : '🎯'}
          </span>
          <span className="text-gray-400 truncate">{tx.wallet}.sol</span>
          <span className={tx.type === 'buy' ? 'text-green-400' : tx.type === 'sell' ? 'text-red-400' : 'text-yellow-400'}>
            {tx.type === 'buy' ? 'COMPRÓ' : tx.type === 'sell' ? 'VENDIÓ' : 'WHALE'}
          </span>
          <span className="text-gray-300">{(tx.amount / 1000000).toFixed(1)}M</span>
        </div>
      ))}
    </div>
  )
}
