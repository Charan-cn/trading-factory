"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { motion } from "framer-motion"
import {
  Play,
  Pause,
  Square,
  Settings,
  TrendingUp,
  TrendingDown,
  Activity,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Zap,
  Bot,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Types
interface AlgoStrategy {
  id: string
  name: string
  description: string
  type: "trend-following" | "mean-reversion" | "momentum" | "arbitrage"
  riskLevel: "low" | "medium" | "high"
  minCapital: number
  avgReturn: number
  winRate: number
  maxDrawdown: number
  timeframe: string
}

interface TradingBot {
  id: string
  name: string
  strategy: AlgoStrategy
  stock: string
  status: "running" | "paused" | "stopped"
  capital: number
  currentPosition: number
  pnl: number
  trades: number
  createdAt: string
  lastSignal?: string
}

interface Trade {
  id: string
  botId: string
  type: "BUY" | "SELL"
  symbol: string
  quantity: number
  price: number
  timestamp: string
  status: "executed" | "pending" | "failed"
  pnl?: number
}

// Mock data
const algoStrategies: AlgoStrategy[] = [
  {
    id: "momentum-breakout",
    name: "Momentum Breakout",
    description: "Identifies and trades breakouts from consolidation patterns with volume confirmation",
    type: "momentum",
    riskLevel: "medium",
    minCapital: 50000,
    avgReturn: 18.5,
    winRate: 72,
    maxDrawdown: 12,
    timeframe: "5min-1h",
  },
  {
    id: "mean-reversion-rsi",
    name: "Mean Reversion RSI",
    description: "Uses RSI oversold/overbought levels with additional filters for mean reversion trades",
    type: "mean-reversion",
    riskLevel: "low",
    minCapital: 25000,
    avgReturn: 14.2,
    winRate: 68,
    maxDrawdown: 8,
    timeframe: "15min-4h",
  },
  {
    id: "trend-following-ema",
    name: "Trend Following EMA",
    description: "Multi-timeframe EMA crossover system with trend strength filters",
    type: "trend-following",
    riskLevel: "medium",
    minCapital: 75000,
    avgReturn: 22.8,
    winRate: 65,
    maxDrawdown: 15,
    timeframe: "1h-daily",
  },
  {
    id: "pairs-arbitrage",
    name: "Statistical Arbitrage",
    description: "Pairs trading strategy using statistical correlation and cointegration",
    type: "arbitrage",
    riskLevel: "low",
    minCapital: 100000,
    avgReturn: 12.5,
    winRate: 78,
    maxDrawdown: 6,
    timeframe: "1min-15min",
  },
  {
    id: "volatility-breakout",
    name: "Volatility Breakout",
    description: "Trades breakouts during high volatility periods with dynamic position sizing",
    type: "momentum",
    riskLevel: "high",
    minCapital: 40000,
    avgReturn: 28.3,
    winRate: 58,
    maxDrawdown: 22,
    timeframe: "1min-30min",
  },
]

const popularStocks = [
  "RELIANCE",
  "TCS",
  "HDFCBANK",
  "INFY",
  "HINDUNILVR",
  "ICICIBANK",
  "KOTAKBANK",
  "SBIN",
  "BHARTIARTL",
  "ITC",
  "ASIANPAINT",
  "LT",
  "AXISBANK",
  "MARUTI",
  "SUNPHARMA",
  "ULTRACEMCO",
  "TITAN",
  "NESTLEIND",
  "WIPRO",
  "HCLTECH",
]

export default function AlgoTradingDashboard() {
  const [activeBots, setActiveBots] = useState<TradingBot[]>([])
  const [recentTrades, setRecentTrades] = useState<Trade[]>([])
  const [isCreateBotOpen, setIsCreateBotOpen] = useState(false)
  const [selectedStrategy, setSelectedStrategy] = useState<string>("")
  const [selectedStock, setSelectedStock] = useState<string>("")
  const [capital, setCapital] = useState<string>("50000")
  const [botName, setBotName] = useState<string>("")
  const [riskPerTrade, setRiskPerTrade] = useState<string>("2")
  const [maxPositions, setMaxPositions] = useState<string>("3")
  const { toast } = useToast()

  // Mock real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update bot PnL and positions randomly
      setActiveBots((prev) =>
        prev.map((bot) => ({
          ...bot,
          pnl: bot.pnl + (Math.random() - 0.5) * 1000,
          currentPosition:
            Math.random() > 0.7 ? (Math.random() > 0.5 ? Math.floor(Math.random() * 100) : 0) : bot.currentPosition,
          lastSignal: Math.random() > 0.9 ? (Math.random() > 0.5 ? "BUY" : "SELL") : bot.lastSignal,
        })),
      )

      // Occasionally add new trades
      if (Math.random() > 0.8 && activeBots.length > 0) {
        const randomBot = activeBots[Math.floor(Math.random() * activeBots.length)]
        const newTrade: Trade = {
          id: `trade-${Date.now()}`,
          botId: randomBot.id,
          type: Math.random() > 0.5 ? "BUY" : "SELL",
          symbol: randomBot.stock,
          quantity: Math.floor(Math.random() * 50) + 10,
          price: 100 + Math.random() * 200,
          timestamp: new Date().toLocaleTimeString(),
          status: "executed",
          pnl: (Math.random() - 0.5) * 2000,
        }
        setRecentTrades((prev) => [newTrade, ...prev.slice(0, 19)])
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [activeBots])

  const createBot = () => {
    if (!selectedStrategy || !selectedStock || !botName || !capital) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    const strategy = algoStrategies.find((s) => s.id === selectedStrategy)
    if (!strategy) return

    const newBot: TradingBot = {
      id: `bot-${Date.now()}`,
      name: botName,
      strategy,
      stock: selectedStock,
      status: "stopped",
      capital: Number.parseFloat(capital),
      currentPosition: 0,
      pnl: 0,
      trades: 0,
      createdAt: new Date().toLocaleString(),
    }

    setActiveBots((prev) => [...prev, newBot])
    setIsCreateBotOpen(false)

    // Reset form
    setBotName("")
    setSelectedStrategy("")
    setSelectedStock("")
    setCapital("50000")

    toast({
      title: "Bot Created Successfully",
      description: `${botName} is ready to start trading ${selectedStock}`,
    })
  }

  const toggleBot = (botId: string) => {
    setActiveBots((prev) =>
      prev.map((bot) => {
        if (bot.id === botId) {
          const newStatus = bot.status === "running" ? "paused" : "running"
          toast({
            title: `Bot ${newStatus === "running" ? "Started" : "Paused"}`,
            description: `${bot.name} is now ${newStatus}`,
          })
          return { ...bot, status: newStatus }
        }
        return bot
      }),
    )
  }

  const stopBot = (botId: string) => {
    setActiveBots((prev) =>
      prev.map((bot) => {
        if (bot.id === botId) {
          toast({
            title: "Bot Stopped",
            description: `${bot.name} has been stopped`,
          })
          return { ...bot, status: "stopped", currentPosition: 0 }
        }
        return bot
      }),
    )
  }

  const deleteBot = (botId: string) => {
    setActiveBots((prev) => prev.filter((bot) => bot.id !== botId))
    setRecentTrades((prev) => prev.filter((trade) => trade.botId !== botId))
    toast({
      title: "Bot Deleted",
      description: "Trading bot has been removed",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running":
        return "bg-green-500"
      case "paused":
        return "bg-yellow-500"
      case "stopped":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "text-green-600 bg-green-50"
      case "medium":
        return "text-yellow-600 bg-yellow-50"
      case "high":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const totalPnL = activeBots.reduce((sum, bot) => sum + bot.pnl, 0)
  const runningBots = activeBots.filter((bot) => bot.status === "running").length
  const totalTrades = recentTrades.length

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <Bot className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Bots</p>
                <p className="text-2xl font-bold">{activeBots.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <Activity className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Running</p>
                <p className="text-2xl font-bold">{runningBots}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <DollarSign className={`h-8 w-8 ${totalPnL >= 0 ? "text-green-600" : "text-red-600"}`} />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total P&L</p>
                <p className={`text-2xl font-bold ${totalPnL >= 0 ? "text-green-600" : "text-red-600"}`}>
                  ₹{totalPnL.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Trades</p>
                <p className="text-2xl font-bold">{totalTrades}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="bots" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="bots">My Bots</TabsTrigger>
          <TabsTrigger value="strategies">Strategy Lab</TabsTrigger>
          <TabsTrigger value="trades">Trade History</TabsTrigger>
        </TabsList>

        <TabsContent value="bots" className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Active Trading Bots</h3>
            <Dialog open={isCreateBotOpen} onOpenChange={setIsCreateBotOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Zap className="h-4 w-4 mr-2" />
                  Create New Bot
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Trading Bot</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="bot-name">Bot Name</Label>
                      <Input
                        id="bot-name"
                        placeholder="My Trading Bot"
                        value={botName}
                        onChange={(e) => setBotName(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="strategy">Strategy</Label>
                      <Select value={selectedStrategy} onValueChange={setSelectedStrategy}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a strategy" />
                        </SelectTrigger>
                        <SelectContent>
                          {algoStrategies.map((strategy) => (
                            <SelectItem key={strategy.id} value={strategy.id}>
                              {strategy.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="stock">Stock Symbol</Label>
                      <Select value={selectedStock} onValueChange={setSelectedStock}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a stock" />
                        </SelectTrigger>
                        <SelectContent>
                          {popularStocks.map((stock) => (
                            <SelectItem key={stock} value={stock}>
                              {stock}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="capital">Capital (₹)</Label>
                      <Input
                        id="capital"
                        type="number"
                        placeholder="50000"
                        value={capital}
                        onChange={(e) => setCapital(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="risk">Risk Per Trade (%)</Label>
                      <Input
                        id="risk"
                        type="number"
                        placeholder="2"
                        value={riskPerTrade}
                        onChange={(e) => setRiskPerTrade(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="positions">Max Positions</Label>
                      <Input
                        id="positions"
                        type="number"
                        placeholder="3"
                        value={maxPositions}
                        onChange={(e) => setMaxPositions(e.target.value)}
                      />
                    </div>

                    {selectedStrategy && (
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800 mb-2">
                          {algoStrategies.find((s) => s.id === selectedStrategy)?.name}
                        </h4>
                        <p className="text-sm text-blue-700 mb-2">
                          {algoStrategies.find((s) => s.id === selectedStrategy)?.description}
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>Win Rate: {algoStrategies.find((s) => s.id === selectedStrategy)?.winRate}%</div>
                          <div>Avg Return: {algoStrategies.find((s) => s.id === selectedStrategy)?.avgReturn}%</div>
                        </div>
                      </div>
                    )}

                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Algorithmic trading involves risk. Only invest what you can afford to lose.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 mt-6">
                  <Button variant="outline" onClick={() => setIsCreateBotOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={createBot} className="bg-blue-600 hover:bg-blue-700">
                    Create Bot
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {activeBots.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-12">
                  <Bot className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Trading Bots</h3>
                  <p className="text-gray-600 mb-4">Create your first algorithmic trading bot to get started.</p>
                  <Button onClick={() => setIsCreateBotOpen(true)} className="bg-blue-600 hover:bg-blue-700">
                    Create Your First Bot
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {activeBots.map((bot) => (
                <motion.div
                  key={bot.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{bot.name}</CardTitle>
                          <p className="text-sm text-gray-600">
                            {bot.stock} • {bot.strategy.name}
                          </p>
                        </div>
                        <Badge className={getStatusColor(bot.status)}>{bot.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-600">P&L</p>
                          <p className={`font-semibold ${bot.pnl >= 0 ? "text-green-600" : "text-red-600"}`}>
                            ₹{bot.pnl.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Position</p>
                          <p className="font-semibold">{bot.currentPosition} shares</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Capital</p>
                          <p className="font-semibold">₹{bot.capital.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Trades</p>
                          <p className="font-semibold">{bot.trades}</p>
                        </div>
                      </div>

                      {bot.lastSignal && (
                        <div className="mb-4">
                          <Badge className={bot.lastSignal === "BUY" ? "bg-green-500" : "bg-red-500"}>
                            Last Signal: {bot.lastSignal}
                          </Badge>
                        </div>
                      )}

                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant={bot.status === "running" ? "secondary" : "default"}
                          onClick={() => toggleBot(bot.id)}
                          className="flex-1"
                        >
                          {bot.status === "running" ? (
                            <Pause className="h-4 w-4 mr-1" />
                          ) : (
                            <Play className="h-4 w-4 mr-1" />
                          )}
                          {bot.status === "running" ? "Pause" : "Start"}
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => stopBot(bot.id)}>
                          <Square className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => deleteBot(bot.id)}>
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="strategies" className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Available Strategies</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {algoStrategies.map((strategy) => (
                <Card key={strategy.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{strategy.name}</CardTitle>
                      <Badge className={getRiskColor(strategy.riskLevel)}>{strategy.riskLevel} risk</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">{strategy.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500">Win Rate</p>
                        <p className="font-semibold text-green-600">{strategy.winRate}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Avg Return</p>
                        <p className="font-semibold text-blue-600">{strategy.avgReturn}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Max Drawdown</p>
                        <p className="font-semibold text-red-600">{strategy.maxDrawdown}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Timeframe</p>
                        <p className="font-semibold">{strategy.timeframe}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs text-gray-500">Min Capital Required</p>
                      <p className="font-semibold">₹{strategy.minCapital.toLocaleString()}</p>
                    </div>

                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        setSelectedStrategy(strategy.id)
                        setIsCreateBotOpen(true)
                      }}
                    >
                      Use This Strategy
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="trades" className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Recent Trades</h3>
            {recentTrades.length === 0 ? (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-12">
                    <Clock className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Trades Yet</h3>
                    <p className="text-gray-600">Start a trading bot to see trade history here.</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Time</TableHead>
                        <TableHead>Bot</TableHead>
                        <TableHead>Symbol</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>P&L</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentTrades.map((trade) => (
                        <TableRow key={trade.id}>
                          <TableCell>{trade.timestamp}</TableCell>
                          <TableCell>{activeBots.find((bot) => bot.id === trade.botId)?.name || "Unknown"}</TableCell>
                          <TableCell>{trade.symbol}</TableCell>
                          <TableCell>
                            <Badge className={trade.type === "BUY" ? "bg-green-500" : "bg-red-500"}>
                              {trade.type === "BUY" ? (
                                <TrendingUp className="h-3 w-3 mr-1" />
                              ) : (
                                <TrendingDown className="h-3 w-3 mr-1" />
                              )}
                              {trade.type}
                            </Badge>
                          </TableCell>
                          <TableCell>{trade.quantity}</TableCell>
                          <TableCell>₹{trade.price.toFixed(2)}</TableCell>
                          <TableCell>
                            {trade.pnl && (
                              <span className={trade.pnl >= 0 ? "text-green-600" : "text-red-600"}>
                                ₹{trade.pnl.toFixed(2)}
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge className={trade.status === "executed" ? "bg-green-500" : "bg-yellow-500"}>
                              {trade.status === "executed" ? (
                                <CheckCircle className="h-3 w-3 mr-1" />
                              ) : (
                                <Clock className="h-3 w-3 mr-1" />
                              )}
                              {trade.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
