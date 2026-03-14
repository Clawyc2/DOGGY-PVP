'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

// ─── TIPOS ────────────────────────────────────────────────────────────────────

interface Candle {
  open: number; high: number; low: number; close: number; time: number
}

interface TweetMsg { id: string; handle: string; avatar: string; verified: boolean; text: string; time: number }
interface TxMsg { id: string; type: 'buy'|'sell'|'whale'|'rug'; wallet: string; amount: string; time: number }
interface PanicMsg { id: string; user: string; color: string; text: string; time: number }

interface GameState {
  running: boolean
  over: boolean
  winner: 'player' | 'rival' | null
  price: number
  priceDir: 'up' | 'down' | 'neutral'
  timeLeft: number
  betAmount: number
  tokenName: string
  playerDoggy: number
  playerTokens: number
  playerPnl: number
  rivalTotal: number
  rivalLiquidated: boolean
  tradeSize: number
}

// ─── CONSTANTES ────────────────────────────────────────────────────────────────

const TOKENS = [
  { name: '$RUGCAT', emoji: '🐱' },
  { name: '$WOOF', emoji: '🐶' },
  { name: '$TROMPAS', emoji: '🇺🇸' },
  { name: '$NGMI', emoji: '💀' },
  { name: '$WAGMI', emoji: '🚀' },
]

const TWEET_ACCOUNTS = [
  { handle: '@DonaldTrompas', avatar: '🇺🇸', verified: true },
  { handle: '@ElonMuskrat', avatar: '🐀', verified: true },
  { handle: '@CZ_Binancio', avatar: '👁️', verified: false },
  { handle: '@SBF_Libre', avatar: '⛓️', verified: false },
  { handle: '@anonymous_rug', avatar: '🚩', verified: false },
  { handle: '@ClaudeSheinbaum', avatar: '🇲🇽', verified: true },
]

const TWEETS_PUMP = [
  'ESTO VA A 1000X, YO LO DIJE 🚀🚀',
  'no es consejo financiero pero... 👀 compren',
  'mi perro tiene $TOKEN y sabe más que los analistas',
  'pump confirmado. fuentes: confía en mí 🔥',
  'los que vendieron LLOREN 😭💎',
]
const TWEETS_DUMP = [
  'dev wallet moviéndose... 🚩🚩🚩',
  'desde mi celda veo el chart caer 😂',
  'esto ERA predecible. los KOLs sabían 👁️',
  'RUG INCOMING. no digan que no avisé',
  'ya perdí todo pero igual hodleo 💎',
]
const TWEETS_NEUTRAL = [
  'consolidando antes del moon 🤫',
  'acumulación institucional silenciosa 👀',
  'cuándo lambo ser??? es seria pregunta',
  'gm a todos excepto a los que vendieron ayer',
]

const PANIC_USERS = [
  { name: 'hodlordmexas', color: '#7c4dff' },
  { name: 'wen_lambo_ser', color: '#00e5ff' },
  { name: 'cryptomami69', color: '#ff6eb4' },
  { name: 'diamondhandz', color: '#ffd600' },
  { name: 'anonymous_rug', color: '#ff1744' },
  { name: 'paperhands_pete', color: '#ff6d00' },
]
const PANIC_PUMP = ['LFG HERMANO 1000X 🚀🚀🚀','comprando más en cada vela verde','llamando a mi mamá para que compre 😂']
const PANIC_DUMP = ['es solo un retroceso, hodl 💎','buy the dip gente','acumulación institucional 👀']
const PANIC_RUG = ['HELP. HELP. HELP.','vendo todo adiós familia 😭','mi esposa me va a matar','bro voy a trabajar de uber']
const PANIC_NEUTRAL= ['¿qué está pasando?','los KOLs callados... 🚩','alguien tiene el tg del dev?']

const WALLETS = ['whale69420','paperhands','iamdegen','rugmaster','smartmoney','sniper420','jeet99','hodlgang']

const POWERUPS = [
  { id: 'fakenews', emoji: '📰', name: 'Fake Alpha', cost: 500 },
  { id: 'blackout', emoji: '🌑', name: 'Lights Out', cost: 300 },
  { id: 'chartflip', emoji: '📊', name: 'Chart Flip', cost: 400 },
  { id: 'fakewhale', emoji: '🐋', name: 'Fake Whale', cost: 250 },
  { id: 'timewarp', emoji: '⏱️', name: 'Time Warp', cost: 600 },
  { id: 'rugsignal', emoji: '🔮', name: 'Rug Signal', cost: 350 },
]

// ─── PRECIO ENGINE ─────────────────────────────────────────────────────────────

function nextPrice(current: number): { price: number; event: 'rug'|'pump'|'dump'|'normal' } {
  const r = Math.random()
  let mult: number
  let event: 'rug'|'pump'|'dump'|'normal' = 'normal'

  if (r < 0.03) { mult = 1 - (0.30 + Math.random() * 0.30); event = 'rug' }
  else if (r < 0.10) { mult = 1 - (0.10 + Math.random() * 0.20); event = 'dump' }
  else if (r < 0.20) { mult = 1 + (0.20 + Math.random() * 0.20); event = 'pump' }
  else if (r < 0.40) { mult = 1 + (0.05 + Math.random() * 0.15); event = 'pump' }
  else { mult = 1 + (Math.random() - 0.5) * 0.08; event = 'normal'}

  return { price: Math.max(current * mult, 0.0000001), event }
}

function buildCandle(open: number, close: number): Candle {
  return {
    open,
    close,
    high: Math.max(open, close) * (1 + Math.random() * 0.012),
    low: Math.min(open, close) * (1 - Math.random() * 0.012),
    time: Date.now(),
  }
}

function fmtPrice(p: number): string {
  if (p < 0.0001) return p.toFixed(8)
  if (p < 0.001) return p.toFixed(6)
  if (p < 0.1) return p.toFixed(4)
  return p.toFixed(2)
}

function fmtNum(n: number): string {
  if (n >= 1e9) return (n/1e9).toFixed(1)+'B'
  if (n >= 1e6) return (n/1e6).toFixed(1)+'M'
  if (n >= 1e3) return (n/1e3).toFixed(0)+'K'
  return n.toFixed(0)
}

// ─── CHART CANVAS (velas fake con Canvas API) ──────────────────────────────────

function drawChart(
  canvas: HTMLCanvasElement,
  candles: Candle[],
  currentPrice: number,
  flipped: boolean
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const W = canvas.width
  const H = canvas.height
  ctx.clearRect(0, 0, W, H)

  // Fondo
  ctx.fillStyle = '#07070f'
  ctx.fillRect(0, 0, W, H)

  if (candles.length < 2) return

  const visible = candles.slice(-80)
  const prices = visible.flatMap(c => [c.high, c.low])
  let minP = Math.min(...prices)
  let maxP = Math.max(...prices)
  const pad = (maxP - minP) * 0.1
  minP -= pad; maxP += pad
  if (minP === maxP) { minP *= 0.99; maxP *= 1.01 }

  const padLeft = 8
  const padRight = 52
  const padTop = 12
  const padBottom = 20
  const chartW = W - padLeft - padRight
  const chartH = H - padTop - padBottom

  const toX = (i: number) => padLeft + (i / (visible.length - 1)) * chartW
  const toY = (p: number) => {
    const frac = (p - minP) / (maxP - minP)
    const y = padTop + (1 - frac) * chartH
    return flipped ? H - y : y
  }

  // Grid horizontal
  const gridLines = 5
  ctx.strokeStyle = 'rgba(124,77,255,0.06)'
  ctx.lineWidth = 1
  for (let i = 0; i <= gridLines; i++) {
    const y = padTop + (i / gridLines) * chartH
    const yy = flipped ? H - y : y
    ctx.beginPath(); ctx.moveTo(padLeft, yy); ctx.lineTo(W - padRight, yy); ctx.stroke()
    // Label precio
    const price = maxP - (i / gridLines) * (maxP - minP)
    ctx.fillStyle = 'rgba(136,136,187,0.6)'
    ctx.font = '9px Share Tech Mono, monospace'
    ctx.textAlign = 'left'
    ctx.fillText(fmtPrice(price), W - padRight + 4, yy + 3)
  }

  // Velas
  const candleW = Math.max(2, (chartW / visible.length) * 0.7)

  visible.forEach((c, i) => {
    const x = toX(i)
    const yO = toY(c.open)
    const yC = toY(c.close)
    const yH = toY(c.high)
    const yL = toY(c.low)

    const isGreen = c.close >= c.open
    const color = isGreen ? '#00e676' : '#ff1744'

    // Mecha
    ctx.strokeStyle = color
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(x, yH)
    ctx.lineTo(x, yL)
    ctx.stroke()

    // Cuerpo
    ctx.fillStyle = color
    const bodyTop = Math.min(yO, yC)
    const bodyH = Math.max(Math.abs(yC - yO), 1)
    ctx.fillRect(x - candleW / 2, bodyTop, candleW, bodyH)
  })

  // Línea de precio actual
  const lastY = toY(currentPrice)
  ctx.strokeStyle = 'rgba(255,214,0,0.6)'
  ctx.lineWidth = 1
  ctx.setLineDash([4, 4])
  ctx.beginPath()
  ctx.moveTo(padLeft, lastY)
  ctx.lineTo(W - padRight, lastY)
  ctx.stroke()
  ctx.setLineDash([])

  // Label precio actual
  ctx.fillStyle = '#ffd600'
  ctx.font = 'bold 10px Share Tech Mono, monospace'
  ctx.textAlign = 'left'
  ctx.fillText(fmtPrice(currentPrice), W - padRight + 4, lastY + 3)

  // Watermark
  ctx.fillStyle = 'rgba(124,77,255,0.04)'
  ctx.font = 'bold 32px Russo One, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('DOGGY DM', W / 2, H / 2 + 12)
}

// ─── COMPONENTE PRINCIPAL ──────────────────────────────────────────────────────

export default function ArenaPage() {
  const router = useRouter()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const candlesRef = useRef<Candle[]>([])

  const [gs, setGs] = useState<GameState>({
    running: false, over: false, winner: null,
    price: 0.001337, priceDir: 'neutral',
    timeLeft: 300,
    betAmount: 10000,
    tokenName: '$RUGCAT',
    playerDoggy: 10000, playerTokens: 0, playerPnl: 0,
    rivalTotal: 10000, rivalLiquidated: false,
    tradeSize: 25,
  })

  const [tweets, setTweets] = useState<TweetMsg[]>([])
  const [txns, setTxns] = useState<TxMsg[]>([])
  const [panics, setPanics] = useState<PanicMsg[]>([])
  const [chartFlipped, setChartFlipped] = useState(false)
  const [blackout, setBlackout] = useState(false)
  const [blackoutSecs, setBlackoutSecs] = useState(0)
  const [rugAlert, setRugAlert] = useState(false)
  const [usedPowerups, setUsedPowerups] = useState<Set<string>>(new Set())
  const [pnlFlash, setPnlFlash] = useState<'up'|'down'|null>(null)
  const [mobileTab, setMobileTab] = useState<'chart'|'feed'|'panic'>('chart')

  // Init
  useEffect(() => {
    const bet = parseInt(sessionStorage.getItem('betAmount') || '10000')
    const token = TOKENS[Math.floor(Math.random() * TOKENS.length)]
    const initPrice = [0.000420, 0.001337, 0.00069, 0.0042][Math.floor(Math.random()*4)]

    // Pre-generar 60 velas históricas
    const hist: Candle[] = []
    let p = initPrice
    for (let i = 0; i < 60; i++) {
      const { price: np } = nextPrice(p)
      hist.push(buildCandle(p, np))
      p = np
    }
    candlesRef.current = hist

    setGs(g => ({ ...g, betAmount: bet, tokenName: token.name, price: p,
      playerDoggy: bet, rivalTotal: bet, running: true }))
  }, [])

  // Game loop — 1 vela por segundo
  useEffect(() => {
    if (!gs.running || gs.over) return

    const interval = setInterval(() => {
      setGs(g => {
        if (g.over) return g

        // Nueva vela
        const { price: newPrice, event } = nextPrice(g.price)
        const candle = buildCandle(g.price, newPrice)
        candlesRef.current = [...candlesRef.current.slice(-150), candle]

        // Rival bot — actualiza cada 3s aprox
        let newRival = g.rivalTotal
        if (Math.random() < 0.33) {
          const change = (Math.random() - 0.48) * 0.06
          newRival = Math.max(g.betAmount * 0.05, g.rivalTotal * (1 + change))
        }

        // Recalcular P&L del jugador
        const totalValue = g.playerDoggy + g.playerTokens * newPrice
        const newPnl = totalValue - g.betAmount
        if (newPnl !== g.playerPnl) {
          setPnlFlash(newPnl > g.playerPnl ? 'up' : 'down')
          setTimeout(() => setPnlFlash(null), 400)
        }

        // Timer
        const newTime = g.timeLeft - 1

        // Feeds narrativos según evento
        spawnNarrative(event, g.tokenName, newPrice)

        // Verificar fin
        if (totalValue <= g.betAmount * 0.10) {
          return { ...g, price: newPrice, playerPnl: newPnl, over: true, winner: 'rival',
            timeLeft: newTime, rivalTotal: newRival, priceDir: newPrice > g.price ? 'up' : 'down' }
        }
        if (newRival <= g.betAmount * 0.10) {
          return { ...g, price: newPrice, playerPnl: newPnl, over: true, winner: 'player',
            timeLeft: newTime, rivalTotal: newRival, rivalLiquidated: true,
            priceDir: newPrice > g.price ? 'up' : 'down' }
        }
        if (newTime <= 0) {
          const winner = totalValue >= newRival ? 'player' : 'rival'
          return { ...g, price: newPrice, playerPnl: newPnl, over: true, winner,
            timeLeft: 0, rivalTotal: newRival }
        }

        return {
          ...g, price: newPrice, playerPnl: newPnl,
          timeLeft: newTime, rivalTotal: newRival,
          priceDir: newPrice > g.price ? 'up' : 'down',
        }
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [gs.running, gs.over])

  // Spawn feeds
  const spawnNarrative = useCallback((event: string, tokenName: string, price: number) => {
    // Tweet
    if (Math.random() < 0.25) {
      const pool = event === 'pump' ? TWEETS_PUMP : event === 'rug' || event === 'dump' ? TWEETS_DUMP : TWEETS_NEUTRAL
      const acc = TWEET_ACCOUNTS[Math.floor(Math.random() * TWEET_ACCOUNTS.length)]
      const text = pool[Math.floor(Math.random() * pool.length)].replace('$TOKEN', tokenName)
      setTweets(t => [{
        id: Math.random().toString(36).slice(2),
        handle: acc.handle, avatar: acc.avatar, verified: acc.verified,
        text, time: Date.now(),
      }, ...t].slice(0, 20))
    }

    // On-chain tx
    if (Math.random() < 0.4) {
      const types: TxMsg['type'][] = event === 'pump' ? ['buy','whale','buy'] : event === 'rug' ? ['sell','rug','sell'] : ['buy','sell']
      const type = types[Math.floor(Math.random() * types.length)]
      const wallet = WALLETS[Math.floor(Math.random() * WALLETS.length)]
      const amt = type === 'whale' ? Math.floor(Math.random()*400e6+50e6) : Math.floor(Math.random()*5e6+10000)
      setTxns(t => [{
        id: Math.random().toString(36).slice(2),
        type, wallet: `${wallet}${Math.floor(Math.random()*999)}`,
        amount: fmtNum(amt), time: Date.now(),
      }, ...t].slice(0, 15))
    }

    // Panic message
    if (Math.random() < 0.35) {
      const pool = event === 'pump' ? PANIC_PUMP : event === 'rug' ? PANIC_RUG : event === 'dump' ? PANIC_DUMP : PANIC_NEUTRAL
      const user = PANIC_USERS[Math.floor(Math.random() * PANIC_USERS.length)]
      const text = pool[Math.floor(Math.random() * pool.length)]
      setPanics(p => [{
        id: Math.random().toString(36).slice(2),
        user: user.name, color: user.color, text, time: Date.now(),
      }, ...p].slice(0, 25))
    }
  }, [])

  // Render loop del canvas
  useEffect(() => {
    const render = () => {
      if (canvasRef.current) {
        const canvas = canvasRef.current
        const parent = canvas.parentElement
        if (parent) {
          canvas.width = parent.clientWidth
          canvas.height = parent.clientHeight
        }
        drawChart(canvas, candlesRef.current, gs.price, chartFlipped)
      }
      rafRef.current = requestAnimationFrame(render)
    }
    rafRef.current = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafRef.current)
  }, [gs.price, chartFlipped])

  // Trading
  const handleBuy = useCallback(() => {
    setGs(g => {
      if (g.playerDoggy <= 0) return g
      const spend = g.playerDoggy * (g.tradeSize / 100)
      const tokens = spend / g.price
      return { ...g, playerDoggy: g.playerDoggy - spend, playerTokens: g.playerTokens + tokens }
    })
  }, [])

  const handleSell = useCallback(() => {
    setGs(g => {
      if (g.playerTokens <= 0) return g
      const sellTokens = g.playerTokens * (g.tradeSize / 100)
      const received = sellTokens * g.price
      return { ...g, playerTokens: g.playerTokens - sellTokens, playerDoggy: g.playerDoggy + received }
    })
  }, [])

  // Powerups
  const usePowerup = useCallback((id: string, cost: number) => {
    setGs(g => {
      const total = g.playerDoggy + g.playerTokens * g.price
      if (total < cost) return g
      return { ...g, playerDoggy: Math.max(0, g.playerDoggy - cost) }
    })
    setUsedPowerups(s => new Set([...s, id]))
    if (id === 'blackout') { setBlackout(true); setBlackoutSecs(9); setTimeout(() => setBlackout(false), 9000) }
    if (id === 'chartflip') { setChartFlipped(true); setTimeout(() => setChartFlipped(false), 15000) }
    if (id === 'rugsignal') { setRugAlert(true); setTimeout(() => setRugAlert(false), 8000) }
    setTimeout(() => setUsedPowerups(s => { const n=new Set(s); n.delete(id); return n }), 40000)
  }, [])

  // Blackout countdown
  useEffect(() => {
    if (!blackout) return
    const t = setInterval(() => setBlackoutSecs(s => Math.max(0, s-1)), 1000)
    return () => clearInterval(t)
  }, [blackout])

  const mins = String(Math.floor(gs.timeLeft / 60)).padStart(2, '0')
  const secs = String(gs.timeLeft % 60).padStart(2, '0')
  const playerTotal = gs.playerDoggy + gs.playerTokens * gs.price
  const playerPct = Math.min(100, Math.max(0, (playerTotal / gs.betAmount) * 50))
  const rivalPct = Math.min(100, Math.max(0, (gs.rivalTotal / gs.betAmount) * 50))

  return (
    <div className="h-screen bg-void flex flex-col overflow-hidden select-none">

      {/* HEADER */}
      <div className="flex-shrink-0 flex items-center gap-2 px-3 h-11 bg-deep border-b border-npurple/15">
        <span className="font-head text-nyellow text-sm tracking-wider">DDM</span>
        <div className="px-2 py-0.5 bg-surface border border-nyellow/25 rounded text-nyellow font-mono text-xs">
          {gs.tokenName}
        </div>
        <div className={`font-head text-base ${gs.priceDir === 'up' ? 'text-ngreen' : gs.priceDir === 'down' ? 'text-nred' : 'text-white'}`}>
          ${fmtPrice(gs.price)}
        </div>
        <div className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${gs.priceDir === 'up' ? 'text-ngreen bg-ngreen/10' : 'text-nred bg-nred/10'}`}>
          {gs.priceDir === 'up' ? '▲' : '▼'}
        </div>
        <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 bg-surface border border-nred/30 rounded font-head text-sm text-nred">
          {mins}:{secs}
        </div>
      </div>

      {/* PLAYER BARS */}
      <div className="flex-shrink-0 flex items-center gap-3 px-3 h-8 bg-deep/80 border-b border-npurple/10">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="font-mono text-[9px] text-dim">TÚ</span>
            <span className="font-mono text-[10px] text-ngreen font-bold">{fmtNum(playerTotal)}</span>
          </div>
          <div className="h-1 bg-surface rounded-full overflow-hidden">
            <div className="h-full bg-ngreen rounded-full transition-all duration-500" style={{width:`${playerPct}%`}} />
          </div>
        </div>
        <div className="text-center flex-shrink-0">
          <div className="font-mono text-[8px] text-dim">PRIZE</div>
          <div className="font-head text-[10px] text-nyellow">{fmtNum(gs.betAmount*0.9)}</div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-end gap-1.5 mb-0.5">
            <span className="font-mono text-[10px] text-npurple font-bold">{fmtNum(gs.rivalTotal)}</span>
            <span className="font-mono text-[9px] text-dim">RIVAL</span>
          </div>
          <div className="h-1 bg-surface rounded-full overflow-hidden flex justify-end">
            <div className="h-full bg-npurple rounded-full transition-all duration-500" style={{width:`${rivalPct}%`}} />
          </div>
        </div>
      </div>

      {/* TABS MOBILE */}
      <div className="flex-shrink-0 flex md:hidden border-b border-npurple/15">
        {(['chart','feed','panic'] as const).map(tab => (
          <button key={tab} onClick={() => setMobileTab(tab)}
            className={`flex-1 py-1.5 font-mono text-[9px] tracking-widest uppercase transition-colors ${
              mobileTab === tab ? 'text-nyellow border-b-2 border-nyellow bg-nyellow/5' : 'text-dim'
            }`}>
            {tab === 'chart' ? '📈 ARENA' : tab === 'feed' ? '📰 FEED' : '💀 PÁNICO'}
          </button>
        ))}
      </div>

      {/* ÁREA CENTRAL */}
      <div className="flex flex-1 overflow-hidden min-h-0">

        {/* Feed tweets */}
        <div className={`w-[180px] flex-shrink-0 bg-panel border-r border-npurple/15 flex-col overflow-hidden ${mobileTab === 'feed' ? 'flex w-full' : 'hidden md:flex'}`}>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-deep border-b border-npurple/10 flex-shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-npurple animate-blink" />
            <span className="font-mono text-[9px] text-dim tracking-widest">CRYPTOX FEED</span>
          </div>
          <div className="flex-1 overflow-y-auto">
            {tweets.map(t => (
              <div key={t.id} className="px-2.5 py-2 border-b border-npurple/8 animate-slidein">
                <div className="flex items-center gap-1 mb-0.5">
                  <span className="text-[10px]">{t.avatar}</span>
                  <span className="font-mono text-[9px] text-npurple">{t.handle}</span>
                  {t.verified && <span className="text-nyellow text-[8px]">✓</span>}
                </div>
                <p className="font-mono text-[9px] text-white/80 leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CHART */}
        <div className={`flex-1 relative min-w-0 bg-void ${mobileTab === 'chart' ? 'flex' : 'hidden md:flex'}`}>
          <div className="absolute inset-0">
            <canvas ref={canvasRef} className="w-full h-full" />
          </div>

          {chartFlipped && (
            <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-nred/90 text-white font-mono text-[9px] px-2 py-0.5 rounded z-20">
              ⚠️ CHART FLIPPED
            </div>
          )}

          {rugAlert && (
            <div className="absolute bottom-2 left-2 right-2 bg-nred text-white font-head text-[10px] text-center py-1.5 rounded animate-blink z-30">
              🚨 RUG PULL DETECTED — VENDE AHORA
            </div>
          )}

          {blackout && (
            <div className="absolute inset-0 bg-black/95 z-40 flex flex-col items-center justify-center gap-3">
              <span className="font-head text-2xl text-nred">🌑 LIGHTS OUT</span>
              <span className="font-head text-5xl text-nred">{blackoutSecs}</span>
              <span className="font-mono text-xs text-dim">rival te cegó</span>
            </div>
          )}

          {gs.over && (
            <div className="absolute inset-0 bg-void/95 z-50 flex flex-col items-center justify-center gap-4 px-6">
              {gs.winner === 'player' ? (
                <>
                  <p className="font-head text-5xl text-ngreen animate-slidein">GG EZ 🏆</p>
                  <p className="font-mono text-muted text-sm">
                    {gs.rivalLiquidated ? 'rival fue LIQUIDADO' : 'ganaste por balance'}
                  </p>
                  <p className="font-head text-3xl text-nyellow">+{fmtNum(gs.betAmount * 0.9)} DOGGY</p>
                </>
              ) : (
                <>
                  <p className="font-head text-5xl text-nred animate-glitch">RUGGED 💀</p>
                  <p className="font-mono text-muted text-sm">fuiste liquidado</p>
                  <p className="font-head text-3xl text-nred">-{fmtNum(gs.betAmount)} DOGGY</p>
                  <p className="font-mono text-[11px] text-dim">{PANIC_RUG[Math.floor(Math.random()*PANIC_RUG.length)]}</p>
                </>
              )}
              <div className="flex gap-3 mt-2">
                <button onClick={() => router.push('/')} className="px-6 py-2.5 bg-npurple text-white font-head text-sm rounded-lg hover:bg-purple-500 transition-colors">
                  PLAY AGAIN
                </button>
                <button className="px-6 py-2.5 border border-nred/30 text-nred/50 font-head text-sm rounded-lg cursor-default">
                  CRY MORE
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Panel derecho */}
        <div className={`w-[180px] flex-shrink-0 bg-panel border-l border-npurple/15 flex-col overflow-hidden ${mobileTab === 'panic' ? 'flex w-full' : 'hidden md:flex'}`}>

          {/* On-chain feed */}
          <div className="flex flex-col h-1/2 border-b border-npurple/15 overflow-hidden">
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-deep border-b border-npurple/10 flex-shrink-0">
              <div className="w-1.5 h-1.5 rounded-full bg-ngreen animate-blink" />
              <span className="font-mono text-[9px] text-dim tracking-widest">ON-CHAIN</span>
            </div>
            <div className="flex-1 overflow-y-auto">
              {txns.map(tx => (
                <div key={tx.id} className="px-2.5 py-1.5 border-b border-npurple/8 animate-slidein">
                  <div className={`font-mono text-[9px] font-bold ${
                    tx.type === 'buy' || tx.type === 'whale' ? 'text-ngreen' : tx.type === 'rug' ? 'text-nyellow' : 'text-nred'
                  }`}>
                    {tx.type === 'buy' ? '🟢 COMPRÓ' : tx.type === 'sell' ? '🔴 VENDIÓ' : tx.type === 'whale' ? '🐋 WHALE' : '⚠️ RUG?'}
                  </div>
                  <div className="font-mono text-[8px] text-muted">{tx.wallet.slice(0,10)}...sol</div>
                  <div className="font-mono text-[9px] text-white">{tx.amount} tokens</div>
                </div>
              ))}
            </div>
          </div>

          {/* Panic room */}
          <div className="flex flex-col h-1/2 overflow-hidden">
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-deep border-b border-npurple/10 flex-shrink-0">
              <div className="w-1.5 h-1.5 rounded-full bg-nred animate-blink" />
              <span className="font-mono text-[9px] text-dim tracking-widest">SALA PÁNICO</span>
            </div>
            <div className="flex-1 overflow-y-auto">
              {panics.map(p => (
                <div key={p.id} className="px-2.5 py-1.5 border-b border-npurple/8 animate-slidein">
                  <span className="font-mono text-[9px] font-bold" style={{color: p.color}}>{p.user}</span>
                  <p className="font-mono text-[9px] text-white/75 leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* TRADING PANEL */}
      <div className="flex-shrink-0 bg-deep border-t border-npurple/20 px-3 py-2">
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex gap-3 items-baseline">
              <div>
                <span className="font-mono text-[8px] text-dim">DOGGY </span>
                <span className="font-mono text-xs text-nyellow font-bold">{fmtNum(gs.playerDoggy)}</span>
              </div>
              <div>
                <span className="font-mono text-[8px] text-dim">TOKENS </span>
                <span className="font-mono text-xs text-npurple font-bold">{fmtNum(gs.playerTokens)}</span>
              </div>
              <div className={`transition-all duration-300 ${
                pnlFlash === 'up' ? 'text-ngreen' : pnlFlash === 'down' ? 'text-nred' :
                gs.playerPnl >= 0 ? 'text-ngreen' : 'text-nred'
              }`}>
                <span className="font-mono text-[8px] text-dim">P&L </span>
                <span className="font-mono text-xs font-bold">
                  {gs.playerPnl >= 0 ? '▲' : '▼'}{fmtNum(Math.abs(gs.playerPnl))}
                </span>
              </div>
            </div>
            <div className="flex gap-1 mt-1.5">
              {[10, 25, 50, 100].map(pct => (
                <button key={pct} onClick={() => setGs(g => ({ ...g, tradeSize: pct }))}
                  className={`px-2 py-0.5 rounded text-[9px] font-mono border transition-all ${
                    gs.tradeSize === pct
                      ? 'border-nyellow/60 bg-nyellow/10 text-nyellow'
                      : 'border-npurple/20 text-dim hover:border-npurple/40'
                  }`}>
                  {pct === 100 ? 'MAX' : `${pct}%`}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleBuy} disabled={gs.playerDoggy <= 0 || gs.over}
              className="px-5 py-3 rounded-lg font-head text-sm bg-ngreen text-void disabled:opacity-25 disabled:cursor-not-allowed active:scale-95 transition-transform shadow-[0_0_16px_rgba(0,230,118,0.3)]">
              BUY
            </button>
            <button onClick={handleSell} disabled={gs.playerTokens <= 0 || gs.over}
              className="px-5 py-3 rounded-lg font-head text-sm bg-nred text-white disabled:opacity-25 disabled:cursor-not-allowed active:scale-95 transition-transform shadow-[0_0_16px_rgba(255,23,68,0.3)]">
              SELL
            </button>
          </div>
        </div>
      </div>

      {/* POWERUPS BAR */}
      <div className="flex-shrink-0 bg-deep border-t border-npurple/15 px-3 py-1.5 flex items-center gap-2">
        <span className="font-mono text-[9px] text-dim whitespace-nowrap">⚡ POWERUPS</span>
        <div className="flex gap-1.5 flex-1 overflow-x-auto">
          {POWERUPS.map(pu => (
            <button key={pu.id}
              onClick={() => usePowerup(pu.id, pu.cost)}
              disabled={usedPowerups.has(pu.id) || gs.over}
              title={`${pu.name} · ${pu.cost} DOGGY`}
              className={`relative flex-shrink-0 w-9 h-9 rounded-lg border text-base flex items-center justify-center transition-all duration-150 ${
                usedPowerups.has(pu.id)
                  ? 'opacity-20 cursor-not-allowed border-npurple/10 bg-surface'
                  : 'border-npurple/25 bg-surface hover:border-npurple/60 hover:scale-105 active:scale-95'
              }`}>
              {pu.emoji}
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 font-mono text-[7px] text-dim whitespace-nowrap">
                {pu.cost/1000}K
              </span>
            </button>
          ))}
        </div>
        <div className="flex-shrink-0 flex items-center gap-1 text-[9px] font-mono text-dim">
          <span className="text-nyellow">🥇</span> ORO
        </div>
      </div>

    </div>
  )
}
