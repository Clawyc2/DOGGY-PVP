'use client'

export default function PanicRoom() {
  return (
    <div className="flex-1 bg-deep overflow-y-auto p-2 space-y-1">
      <div className="text-xs text-gray-500 font-mono mb-2">SALA DE PÁNICO</div>
      
      {/* Placeholder messages */}
      {[
        { user: 'hodlordmexas', color: '#7c4dff', text: 'LFG HERMANO ESTO VA A 1000X 🚀🚀🚀' },
        { user: 'wen_lambo_ser', color: '#00e5ff', text: 'cuándo lambo ser??? es seria pregunta' },
        { user: 'cryptomami69', color: '#ff6eb4', text: 'compré en el tope 😭' },
      ].map((msg, i) => (
        <div key={i} className="text-xs animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
          <span style={{ color: msg.color }} className="font-mono">{msg.user}:</span>{' '}
          <span className="text-gray-300">{msg.text}</span>
        </div>
      ))}
    </div>
  )
}
