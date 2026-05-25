"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import StrategyCard from "@/components/strategy-card"
import { Search, Filter, ArrowUpDown } from "lucide-react"

// Mock data for strategies
const strategies = [
  {
    id: 1,
    name: "Momentum Breakout",
    description: "Capitalize on strong price movements after breakouts from key levels.",
    winRate: 76,
    riskReward: 1.8,
    timeframe: "Daily",
    markets: ["Futures", "Stocks"],
    difficulty: "Intermediate",
    ranking: 1,
    chartImage: "/placeholder.svg?height=160&width=300",
  },
  {
    id: 2,
    name: "Gap & Go Strategy",
    description: "Trade the momentum of stocks that gap up or down at market open.",
    winRate: 68,
    riskReward: 2.5,
    timeframe: "Intraday",
    markets: ["Stocks", "Indices"],
    difficulty: "Beginner",
    ranking: 2,
    chartImage: "/placeholder.svg?height=160&width=300",
  },
  {
    id: 3,
    name: "Options Iron Condor",
    description: "Profit from low volatility and sideways market movements.",
    winRate: 72,
    riskReward: 1.5,
    timeframe: "Weekly",
    markets: ["Options"],
    difficulty: "Advanced",
    ranking: 3,
    chartImage: "/placeholder.svg?height=160&width=300",
  },
  {
    id: 4,
    name: "VWAP Reversal",
    description: "Identify potential reversals using Volume Weighted Average Price.",
    winRate: 65,
    riskReward: 3.0,
    timeframe: "Intraday",
    markets: ["Futures", "Stocks"],
    difficulty: "Intermediate",
    ranking: 4,
    chartImage: "/placeholder.svg?height=160&width=300",
  },
  {
    id: 5,
    name: "Harmonic Patterns",
    description: "Identify specific price patterns that indicate potential reversals.",
    winRate: 70,
    riskReward: 2.2,
    timeframe: "Swing",
    markets: ["Forex", "Commodities", "Stocks"],
    difficulty: "Advanced",
    ranking: 5,
    chartImage: "/placeholder.svg?height=160&width=300",
  },
  {
    id: 6,
    name: "Scalping with Order Flow",
    description: "Quick trades based on order flow imbalances and market microstructure.",
    winRate: 63,
    riskReward: 1.2,
    timeframe: "5min",
    markets: ["Futures", "Forex"],
    difficulty: "Advanced",
    ranking: 6,
    chartImage: "/placeholder.svg?height=160&width=300",
  },
]

export default function StrategiesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("ranking")

  // Filter strategies based on search term
  const filteredStrategies = strategies.filter(
    (strategy) =>
      strategy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      strategy.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      strategy.markets.some((market) => market.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  // Sort strategies
  const sortedStrategies = [...filteredStrategies].sort((a, b) => {
    if (sortBy === "ranking") return a.ranking - b.ranking
    if (sortBy === "winRate") return b.winRate - a.winRate
    if (sortBy === "riskReward") return b.riskReward - a.riskReward
    return 0
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Trading Strategies</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">Proven Trading Strategies</h1>
              <p className="text-xl text-gray-600 mb-8">
                Explore our collection of backtested trading strategies with clear rules and proven results.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strategies Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <Tabs defaultValue="all" className="w-full">
              <div className="flex justify-center mb-8">
                <TabsList className="bg-blue-50">
                  <TabsTrigger value="all" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                    All
                  </TabsTrigger>
                  <TabsTrigger
                    value="futures"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Futures
                  </TabsTrigger>
                  <TabsTrigger
                    value="options"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Options
                  </TabsTrigger>
                  <TabsTrigger value="swing" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                    Swing
                  </TabsTrigger>
                  <TabsTrigger
                    value="intraday"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Intraday
                  </TabsTrigger>
                  <TabsTrigger
                    value="scalping"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Scalping
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <Input
                    placeholder="Search strategies..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                      <div className="flex items-center">
                        <ArrowUpDown className="mr-2 h-4 w-4" />
                        <span>Sort By</span>
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ranking">Ranking</SelectItem>
                      <SelectItem value="winRate">Win Rate</SelectItem>
                      <SelectItem value="riskReward">Risk/Reward</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </div>
              </div>

              <TabsContent value="all">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {sortedStrategies.map((strategy) => (
                    <motion.div
                      key={strategy.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: (strategy.id % 6) * 0.1 }}
                    >
                      <StrategyCard {...strategy} />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              {/* Other tabs would have similar content but filtered by category */}
              <TabsContent value="futures">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {sortedStrategies
                    .filter((strategy) => strategy.markets.includes("Futures"))
                    .map((strategy) => (
                      <motion.div
                        key={strategy.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (strategy.id % 6) * 0.1 }}
                      >
                        <StrategyCard {...strategy} />
                      </motion.div>
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="options">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {sortedStrategies
                    .filter((strategy) => strategy.markets.includes("Options"))
                    .map((strategy) => (
                      <motion.div
                        key={strategy.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (strategy.id % 6) * 0.1 }}
                      >
                        <StrategyCard {...strategy} />
                      </motion.div>
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="swing">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {sortedStrategies
                    .filter((strategy) => strategy.timeframe === "Swing")
                    .map((strategy) => (
                      <motion.div
                        key={strategy.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (strategy.id % 6) * 0.1 }}
                      >
                        <StrategyCard {...strategy} />
                      </motion.div>
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="intraday">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {sortedStrategies
                    .filter((strategy) => strategy.timeframe === "Intraday")
                    .map((strategy) => (
                      <motion.div
                        key={strategy.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (strategy.id % 6) * 0.1 }}
                      >
                        <StrategyCard {...strategy} />
                      </motion.div>
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="scalping">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {sortedStrategies
                    .filter((strategy) => strategy.timeframe === "5min")
                    .map((strategy) => (
                      <motion.div
                        key={strategy.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (strategy.id % 6) * 0.1 }}
                      >
                        <StrategyCard {...strategy} />
                      </motion.div>
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>
    </div>
  )
}
