'use client'

import { useEffect, useReducer } from 'react'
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
  return (
    <div className="h-screen flex flex-col bg-void overflow-hidden">
      <Header />
      <PlayerBars />
      
      {/* Área central */}
      <div className="flex flex-1 overflow-hidden min-h-0">
        <TweetFeed />
        
        {/* Centro: chart + overlays */}
        <div className="flex-1 flex flex-col relative min-w-0">
          <CandleChart />
          <LightsOut />
          <FakeNews />
          <RugAlert />
          <GameOver />
        </div>
        
        {/* Panel derecho */}
        <div className="w-[220px] flex-shrink-0 flex flex-col">
          <OnChainFeed />
          <PanicRoom />
        </div>
      </div>
      
      <TradingPanel />
      <PowerupsBar />
    </div>
  )
}
