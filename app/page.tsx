'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const TICKER_ITEMS = [
  '💀 whale69420 RUGGEÓ a paperhands · +9,000 DOGGY · 2m',
  '🏆 degen_mx GANÓ contra hodlord · +4,500 DOGGY · 5m',
  '💀 cryptomami RUGGEÓ a notabot · +18,000 DOGGY · 8m',
  '🏆 diamond_pete GANÓ contra jeet · +1,800 DOGGY · 12m',
  '💀 SBF_fan RUGGEÓ a SEC_agent · +9,000 DOGGY · 15m',
]

export default function LobbyPage() {
  const router = useRouter()
  const [bet, setBet] = useState<number>(5000)
  const [custom, setCustom] = useState('')
  const [showCustom, setShowCustom] = useState(false)
  const [joinLink, setJoinLink] = useState('')
  const [loading, setLoading] = useState(false)

  const finalBet = showCustom ? (parseInt(custom) || 0) : bet

  const handleCreate = () => {
    if (!finalBet || finalBet < 100) return
    setLoading(true)
    sessionStorage.setItem('betAmount', String(finalBet))
    setTimeout(() => router.push('/waiting'), 700)
  }

  return (
    <div className="min-h-screen bg-void flex flex-col overflow-hidden">

      {/* Gradiente de fondo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-purple/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-0 w-64 h-64 bg-yellow/3 rounded-full blur-[80px]" />
      </div>

      {/* Contenido principal */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-4 gap-8">

        {/* Logo */}
        <div className="text-center">
          <h1 className="font-head text-[52px] leading-none tracking-wide animate-glitch">
            <span className="text-yellow">DOGGY</span><br />
            <span className="text-white">DEATHMATCH</span>
          </h1>
          <p className="font-mono text-muted text-[11px] tracking-[5px] uppercase mt-3">
            solo un degen sobrevive
          </p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="h-px w-12 bg-white/5" />
            <div className="w-1 h-1 rounded-full bg-purple animate-blink" />
            <div className="h-px w-12 bg-white/5" />
          </div>
        </div>

        {/* Card */}
        <div className="w-full max-w-[360px] bg-panel rounded-2xl border border-white/5 p-5 space-y-4">

          <p className="font-mono text-muted text-[10px] tracking-[3px] uppercase">
            ◆ selecciona tu apuesta
          </p>

          {/* Chips */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { v: 1000, l: '1K', s: 'MICRO' },
              { v: 5000, l: '5K', s: 'NORMAL' },
              { v: 10000, l: '10K', s: 'FULL' },
            ].map(({ v, l, s }) => (
              <button key={v}
                onClick={() => { setBet(v); setShowCustom(false) }}
                className={`flex flex-col items-center py-3 rounded-xl border transition-all duration-150
                  ${!showCustom && bet === v
                    ? 'border-yellow/60 bg-yellow/8 text-yellow shadow-[inset_0_0_12px_rgba(251,191,36,0.06)]'
                    : 'border-white/5 bg-card text-muted hover:border-white/10 hover:text-sub'
                  }`}>
                <span className="font-head text-base">{l}</span>
                <span className="font-mono text-[9px] mt-0.5 opacity-60 tracking-wider">{s}</span>
              </button>
            ))}
          </div>

          {/* Custom */}
          <button
            onClick={() => setShowCustom(true)}
            className={`w-full py-2.5 rounded-xl border font-mono text-xs tracking-[2px] uppercase transition-all
              ${showCustom
                ? 'border-cyan/40 bg-cyan/5 text-cyan'
                : 'border-white/5 bg-card text-muted hover:border-white/10'
              }`}>
            CUSTOM
          </button>

          {showCustom && (
            <div className="animate-fade-in">
              <input
                type="number"
                inputMode="numeric"
                placeholder="cantidad en DOGGY (mín. 100)"
                value={custom}
                onChange={e => setCustom(e.target.value)}
                className="w-full bg-card border border-white/8 rounded-xl px-4 py-3
                  font-mono text-white placeholder-muted text-sm
                  focus:border-yellow/30 transition-colors"
              />
            </div>
          )}

          {/* Crear sala */}
          <button
            onClick={handleCreate}
            disabled={!finalBet || finalBet < 100 || loading}
            className="w-full py-4 rounded-xl font-head text-base tracking-widest
              bg-yellow text-void
              disabled:opacity-20 disabled:cursor-not-allowed
              hover:brightness-110 active:scale-[0.98]
              transition-all duration-150
              shadow-[0_4px_24px_rgba(251,191,36,0.15)]">
            {loading ? 'CREANDO...' : 'CREAR SALA →'}
          </button>

          {/* Divisor */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-white/5" />
            <span className="font-mono text-muted text-[10px]">o</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          {/* Unirse */}
          <div className="space-y-2">
            <input
              type="text"
              placeholder="pega el link de la sala aquí..."
              value={joinLink}
              onChange={e => setJoinLink(e.target.value)}
              className="w-full bg-card border border-white/5 rounded-xl px-4 py-3
                font-mono text-sm text-white placeholder-muted
                focus:border-purple/30 transition-colors"
            />
            <button
              onClick={() => joinLink.trim() && router.push('/arena')}
              disabled={!joinLink.trim()}
              className="w-full py-3 rounded-xl border border-purple/30 bg-purple/8
                font-head text-sm text-purple tracking-widest
                disabled:opacity-20 disabled:cursor-not-allowed
                hover:bg-purple/15 active:scale-[0.98] transition-all">
              UNIRSE
            </button>
          </div>
        </div>
      </div>

      {/* Ticker bottom */}
      <div className="relative flex-shrink-0 border-t border-white/5 bg-panel/50 py-2 overflow-hidden">
        <div className="flex gap-16 animate-marquee whitespace-nowrap w-max">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="font-mono text-[10px] text-muted flex-shrink-0">
              {item}
            </span>
          ))}
        </div>
      </div>

    </div>
  )
}
