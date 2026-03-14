'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const RECENT_MATCHES = [
  'whale69420 RUGGEÓ a paperhands · +9,000 DOGGY · 2m ago',
  'degen_mx GANÓ contra hodlord · +4,500 DOGGY · 5m ago',
  'cryptomami RUGGEÓ a notabot · +18,000 DOGGY · 8m ago',
  'diamond_pete GANÓ contra jeet · +1,800 DOGGY · 12m ago',
  'SBF_fan RUGGEÓ a SEC_agent · +9,000 DOGGY · 15m ago',
]

export default function LobbyPage() {
  const router = useRouter()
  const [selected, setSelected] = useState<number | null>(5000)
  const [custom, setCustom] = useState('')
  const [joinLink, setJoinLink] = useState('')
  const [creating, setCreating] = useState(false)

  const finalBet = selected === -1 ? parseInt(custom) || 0 : selected

  const handleCreate = () => {
    if (!finalBet || finalBet < 100) return
    setCreating(true)
    sessionStorage.setItem('betAmount', String(finalBet))
    setTimeout(() => router.push('/waiting'), 800)
  }

  const handleJoin = () => {
    if (!joinLink.trim()) return
    router.push('/arena')
  }

  return (
    <div className="relative min-h-screen bg-void flex flex-col items-center justify-center overflow-hidden px-4">

      {/* Fondo con gradientes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-npurple/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-nyellow/3 rounded-full blur-3xl" />
        {/* Grid lines sutiles */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: 'linear-gradient(rgba(124,77,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,77,255,1) 1px, transparent 1px)', backgroundSize: '40px 40px'}}
        />
      </div>

      {/* LOGO */}
      <div className="relative z-10 text-center mb-8">
        <div className="animate-glitch inline-block">
          <h1 className="font-head text-5xl md:text-7xl tracking-wider leading-none">
            <span className="text-nyellow">DOGGY</span>
            <br />
            <span className="text-white">DEATHMATCH</span>
          </h1>
        </div>
        <p className="font-mono text-dim text-xs tracking-[4px] uppercase mt-3">
          Solo un degen sobrevive
        </p>
        {/* Línea decorativa */}
        <div className="flex items-center gap-2 mt-4 justify-center">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-npurple/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-npurple animate-blink" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-npurple/50" />
        </div>
      </div>

      {/* CARD PRINCIPAL */}
      <div className="relative z-10 w-full max-w-sm">
        <div className="bg-deep border border-npurple/20 rounded-xl p-5 backdrop-blur-sm">

          {/* Título del card */}
          <p className="font-mono text-dim text-[10px] tracking-[3px] uppercase mb-4">
            ◆ Selecciona tu apuesta
          </p>

          {/* Chips de apuesta */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { amount: 1000, label: 'MICRO' },
              { amount: 5000, label: 'NORMAL' },
              { amount: 10000, label: 'FULL' },
            ].map(({ amount, label }) => (
              <button
                key={amount}
                onClick={() => setSelected(amount)}
                className={`
                  flex flex-col items-center py-3 rounded-lg border font-mono transition-all duration-150
                  ${selected === amount
                    ? 'border-nyellow bg-nyellow/10 text-nyellow shadow-[0_0_12px_rgba(255,214,0,0.15)]'
                    : 'border-npurple/20 bg-surface text-muted hover:border-npurple/40 hover:text-white'
                  }
                `}
              >
                <span className="text-sm font-bold leading-none">
                  {amount >= 1000 ? `${amount/1000}K` : amount}
                </span>
                <span className="text-[9px] mt-1 tracking-wider opacity-70">{label}</span>
              </button>
            ))}
          </div>

          {/* CUSTOM */}
          <button
            onClick={() => setSelected(-1)}
            className={`
              w-full py-2.5 rounded-lg border font-mono text-xs tracking-widest transition-all duration-150 mb-3
              ${selected === -1
                ? 'border-ncyan/50 bg-ncyan/8 text-ncyan'
                : 'border-npurple/20 bg-surface text-muted hover:border-npurple/40'
              }
            `}
          >
            CUSTOM
          </button>

          {/* Input custom */}
          {selected === -1 && (
            <div className="mb-3 animate-slidein">
              <input
                type="number"
                min="100"
                placeholder="mínimo 100 DOGGY"
                value={custom}
                onChange={e => setCustom(e.target.value)}
                className="w-full bg-surface border border-npurple/30 rounded-lg px-3 py-2.5 font-mono text-sm text-white placeholder-dim focus:outline-none focus:border-nyellow/50 transition-colors"
              />
            </div>
          )}

          {/* CREAR SALA */}
          <button
            onClick={handleCreate}
            disabled={!finalBet || finalBet < 100 || creating}
            className="
              w-full py-3.5 rounded-lg font-head text-sm tracking-widest
              bg-nyellow text-void
              disabled:opacity-30 disabled:cursor-not-allowed
              hover:bg-yellow-300 active:scale-[0.98]
              transition-all duration-150
              shadow-[0_0_20px_rgba(255,214,0,0.2)]
              mb-4
            "
          >
            {creating ? 'GENERANDO SALA...' : 'CREAR SALA →'}
          </button>

          {/* Divisor */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-npurple/15" />
            <span className="font-mono text-dim text-[10px]">o</span>
            <div className="flex-1 h-px bg-npurple/15" />
          </div>

          {/* Join input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="pega link de sala..."
              value={joinLink}
              onChange={e => setJoinLink(e.target.value)}
              className="flex-1 bg-surface border border-npurple/20 rounded-lg px-3 py-2.5 font-mono text-xs text-white placeholder-dim focus:outline-none focus:border-npurple/50 transition-colors min-w-0"
            />
            <button
              onClick={handleJoin}
              disabled={!joinLink.trim()}
              className="px-4 py-2.5 bg-npurple/20 border border-npurple/40 rounded-lg font-mono text-xs text-npurple disabled:opacity-25 hover:bg-npurple/30 transition-all whitespace-nowrap"
            >
              UNIRSE
            </button>
          </div>
        </div>
      </div>

      {/* TICKER de partidas recientes */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-npurple/10 bg-deep/80 backdrop-blur-sm overflow-hidden py-2">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...RECENT_MATCHES, ...RECENT_MATCHES].map((m, i) => (
            <span key={i} className="font-mono text-[10px] text-dim flex-shrink-0">
              <span className="text-ngreen">●</span> {m}
            </span>
          ))}
        </div>
      </div>

    </div>
  )
}
