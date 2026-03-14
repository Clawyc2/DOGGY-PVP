'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function WaitingPage() {
  const router = useRouter()
  const [betAmount] = useState(() =>
    typeof window !== 'undefined' ? sessionStorage.getItem('betAmount') || '5000' : '5000'
  )
  const [rivalConnected, setRivalConnected] = useState(false)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [expiry, setExpiry] = useState(300)
  const [copied, setCopied] = useState(false)
  const fakeLink = 'doggydeathmatch.fun/sala/x9k2m4p7'

  // Simula rival entrando a los 3-6 segundos
  useEffect(() => {
    const t = setTimeout(() => {
      setRivalConnected(true)
      setCountdown(3)
    }, 3000 + Math.random() * 3000)
    return () => clearTimeout(t)
  }, [])

  // Countdown 3-2-1 → arena
  useEffect(() => {
    if (countdown === null) return
    if (countdown === 0) { router.push('/arena'); return }
    const t = setTimeout(() => setCountdown(c => (c ?? 1) - 1), 1000)
    return () => clearTimeout(t)
  }, [countdown, router])

  // Timer expiración
  useEffect(() => {
    const t = setInterval(() => setExpiry(e => Math.max(0, e - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  const copyLink = () => {
    navigator.clipboard.writeText(`https://${fakeLink}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const mins = String(Math.floor(expiry / 60)).padStart(2, '0')
  const secs = String(expiry % 60).padStart(2, '0')

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => router.push('/')} className="font-mono text-xs text-dim hover:text-muted transition-colors">
            ← volver
          </button>
          <span className="font-head text-nyellow text-sm tracking-wider">DOGGY DEATHMATCH</span>
          <div className="w-16" />
        </div>

        {/* Título */}
        <div className="text-center mb-6">
          <h2 className="font-head text-2xl text-white">SALA CREADA</h2>
          <p className="font-mono text-dim text-xs mt-1">
            Apuesta: <span className="text-nyellow">{parseInt(betAmount).toLocaleString()} DOGGY</span>
          </p>
        </div>

        {/* Player slots */}
        <div className="bg-deep border border-npurple/20 rounded-xl overflow-hidden">
          {/* Tú */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-npurple/10">
            <div>
              <p className="font-mono text-[9px] text-dim tracking-widest uppercase mb-0.5">TÚ</p>
              <p className="font-mono text-sm text-white">degen...sol</p>
            </div>
            <div className="flex items-center gap-1.5 bg-ngreen/10 border border-ngreen/30 rounded-full px-2.5 py-1">
              <div className="w-1.5 h-1.5 rounded-full bg-ngreen" />
              <span className="font-mono text-[10px] text-ngreen">LISTO</span>
            </div>
          </div>
          {/* Rival */}
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="font-mono text-[9px] text-dim tracking-widest uppercase mb-0.5">RIVAL</p>
              <p className={`font-mono text-sm ${rivalConnected ? 'text-white' : 'text-dim'}`}>
                {rivalConnected ? 'paperhands...sol' : 'esperando...'}
              </p>
            </div>
            {rivalConnected ? (
              <div className="flex items-center gap-1.5 bg-ngreen/10 border border-ngreen/30 rounded-full px-2.5 py-1">
                <div className="w-1.5 h-1.5 rounded-full bg-ngreen" />
                <span className="font-mono text-[10px] text-ngreen">LISTO</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 bg-surface border border-npurple/20 rounded-full px-2.5 py-1">
                <div className="w-1.5 h-1.5 rounded-full bg-dim animate-blink" />
                <span className="font-mono text-[10px] text-dim">VACÍO</span>
              </div>
            )}
          </div>
        </div>

        {/* Countdown inicio */}
        {countdown !== null && (
          <div className="text-center py-4 animate-slidein">
            <p className="font-mono text-dim text-xs mb-1">¡RIVAL CONECTADO! Iniciando en</p>
            <p className="font-head text-6xl text-nyellow">{countdown}</p>
          </div>
        )}

        {/* Compartir link */}
        {!rivalConnected && (
          <div>
            <p className="font-mono text-dim text-[10px] tracking-widest uppercase mb-2">
              ◆ Comparte el link
            </p>
            <div className="flex gap-2">
              <div className="flex-1 bg-surface border border-nyellow/20 rounded-lg px-3 py-2.5 font-mono text-xs text-muted truncate">
                {fakeLink}
              </div>
              <button
                onClick={copyLink}
                className={`px-4 py-2.5 rounded-lg border font-mono text-xs transition-all whitespace-nowrap ${
                  copied
                    ? 'bg-ngreen/15 border-ngreen/40 text-ngreen'
                    : 'bg-surface border-npurple/30 text-muted hover:border-npurple/60'
                }`}
              >
                {copied ? 'COPIADO ✓' : 'COPY'}
              </button>
            </div>
          </div>
        )}

        {/* Expiry timer */}
        {!rivalConnected && (
          <div className="text-center">
            <p className="font-mono text-[10px] text-dim">
              Sala expira en{' '}
              <span className={expiry < 60 ? 'text-nred animate-blink' : 'text-muted'}>
                {mins}:{secs}
              </span>
            </p>
          </div>
        )}

        {/* Cancelar */}
        {!rivalConnected && (
          <button
            onClick={() => router.push('/')}
            className="w-full py-2.5 border border-nred/20 rounded-lg font-mono text-xs text-nred/50 hover:text-nred hover:border-nred/40 transition-all"
          >
            CANCELAR SALA
          </button>
        )}
      </div>
    </div>
  )
}
