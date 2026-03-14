'use client'

interface HeaderProps {
  tokenName: string
  tokenEmoji: string
  currentPrice: number
  timer: string
}

export default function Header({ tokenName, tokenEmoji, currentPrice, timer }: HeaderProps) {
  const priceColor = currentPrice > 0 ? 'text-green-400' : currentPrice < 0 ? 'text-red-400' : 'text-gray-400'
  
  return (
    <header className="h-12 bg-deep border-b border-purple/20 flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <span className="font-head text-xl text-purple-400">🐕 DOGGY DEATHMATCH</span>
        <span className="text-lg">{tokenEmoji} {tokenName}</span>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-xs text-gray-500">PRICE</div>
          <div className={`font-mono text-lg ${priceColor}`}>${currentPrice.toFixed(6)}</div>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-gray-500 text-sm">⏱️</span>
        <span className="font-mono text-xl text-yellow-400">{timer}</span>
      </div>
    </header>
  )
}
