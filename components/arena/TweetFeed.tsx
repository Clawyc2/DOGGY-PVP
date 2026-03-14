'use client'

import type { TweetItem } from '@/types/game'

interface TweetFeedProps {
  tweets: TweetItem[]
}

export default function TweetFeed({ tweets }: TweetFeedProps) {
  return (
    <div className="w-[200px] flex-shrink-0 bg-panel border-r border-purple/20 overflow-y-auto p-2 space-y-2">
      <div className="text-xs text-gray-500 font-mono mb-2 sticky top-0 bg-panel">CRYPTOX FEED</div>
      
      {tweets.map((tweet, i) => (
        <div 
          key={tweet.id} 
          className="bg-surface/50 p-2 rounded text-xs animate-slide-left" 
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <div className="flex items-center gap-1 mb-1">
            <span>{tweet.avatar}</span>
            <span className="text-purple-400 font-mono truncate">{tweet.handle}</span>
            {tweet.verified && <span className="text-cyan">✓</span>}
          </div>
          <p className="text-gray-300 leading-tight">{tweet.text}</p>
          <div className="text-gray-600 text-[10px] mt-1">❤️ {tweet.likes.toLocaleString()}</div>
        </div>
      ))}
    </div>
  )
}
