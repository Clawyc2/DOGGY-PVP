// Rival Bot - CPU opponent for DOGGY DEATHMATCH
// Simulates trading behavior with different strategies

export type BotStrategy = 'aggressive' | 'conservative' | 'random' | 'contrarian'

interface RivalBot {
  strategy: BotStrategy
  lastAction: number
  nextActionDelay: number
}

export function createRivalBot(): RivalBot {
  const strategies: BotStrategy[] = ['aggressive', 'conservative', 'random', 'contrarian']
  const strategy = strategies[Math.floor(Math.random() * strategies.length)]
  
  return {
    strategy,
    lastAction: 0,
    nextActionDelay: Math.random() * 15000 + 25000, // 15-25 seconds
  }
}

export function tick(bot: RivalBot, priceDirection: 'up' | 'down' | 'neutral'): { action: 'buy' | 'sell' | 'hold' } {
  const { strategy } = bot
  const roll = Math.random()
  
  // Default action
  let action: 'buy' | 'sell' | 'hold' = 'hold'

  if (strategy === 'aggressive') {
    if (priceDirection === 'up') {
      action = roll < 0.7 ? 'buy' : roll < 0.85 ? 'sell' : 'hold'
    } else if (priceDirection === 'down') {
      action = roll < 0.4 ? 'buy' : roll < 0.6 ? 'sell' : 'hold'
    } else {
      action = roll < 0.5 ? 'buy' : roll < 0.7 ? 'sell' : 'hold'
    }
  } else if (strategy === 'conservative') {
    if (priceDirection === 'up') {
      action = roll < 0.3 ? 'buy' : roll < 0.6 ? 'sell' : 'hold'
    } else if (priceDirection === 'down') {
      action = roll < 0.5 ? 'buy' : roll < 0.8 ? 'sell' : 'hold'
    } else {
      action = roll < 0.3 ? 'buy' : roll < 0.5 ? 'sell' : 'hold'
    }
  } else if (strategy === 'random') {
    action = roll < 0.33 ? 'buy' : roll < 0.66 ? 'sell' : 'hold'
  } else if (strategy === 'contrarian') {
    if (priceDirection === 'up') {
      action = roll < 0.6 ? 'sell' : 'hold'
    } else if (priceDirection === 'down') {
      action = roll < 0.6 ? 'buy' : 'hold'
    } else {
      action = roll < 0.3 ? 'buy' : roll < 0.6 ? 'sell' : 'hold'
    }
  }

  // Decrease delay
  bot.lastAction -= 1000
  bot.nextActionDelay = Math.max(8000, bot.nextActionDelay - 1000)

  return { action }
}

// Determine trade size (percentage of balance)
export function getTradePercentage(strategy: BotStrategy): number {
  const basePercentage = strategy === 'aggressive' ? 0.5 : strategy === 'conservative' ? 0.2 : 0.25
  return basePercentage + Math.random() * 0.3 + 0.5
}

export function resetBot(bot: RivalBot): void {
  bot.lastAction = 0
  bot.nextActionDelay = Math.random() * 15000 + 25000
}
