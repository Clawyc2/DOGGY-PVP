import type { Candle } from '@/types/game'

type VolatilityType = 'low' | 'medium' | 'high' | 'chaotic' | 'extreme'

export const VOLATILITY_PROFILES = {
  low: { rug: 0.01, dumpBig: 0.05, pumpBig: 0.08, pumpMid: 0.25, base: 0.06 },
  medium: { rug: 0.03, dumpBig: 0.07, pumpBig: 0.10, pumpMid: 0.30, base: 0.08 },
  high: { rug: 0.04, dumpBig: 0.10, pumpBig: 0.15, pumpMid: 0.35, base: 0.10 },
  chaotic: { rug: 0.06, dumpBig: 0.12, pumpBig: 0.18, pumpMid: 0.38, base: 0.12 },
  extreme: { rug: 0.08, dumpBig: 0.15, pumpBig: 0.22, pumpMid: 0.40, base: 0.14 },
} as const

export function generateCandle(currentPrice: number, volatility: VolatilityType): Candle {
  const profile = VOLATILITY_PROFILES[volatility]
  const roll = Math.random()

  let multiplier: number

  if (roll < profile.rug) {
    // RUG — caída brutal -30% a -60%
    multiplier = 1 - (0.30 + Math.random() * 0.30)
  } else if (roll < profile.rug + profile.dumpBig) {
    // Dump moderado -10% a -30%
    multiplier = 1 - (0.10 + Math.random() * 0.20)
  } else if (roll < profile.rug + profile.dumpBig + profile.pumpBig) {
    // Pump fuerte +20% a +40%
    multiplier = 1 + (0.20 + Math.random() * 0.20)
  } else if (roll < profile.rug + profile.dumpBig + profile.pumpBig + profile.pumpMid) {
    // Pump moderado +5% a +20%
    multiplier = 1 + (0.05 + Math.random() * 0.15)
  } else {
    // Normal ±base%
    multiplier = 1 + (Math.random() - 0.5) * profile.base
  }

  const open = currentPrice
  const close = Math.max(currentPrice * multiplier, 0.000001) // nunca llega a 0
  const high = Math.max(open, close) * (1 + Math.random() * 0.015)
  const low = Math.min(open, close) * (1 - Math.random() * 0.015)

  return {
    id: crypto.randomUUID(),
    time: Math.floor(Date.now() / 1000),
    open,
    high,
    low,
    close,
    volume: Math.floor(Math.random() * 50_000_000 * (1 + Math.abs(multiplier - 1) * 5)),
  }
}

// Determina si este candle activa un evento narrativo
export function detectNarrativeEvent(candle: Candle): 'rug' | 'bigpump' | 'pump' | 'dump' | 'normal' {
  const change = (candle.close - candle.open) / candle.open
  if (change <= -0.25) return 'rug'
  if (change >= 0.25) return 'bigpump'
  if (change >= 0.10) return 'pump'
  if (change <= -0.10) return 'dump'
  return 'normal'
}

// Precio inicial aleatorio que simula memecoin barata
export function getInitialPrice(): number {
  const presets = [0.000420, 0.001337, 0.00069, 0.0042, 0.00001, 0.000007]
  return presets[Math.floor(Math.random() * presets.length)]
}

// Formatea el precio para display
export function formatPrice(price: number): string {
  if (price < 0.0001) return price.toFixed(8)
  if (price < 0.001) return price.toFixed(6)
  if (price < 0.1) return price.toFixed(4)
  return price.toFixed(2)
}

// Formatea número grande con sufijo
export function formatNumber(n: number): string {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + 'B'
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return n.toFixed(0)
}

// Formatea PnL
export function formatPnL(pnl: number): string {
  const sign = pnl >= 0 ? '+' : ''
  return `${sign}${formatNumber(Math.abs(pnl))}`
}

// Calcula porcentaje de cambio
export function calculateChange(oldPrice: number, newPrice: number): number {
  return ((newPrice - oldPrice) / oldPrice) * 100
}
