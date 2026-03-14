'use client'

import type { PanicMessage } from '@/types/game'

interface PanicRoomProps {
  messages: PanicMessage[]
}

export default function PanicRoom({ messages }: PanicRoomProps) {
  return (
    <div className="flex-1 bg-deep overflow-y-auto p-2 space-y-1">
      <div className="text-xs text-gray-500 font-mono mb-2 sticky top-0 bg-deep">SALA DE PÁNICO</div>
      
      {messages.map((msg) => (
        <div key={msg.id} className="text-xs animate-slide-up">
          <span style={{ color: msg.userColor }} className="font-mono">{msg.user}:</span>{' '}
          <span className="text-gray-300">{msg.text}</span>
        </div>
      ))}
    </div>
  )
}
