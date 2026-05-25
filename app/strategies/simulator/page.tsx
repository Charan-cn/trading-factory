import TradingStrategySection from "@/components/trading-strategy-section"

export default function StrategySimulatorPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="py-8 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Strategy Simulator</h1>
          <p className="text-lg text-gray-600">
            Test different trading strategies on historical data and analyze their performance.
          </p>
        </div>
      </div>

      <TradingStrategySection />
    </div>
  )
}
