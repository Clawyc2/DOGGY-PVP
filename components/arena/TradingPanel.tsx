'use client'

export default function TradingPanel() {
  return (
    <div className="h-[72px] bg-deep border-t border-purple/20 flex items-center justify-between px-4">
      {/* Balances */}
      <div className="flex items-center gap-6 font-mono text-sm">
        <div>
          <span className="text-gray-500 text-xs">DOGGY</span>
          <div className="text-green-400">10,000</div>
        </div>
        <div>
          <span className="text-gray-500 text-xs">TOKENS</span>
          <div className="text-cyan">238,095,238</div>
        </div>
        <div>
          <span className="text-gray-500 text-xs">P&L</span>
          <div className="text-green-400">+2,500 (+25%)</div>
        </div>
      </div>
      
      {/* Size buttons */}
      <div className="flex items-center gap-2">
        {[10, 25, 50, 'MAX'].map((size) => (
          <button
            key={size.toString()}
            className="px-3 py-1 bg-surface hover:bg-hover text-xs font-mono rounded border border-purple/30 transition-colors"
          >
            {size}{typeof size === 'number' ? '%' : ''}
          </button>
        ))}
      </div>
      
      {/* BUY/SELL buttons */}
      <div className="flex items-center gap-3">
        <button className="px-6 py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded transition-colors">
          BUY
        </button>
        <button className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded transition-colors">
          SELL
        </button>
      </div>
    </div>
  )
}
