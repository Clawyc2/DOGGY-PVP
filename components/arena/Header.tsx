'use client'

export default function Header() {
  return (
    <header className="h-12 bg-deep border-b border-purple/20 flex items-center justify-between px-4">
      {/* Logo + Token */}
      <div className="flex items-center gap-3">
        <span className="font-head text-xl text-purple-400">🐕 DOGGY DEATHMATCH</span>
        <span className="text-lg">$RUGCAT 🐱</span>
      </div>
      
      {/* Precio central */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-xs text-gray-500">PRICE</div>
          <div className="font-mono text-green-400 text-lg">$0.0000420</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500">24h%</div>
          <div className="font-mono text-green-400">+42.0%</div>
        </div>
      </div>
      
      {/* Timer */}
      <div className="flex items-center gap-2">
        <span className="text-gray-500 text-sm">⏱️</span>
        <span className="font-mono text-xl text-yellow-400">4:32</span>
      </div>
    </header>
  )
}
