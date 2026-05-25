import { NextResponse } from "next/server"

// Mock data for trading strategies
const strategies = [
  {
    id: 1,
    name: "Momentum Breakout",
    description: "Capitalize on strong price movements after breakouts from key levels.",
    winRate: 76,
    riskReward: 1.8,
    timeframe: "Daily",
    markets: ["Forex", "Stocks"],
    difficulty: "Intermediate",
  },
  {
    id: 2,
    name: "Trend Following",
    description: "Follow established trends using moving averages and momentum indicators.",
    winRate: 68,
    riskReward: 2.5,
    timeframe: "4H",
    markets: ["Forex", "Commodities"],
    difficulty: "Beginner",
  },
  {
    id: 3,
    name: "Mean Reversion",
    description: "Trade price returns to the average after significant deviations.",
    winRate: 72,
    riskReward: 1.5,
    timeframe: "1H",
    markets: ["Stocks", "Indices"],
    difficulty: "Advanced",
  },
  {
    id: 4,
    name: "Bollinger Band Squeeze",
    description: "Identify potential breakouts when volatility contracts.",
    winRate: 65,
    riskReward: 3.0,
    timeframe: "Daily",
    markets: ["Crypto", "Forex"],
    difficulty: "Intermediate",
  },
  {
    id: 5,
    name: "Harmonic Patterns",
    description: "Identify specific price patterns that indicate potential reversals.",
    winRate: 70,
    riskReward: 2.2,
    timeframe: "4H",
    markets: ["Forex", "Commodities", "Crypto"],
    difficulty: "Advanced",
  },
]

export async function GET() {
  // Simulate a slight delay as a real API would have
  await new Promise((resolve) => setTimeout(resolve, 300))

  return NextResponse.json({
    success: true,
    strategies,
  })
}
