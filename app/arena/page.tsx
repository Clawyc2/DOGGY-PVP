'use client'

import { useEffect } from 'react'
import { useGameStore } from '@/lib/game-store'
import Header from '@/components/arena/Header'
import PlayerBars from '@/components/arena/PlayerBars'
import CandleChart from '@/components/arena/CandleChart'
import TweetFeed from '@/components/arena/TweetFeed'
import OnChainFeed from '@/components/arena/OnChainFeed'
import PanicRoom from '@/components/arena/PanicRoom'
import TradingPanel from '@/components/arena/TradingPanel'
import PowerupsBar from '@/components/arena/PowerupsBar'
import GameOver from '@/components/arena/GameOver'
import LightsOut from '@/components/arena/overlays/LightsOut'
import FakeNews from '@/components/arena/overlays/FakeNews'
import RugAlert from '@/components/arena/overlays/RugAlert'

export default function ArenaPage() {
  const { 
    status,
    betAmount,
    tokenName,
    tokenEmoji,
    timeRemaining,
    currentPrice,
    priceHistory,
    player,
    rival,
    tweets,
    onchain,
    panic,
    powerups,
    activeOverlay,
    chartFlipped,
    winner,
    winCondition,
    initGame,
    buy,
    sell,
    usePowerup,
    tick,
  } = useGameStore()

  useEffect(() => {
    const stored = sessionStorage.getItem('betAmount')
    if (stored) {
      initGame(parseInt(stored))
    }
  }, [initGame])

  // Game loop
  useEffect(() => {
    if (status !== 'running') return
    
    const interval = setInterval(() => {
      tick()
    }, 1000)
    
    return () => clearInterval(interval)
  }, [status, tick])

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="h-screen flex flex-col bg-void overflow-hidden">
      <Header 
        tokenName={tokenName}
        tokenEmoji={tokenEmoji}
        currentPrice={currentPrice}
        timer={formatTimer(timeRemaining)}
      />
      
      <PlayerBars 
        playerBalance={player.doggy + player.tokens * currentPrice}
        rivalBalance={rival.doggy + rival.tokens * currentPrice}
        betAmount={betAmount}
      />
      
      <div className="flex flex-1 overflow-hidden min-h-0">
        <TweetFeed tweets={tweets} />
        
        <div className="flex-1 flex flex-col relative min-w-0">
          <CandleChart candles={priceHistory} flipped={chartFlipped} />
          
          <LightsOut 
            active={activeOverlay === 'blackout'}
            onComplete={() => useGameStore.setState({ activeOverlay: null })}
          />
          
          <FakeNews 
            active={activeOverlay === 'fakenews'}
            news={null}
            onClose={() => useGameStore.setState({ activeOverlay: null })}
          />
          
          <RugAlert active={activeOverlay === 'rugsignal'} />
          
          <GameOver 
            winner={winner}
            winCondition={winCondition}
            playerBalance={player.doggy}
            rivalBalance={rival.doggy}
            betAmount={betAmount}
          />
        </div>
        
        <div className="w-[220px] flex-shrink-0 flex flex-col">
          <OnChainFeed transactions={onchain} />
          <PanicRoom messages={panic} />
        </div>
      </div>
      
      <TradingPanel
        doggyBalance={player.doggy}
        tokenBalance={player.tokens}
        pnl={player.pnl}
        currentPrice={currentPrice}
        onBuy={buy}
        onSell={sell}
      />
      
      <PowerupsBar 
        powerups={powerups}
        playerDoggy={player.doggy}
        onUsePowerup={usePowerup}
      />
    </div>
  )
}
