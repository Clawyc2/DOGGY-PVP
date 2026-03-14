'use client'

export default function CandleChart() {
  return (
    <div className="flex-1 bg-void relative flex items-center justify-center">
      {/* Placeholder chart */}
      <div className="absolute inset-4 border border-purple/20 rounded-lg bg-deep/50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-600 text-sm font-mono">CHART</div>
          <div className="text-purple-400 text-xs mt-1">lightweight-charts</div>
        </div>
      </div>
    </div>
  )
}
