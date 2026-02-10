import Card from './Card';

export default function HeroImage() {
  return (
    <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-primary-50 via-white to-accent-50 relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-400 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>
      
      {/* Chart Content */}
      <div className="relative z-10">
        <div className="space-y-6">
          {/* Chart Title */}
          <div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">NSE • RELIANCE</h3>
            <p className="text-2xl font-bold text-gray-900">₹3,245.50</p>
            <p className="text-sm text-green-600 font-semibold">↑ 2.85% Today</p>
          </div>
          
          {/* Candlestick Chart Simulation */}
          <div className="flex items-end justify-between h-32 gap-2">
            {[40, 60, 50, 80, 65, 75, 90, 70, 85, 95].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-gradient-to-b from-primary-600 to-primary-700 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                  style={{ height: `${height}%` }}
                />
                <div className="w-0.5 h-2 bg-gray-400 opacity-50" />
              </div>
            ))}
          </div>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">High</p>
              <p className="text-lg font-bold text-gray-900">₹3,280</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">Volume</p>
              <p className="text-lg font-bold text-gray-900">2.5M</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">MA50</p>
              <p className="text-lg font-bold text-accent-600">₹3,120</p>
            </div>
          </div>
          
          {/* Indicator Dots */}
          <div className="flex gap-2 pt-2">
            <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full flex items-center gap-1">
              <span className="w-2 h-2 bg-green-600 rounded-full" />
              RSI: Bullish
            </div>
            <div className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
              MACD: Signal
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
