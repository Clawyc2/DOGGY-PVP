import { create } from 'zustand'
import type { GameState, Candle, PowerupId, PriceDirection } from '@/types/game'
import { GAME_TOKENS, POWERUPS_CONFIG } from './constants'
import { generateCandle, detectNarrativeEvent, getInitialPrice } from './price-engine'
import { generateTweet, generateTx, generatePanicMessage } from './feed-generator'

interface GameStore extends GameState {
  // Actions
  initGame: (betAmount: number) => void
  buy: (percentage: number) => void
  sell: (percentage: number) => void
  usePowerup: (id: PowerupId) => void
  tick: () => void
  endGame: (winner: 'player' | 'rival', condition: 'liquidation' | 'timeout') => void
}

const initialPowerups = Object.entries(POWERUPS_CONFIG).reduce((acc, [id, config]) => {
  acc[id as PowerupId] = {
    id: id as PowerupId,
    emoji: config.emoji,
    name: config.name,
    desc: config.desc,
    cost: config.cost,
    available: 1,
    onCooldown: false,
    cooldownEndsAt: null,
  }
  return acc
}, {} as GameState['powerups'])

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial state
  status: 'idle',
  betAmount: 0,
  tokenName: '$RUGCAT',
  tokenEmoji: '🐱',
  duration: 300, // 5 minutes
  timeRemaining: 300,
  currentPrice: 0.00042,
  priceDirection: 'neutral',
  priceHistory: [],
  player: {
    address: 'player_wallet',
    doggy: 10000,
    tokens: 0,
    entryPrice: null,
    pnl: 0,
    isLiquidated: false,
  },
  rival: {
    address: 'rival_wallet',
    doggy: 10000,
    tokens: 0,
    entryPrice: null,
    pnl: 0,
    isLiquidated: false,
  },
  tweets: [],
  onchain: [],
  panic: [],
  powerups: initialPowerups,
  activeOverlay: null,
  chartFlipped: false,
  winner: null,
  winCondition: null,

  // Actions
  initGame: (betAmount: number) => {
    const token = GAME_TOKENS[Math.floor(Math.random() * GAME_TOKENS.length)]
    const initialPrice = getInitialPrice()
    
    set({
      status: 'running',
      betAmount,
      tokenName: token.name,
      tokenEmoji: token.emoji,
      currentPrice: initialPrice,
      priceHistory: [],
      timeRemaining: betAmount >= 10000 ? 300 : betAmount >= 5000 ? 300 : 120, // 5min or 2min
      player: {
        doggy: betAmount,
        tokens: 0,
        entryPrice: null,
        pnl: 0,
        isLiquidated: false,
      },
      rival: {
        doggy: betAmount,
        tokens: 0,
        entryPrice: null,
        pnl: 0,
        isLiquidated: false,
      },
      tweets: [],
      onchain: [],
      panic: [],
      activeOverlay: null,
      chartFlipped: false,
      winner: null,
      winCondition: null,
    })
  },

  buy: (percentage: number) => {
    const state = get()
    if (state.status !== 'running') return

    const pct = percentage / 100
    const doggyToSpend = state.player.doggy * pct
    const tokensToReceive = doggyToSpend / state.currentPrice

    set(s => ({
      player: {
        ...s.player,
        doggy: s.player.doggy - doggyToSpend,
        tokens: s.player.tokens + tokensToReceive,
        entryPrice: s.player.entryPrice ?? s.currentPrice,
      },
    }))
  },

  sell: (percentage: number) => {
    const state = get()
    if (state.status !== 'running' || state.player.tokens === 0) return

    const pct = percentage / 100
    const tokensToSell = state.player.tokens * pct
    const doggyToReceive = tokensToSell * state.currentPrice

    set(s => ({
      player: {
        ...s.player,
        doggy: s.player.doggy + doggyToReceive,
        tokens: s.player.tokens - tokensToSell,
      },
    }))
  },

  usePowerup: (id: PowerupId) => {
    const state = get()
    const powerup = state.powerups[id]
    if (!powerup || powerup.available === 0 || powerup.onCooldown) return
    if (state.player.doggy < powerup.cost) return

    // Deduct cost and activate
    set(s => ({
      player: {
        ...s.player,
        doggy: s.player.doggy - powerup.cost,
      },
      powerups: {
        ...s.powerups,
        [id]: {
          ...s.powerups[id],
          available: s.powerups[id].available - 1,
          onCooldown: true,
          cooldownEndsAt: Date.now() + POWERUPS_CONFIG[id].cooldown,
        },
      },
      activeOverlay: id === 'blackout' ? 'blackout' : id === 'fakenews' ? 'fakenews' : id === 'rugsignal' ? 'rugsignal' : null,
      chartFlipped: id === 'chartflip' ? true : s.chartFlipped,
    }))

    // Auto-clear overlay after duration
    if (POWERUPS_CONFIG[id].duration > 0) {
      setTimeout(() => {
        set(s => ({
          activeOverlay: null,
          chartFlipped: id === 'chartflip' ? false : s.chartFlipped,
        }))
      }, POWERUPS_CONFIG[id].duration)
    }

    // Clear cooldown after time
    setTimeout(() => {
      set(s => ({
        powerups: {
          ...s.powerups,
          [id]: {
            ...s.powerups[id],
            onCooldown: false,
            cooldownEndsAt: null,
          },
        },
      }))
    }, POWERUPS_CONFIG[id].cooldown)
  },

  tick: () => {
    const state = get()
    if (state.status !== 'running') return

    // Generate new candle
    const token = GAME_TOKENS.find(t => t.name === state.tokenName)
    const volatility = token?.volatility || 'medium'
    const newCandle = generateCandle(state.currentPrice, volatility)
    const event = detectNarrativeEvent(newCandle)

    // Determine price direction
    let priceDirection: PriceDirection = 'neutral'
    if (newCandle.close > newCandle.open * 1.05) priceDirection = 'up'
    else if (newCandle.close < newCandle.open * 0.95) priceDirection = 'down'

    // Calculate player PnL
    const playerTotalValue = state.player.doggy + (state.player.tokens * newCandle.close)
    const playerPnl = playerTotalValue - state.betAmount
    const playerLiquidated = playerTotalValue < state.betAmount * 0.1

    // Calculate rival PnL (simplified - rival bot handles this)
    const rivalTotalValue = state.rival.doggy + (state.rival.tokens * newCandle.close)
    const rivalLiquidated = rivalTotalValue < state.betAmount * 0.1

    // Generate feeds based on event
    const sentiment = event === 'rug' ? 'rug' : event === 'bigpump' || event === 'pump' ? 'pump' : event === 'dump' ? 'dump' : 'neutral'
    const tweetSentiment = event === 'rug' || event === 'dump' ? 'bearish' : event === 'bigpump' || event === 'pump' ? 'bullish' : 'neutral'

    const newTweets = Math.random() > 0.7 ? [generateTweet(tweetSentiment, state.tokenName)] : []
    const newTx = Math.random() > 0.5 ? [generateTx(priceDirection, newCandle.close)] : []
    const newPanic = Math.random() > 0.6 ? [generatePanicMessage(sentiment)] : []

    // Check win conditions
    if (playerLiquidated) {
      get().endGame('rival', 'liquidation')
      return
    }
    if (rivalLiquidated) {
      get().endGame('player', 'liquidation')
      return
    }

    const newTimeRemaining = state.timeRemaining - 1
    if (newTimeRemaining <= 0) {
      // Timeout - winner is whoever has more balance
      const winner = playerTotalValue >= rivalTotalValue ? 'player' : 'rival'
      get().endGame(winner, 'timeout')
      return
    }

    set(s => ({
      currentPrice: newCandle.close,
      priceDirection,
      priceHistory: [...s.priceHistory.slice(-100), newCandle],
      timeRemaining: newTimeRemaining,
      player: {
        ...s.player,
        pnl: playerPnl,
        isLiquidated: playerLiquidated,
      },
      rival: {
        ...s.rival,
        isLiquidated: rivalLiquidated,
      },
      tweets: [...newTweets, ...s.tweets].slice(0, 20),
      onchain: [...newTx, ...s.onchain].slice(0, 30),
      panic: [...newPanic, ...s.panic].slice(0, 30),
    }))
  },

  endGame: (winner: 'player' | 'rival', condition: 'liquidation' | 'timeout') => {
    set({
      status: 'gameover',
      winner,
      winCondition: condition,
    })
  },
}))
