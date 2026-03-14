'use client'

export function WhaleAlert() {
  return (
    <div className="absolute bottom-4 left-4 right-4 bg-yellow/900/20 border-l border-yellow-500 p-2 rounded animate-slide-up">
      <span className="text-yellow text-sm">🐋 WHALE ALERT</span>
      <p className="font-mono text-xs text-gray-400">Fake whale bought 500M $TOKEN</p>
    </div>
  )
}
