import type { TweetItem, OnChainTx, PanicMessage, PriceDirection } from '@/types/game'
import {
  TWITTER_ACCOUNTS, TWEET_MESSAGES,
  PANIC_USERS, PANIC_MESSAGES,
  FAKE_WALLETS,
  FAKE_NEWS,
} from './constants'
// ─── TWEETS ───────────────────────────────────────────────────────────────────

export function generateTweet(
  sentiment: 'bullish' | 'bearish' | 'neutral',
  tokenName: string
): TweetItem {
  const pool = TWEET_MESSAGES[sentiment]
  const account = TWITTER_ACCOUNTS[Math.floor(Math.random() * TWITTER_ACCOUNTS.length)]
  const text = pool[Math.floor(Math.random() * pool.length)].replace(/\$TOKEN/g, tokenName)

  return {
    id: crypto.randomUUID(),
    handle: account.handle,
    avatar: account.avatar,
    verified: account.verified,
    text,
    sentiment,
    timestamp: Date.now(),
    likes: Math.floor(Math.random() * 9900) + 100,
  }
}

// ─── ON-CHAIN FEED ─────────────────────────────────────────────────────────────

export function generateTx(priceDirection: PriceDirection, currentPrice: number): OnChainTx {
  const wallet = FAKE_WALLETS[Math.floor(Math.random() * FAKE_WALLETS.length)]
  const suffix = Math.floor(Math.random() * 9999)

  // En pumps hay más compras; en dumps más ventas
  let type: OnChainTx['type']
  const roll = Math.random()
  if (priceDirection === 'up') {
    type = roll < 0.65 ? 'buy' : roll < 0.80 ? 'whale' : 'sell'
  } else if (priceDirection === 'down') {
    type = roll < 0.65 ? 'sell' : roll < 0.80 ? 'rug' : 'buy'
  } else {
    type = roll < 0.45 ? 'buy' : roll < 0.75 ? 'sell' : roll < 0.88 ? 'sniper' : 'whale'
  }

  const amount = type === 'whale'
    ? Math.floor(Math.random() * 400_000_000) + 50_000_000
    : Math.floor(Math.random() * 5_000_000) + 10_000

  return {
    id: crypto.randomUUID(),
    type,
    wallet: `${wallet}${suffix}`,
    amount,
    usdValue: Math.floor(amount * currentPrice * (Math.random() * 5 + 0.5)),
    timestamp: Date.now(),
  }
}

// ─── PANIC ROOM ────────────────────────────────────────────────────────────────

export function generatePanicMessage(
  sentiment: 'pump' | 'dump' | 'rug' | 'neutral'
): PanicMessage {
  const pool = PANIC_MESSAGES[sentiment]
  const user = PANIC_USERS[Math.floor(Math.random() * PANIC_USERS.length)]
  const text = pool[Math.floor(Math.random() * pool.length)]

  return {
    id: crypto.randomUUID(),
    user: user.name,
    userColor: user.color,
    text,
    sentiment,
    timestamp: Date.now(),
  }
}

// ─── FAKE NEWS (para powerup) ──────────────────────────────────────────────────

export function generateFakeNews(tokenName: string, priceDirection: 'up' | 'down'): { title: string; body: string; sentiment: 'bullish' | 'bearish' } {
  // Si el precio va a subir, mostrar bearish fake para engañar
  // Si el precio va a bajar, mostrar bullish fake para engañar
  const targetSentiment = priceDirection === 'up' ? 'bearish' : 'bullish'
  const pool = FAKE_NEWS.filter(n => n.sentiment === targetSentiment)
  const news = pool[Math.floor(Math.random() * pool.length)]
  
  return {
    ...news,
    title: news.title.replace(/\$TOKEN/g, tokenName),
    body: news.body.replace(/\$TOKEN/g, tokenName),
  }
}
