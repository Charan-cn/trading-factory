"use client"

import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Download, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data for strategies
const strategies = [
  {
    id: "1",
    name: "Momentum Breakout",
    description: "Capitalize on strong price movements after breakouts from key levels.",
    winRate: 76,
    riskReward: 1.8,
    timeframe: "Daily",
    markets: ["Futures", "Stocks"],
    difficulty: "Intermediate",
    ranking: 1,
    chartImage: "/placeholder.svg?height=400&width=800",
    longDescription:
      "The Momentum Breakout strategy is designed to capture strong price movements that occur after a breakout from key support or resistance levels. This strategy works best in trending markets and can be applied to various timeframes, though it's most effective on daily charts. By identifying consolidation patterns and waiting for a confirmed breakout with increased volume, traders can enter positions in the direction of the breakout with a high probability of success.",
    rules: {
      entry: [
        "Identify a clear support or resistance level that has been tested at least twice",
        "Wait for price to break through the level with increased volume",
        "Enter when price closes beyond the level and shows continuation",
        "Place a stop loss below the breakout level for long positions, or above for short positions",
      ],
      exit: [
        "Take partial profits at 1:1 risk-reward ratio",
        "Move stop loss to breakeven after taking partial profits",
        "Exit remaining position when price reaches the next major support/resistance level",
        "Use trailing stop loss of 2 ATR for remaining position",
      ],
    },
    performance: {
      winRate: 76,
      profitFactor: 2.3,
      averageWin: "2.4R",
      averageLoss: "0.9R",
      maxDrawdown: "12%",
      tradesPerMonth: 8,
    },
  },
  {
    id: "2",
    name: "Gap & Go Strategy",
    description: "Trade the momentum of stocks that gap up or down at market open.",
    winRate: 68,
    riskReward: 2.5,
    timeframe: "Intraday",
    markets: ["Stocks", "Indices"],
    difficulty: "Beginner",
    ranking: 2,
    chartImage: "/placeholder.svg?height=400&width=800",
    longDescription:
      "The Gap & Go strategy focuses on stocks that open significantly higher or lower than their previous close, creating a price gap on the chart. These gaps often occur due to overnight news, earnings reports, or other significant events. The strategy aims to capture the continued momentum in the direction of the gap during the first few hours of trading.",
    rules: {
      entry: [
        "Identify stocks that gap up or down by at least 3% at market open",
        "Wait for the first 15-minute candle to form",
        "Enter in the direction of the gap if the first candle is strong",
        "Place a stop loss at the low of the first candle for long positions, or high for short positions",
      ],
      exit: [
        "Take partial profits at the previous day's high/low",
        "Exit remaining position before lunch hour when volume typically decreases",
        "Use a trailing stop loss of 1.5 ATR",
        "Exit immediately if price moves against the gap direction with strong volume",
      ],
    },
    performance: {
      winRate: 68,
      profitFactor: 2.1,
      averageWin: "2.2R",
      averageLoss: "0.9R",
      maxDrawdown: "14%",
      tradesPerMonth: 12,
    },
  },
]

export default function StrategyDetailPage() {
  const params = useParams()
  const strategyId = params.id as string

  // Find the strategy with the matching ID
  const strategy = strategies.find((s) => s.id === strategyId) || strategies[0]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center mb-6">
            <Link href="/strategies">
              <Button variant="outline" size="icon" className="mr-4">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">{strategy.name}</h1>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-2/3">
              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <div className="relative h-[300px]">
                  <Image
                    src={strategy.chartImage || "/placeholder.svg"}
                    alt={`${strategy.name} chart`}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="md:w-1/3">
              <Card>
                <CardHeader>
                  <CardTitle>Strategy Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Win Rate:</span>
                    <span className="font-semibold text-green-600">{strategy.winRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Risk/Reward:</span>
                    <span className="font-semibold">1:{strategy.riskReward}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Timeframe:</span>
                    <span className="font-semibold">{strategy.timeframe}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Difficulty:</span>
                    <Badge
                      variant="outline"
                      className={
                        strategy.difficulty === "Beginner"
                          ? "border-green-500 text-green-600"
                          : strategy.difficulty === "Intermediate"
                            ? "border-blue-500 text-blue-600"
                            : "border-orange-500 text-orange-600"
                      }
                    >
                      {strategy.difficulty}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-gray-500">Markets:</span>
                    <div className="flex flex-wrap justify-end gap-1">
                      {strategy.markets.map((market, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-blue-50 text-blue-600">
                          {market}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white">
                    <Download className="mr-2 h-4 w-4" /> Download PDF
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Details Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start mb-8">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="rules">Trading Rules</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="video">Video Tutorial</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900">Strategy Description</h2>
              <p className="text-gray-700 leading-relaxed">{strategy.longDescription}</p>
            </TabsContent>

            <TabsContent value="rules" className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Entry Rules</h2>
                <ul className="space-y-2">
                  {strategy.rules.entry.map((rule, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Exit Rules</h2>
                <ul className="space-y-2">
                  {strategy.rules.exit.map((rule, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Performance Metrics</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {Object.entries(strategy.performance).map(([key, value], index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-500 mb-1">
                          {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                        </p>
                        <p className="text-2xl font-bold text-blue-600">{value}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="video" className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Video Tutorial</h2>
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Button
                    size="lg"
                    className="rounded-full bg-blue-600 hover:bg-blue-700 h-16 w-16 flex items-center justify-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-play ml-1"
                    >
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  </Button>
                  <p className="mt-4 text-gray-600">Watch the tutorial to learn how to implement this strategy</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
