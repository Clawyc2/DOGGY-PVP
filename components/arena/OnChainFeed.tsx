'use client'

export default function OnChainFeed() {
  return (
    <div className="flex-1 bg-panel border-b border-purple/20 overflow-y-auto p-2 space-y-1">
      <div className="text-xs text-gray-500 font-mono mb-2">ON-CHAIN FEED</div>
      
      {/* Placeholder transactions */}
      {[
        { type: 'buy', wallet: 'whale69420', amount: '4.2M', time: '2s' },
        { type: 'sell', wallet: 'paperhands1337', amount: '1.3M', time: '4s' },
        { type: 'whale', wallet: 'megawhale88', amount: '50M', time: '6s' },
      ].map((tx, i) => (
        <div key={i} className="flex items-center gap-2 text-xs font-mono animate-slide-right" style={{ animationDelay: `${i * 100}ms` }}>
          <span>{tx.type === 'buy' ? '🟢' : tx.type === 'sell' ? '🔴' : '🐋'}</span>
          <span className="text-gray-400">{tx.wallet}.sol</span>
          <span className={tx.type === 'buy' ? 'text-green-400' : tx.type === 'sell' ? 'text-red-400' : 'text-yellow-400'}>
            {tx.type === 'buy' ? 'COMPRÓ' : tx.type === 'sell' ? 'VENDIÓ' : 'WHALE COMPRÓ'}
          </span>
          <span className="text-gray-300">{tx.amount}</span>
          <span className="text-gray-600 ml-auto">{tx.time}</span>
        </div>
      ))}
    </div>
  )
}
