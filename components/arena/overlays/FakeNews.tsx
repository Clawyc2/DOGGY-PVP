'use client'

interface FakeNewsProps {
  active: boolean
  news: { title: string; body: string } | null
  onClose: () => void
}

export default function FakeNews({ active, news, onClose }: FakeNewsProps) {
  if (!active || !news) return null

  return (
    <div className="absolute inset-0 z-50 bg-deep/95 flex items-center justify-center p-4 pointer-events-auto">
      <div className="bg-panel border-2 border-yellow-500 rounded-lg max-w-md w-full p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">📰</span>
          <span className="font-head text-xl text-yellow-500 animate-glitch">BREAKING NEWS</span>
        </div>
        <h2 className="font-mono text-lg text-yellow-400 mb-3">{news.title}</h2>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">{news.body}</p>
        <button
          onClick={onClose}
          className="w-full py-2 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded transition-colors"
        >
          CERRAR
        </button>
      </div>
    </div>
  )
}
