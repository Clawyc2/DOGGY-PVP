export type Badge = 'none' | 'bronze' | 'silver' | 'gold'
export type PriceDirection = 'up' | 'down' | 'neutral'
export type PowerupId = 'fakenews' | 'blackout' | 'chartflip' | 'fakewhale' | 'timewarp' | 'rugsignal'
export type GameStatus = 'idle' | 'running' | 'gameover'
export type WinCondition = 'liquidation' | 'timeout'

export interface Candle {
  time: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface Player {
  address: string // wallet fake para prototipo
  doggy: number // DOGGY disponible
  tokens: number // tokens del juego
  entryPrice: number | null
  pnl: number
  isLiquidated: boolean
}

export interface PowerupState {
  id: PowerupId
  emoji: string
  name: string
  desc: string
  cost: number
  available: number // cuántos tiene disponibles
  onCooldown: boolean
  cooldownEndsAt: number | null
}

export interface TweetItem {
  id: string
  handle: string
  avatar: string
  verified: boolean
  text: string
  sentiment: 'bullish' | 'bearish' | 'neutral'
  timestamp: number
  likes: number
}

export interface OnChainTx {
  id: string
  type: 'buy' | 'sell' | 'whale' | 'rug' | 'sniper'
  wallet: string
  amount: number
  usdValue: number
  timestamp: number
}

export interface PanicMessage {
  id: string
  user: string
  userColor: string
  text: string
  sentiment: 'pump' | 'dump' | 'rug' | 'neutral'
  timestamp: number
}

export interface GameState {
  status: GameStatus
  betAmount: number
  tokenName: string
  tokenEmoji: string
  duration: number // segundos
  timeRemaining: number
  currentPrice: number
  priceDirection: PriceDirection
  priceHistory: Candle[]
  player: Player
  rival: Player
  tweets: TweetItem[]
  onchain: OnChainTx[]
  panic: PanicMessage[]
  powerups: Record<PowerupId, PowerupState>
  activeOverlay: null | 'blackout' | 'fakenews' | 'chartflip' | 'rugsignal'
  chartFlipped: boolean
  winner: 'player' | 'rival' | null
  winCondition: WinCondition | null
}
