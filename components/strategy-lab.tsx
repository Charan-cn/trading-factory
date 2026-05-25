"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { Play, Pause, Settings, Plus, Brain, Cpu, Info, LineChart, BarChart3 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Types
interface Strategy {
  id: string
  name: string
  description: string
  type: "AI Generated" | "Custom" | "Template"
  status: "active" | "paused" | "draft"
  confidence: number
  winRate: number
  profitFactor: number
  signalsGenerated: number
  backtestResults: {
    totalTrades: number
    averageProfit: number
    averageLoss: number
    maxDrawdown: number
    sharpeRatio: number
    averageHoldingPeriod: number
    bestTrade: number
    worstTrade: number
  }
  createdAt: string
}

// Mock data
const initialStrategies: Strategy[] = [
  {
    id: "ai-momentum-1",
    name: "AI Momentum Breakout Pro",
    description: "AI-powered momentum strategy using machine learning to identify high-probability breakouts",
    type: "AI Generated",
    status: "active",
    confidence: 94,
    winRate: 78,
    profitFactor: 2.4,
    signalsGenerated: 156,
    backtestResults: {
      totalTrades: 156,
      averageProfit: 3.2,
      averageLoss: -1.5,
      maxDrawdown: 12,
      sharpeRatio: 1.8,
      averageHoldingPeriod: 4.5,
      bestTrade: 12.5,
      worstTrade: -5.8,
    },
    createdAt: "2024-01-15",
  },
  {
    id: "ai-reversal-1",
    name: "Smart Mean Reversion",
    description: "Neural network-based mean reversion strategy with sentiment analysis",
    type: "AI Generated",
    status: "active",
    confidence: 87,
    winRate: 72,
    profitFactor: 1.9,
    signalsGenerated: 203,
    backtestResults: {
      totalTrades: 203,
      averageProfit: 2.8,
      averageLoss: -1.7,
      maxDrawdown: 8,
      sharpeRatio: 1.6,
      averageHoldingPeriod: 3.2,
      bestTrade: 9.8,
      worstTrade: -4.5,
    },
    createdAt: "2024-01-10",
  },
  {
    id: "custom-scalp-1",
    name: "Custom Scalping Bot",
    description: "High-frequency scalping strategy for intraday trading",
    type: "Custom",
    status: "paused",
    confidence: 82,
    winRate: 65,
    profitFactor: 1.7,
    signalsGenerated: 89,
    backtestResults: {
      totalTrades: 89,
      averageProfit: 1.5,
      averageLoss: -0.9,
      maxDrawdown: 15,
      sharpeRatio: 1.4,
      averageHoldingPeriod: 0.8,
      bestTrade: 5.2,
      worstTrade: -3.1,
    },
    createdAt: "2024-01-08",
  },
]

export default function StrategyLab() {
  const [strategies, setStrategies] = useState<Strategy[]>(initialStrategies)
  const [isCreateStrategyOpen, setIsCreateStrategyOpen] = useState(false)
  const [isBacktestOpen, setIsBacktestOpen] = useState(false)
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null)
  const [newStrategyName, setNewStrategyName] = useState("")
  const [newStrategyDescription, setNewStrategyDescription] = useState("")
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([])
  const [riskLevel, setRiskLevel] = useState([50])
  const [timeframe, setTimeframe] = useState("5min")
  const [isAIAnalyzing, setIsAIAnalyzing] = useState(false)
  const [activeTab, setActiveTab] = useState("all")

  const { toast } = useToast()

  const createAIStrategy = () => {
    if (!newStrategyName || !newStrategyDescription) {
      toast({
        title: "Missing Information",
        description: "Please provide strategy name and description",
        variant: "destructive",
      })
      return
    }

    setIsAIAnalyzing(true)

    // Simulate AI strategy creation
    setTimeout(() => {
      const newStrategy: Strategy = {
        id: `ai-${Date.now()}`,
        name: newStrategyName,
        description: newStrategyDescription,
        type: "AI Generated",
        status: "draft",
        confidence: Math.floor(Math.random() * 20) + 80,
        winRate: Math.floor(Math.random() * 30) + 60,
        profitFactor: Number.parseFloat((Math.random() * 2 + 1).toFixed(1)),
        signalsGenerated: Math.floor(Math.random() * 200) + 50,
        backtestResults: {
          totalTrades: Math.floor(Math.random() * 200) + 50,
          averageProfit: Number.parseFloat((Math.random() * 3 + 1).toFixed(1)),
          averageLoss: Number.parseFloat(-(Math.random() * 2 + 0.5).toFixed(1)),
          maxDrawdown: Math.floor(Math.random() * 15) + 5,
          sharpeRatio: Number.parseFloat((Math.random() * 1.5 + 1).toFixed(1)),
          averageHoldingPeriod: Number.parseFloat((Math.random() * 5 + 1).toFixed(1)),
          bestTrade: Number.parseFloat((Math.random() * 10 + 5).toFixed(1)),
          worstTrade: Number.parseFloat(-(Math.random() * 5 + 3).toFixed(1)),
        },
        createdAt: new Date().toLocaleDateString(),
      }

      setStrategies((prev) => [newStrategy, ...prev])
      setIsCreateStrategyOpen(false)
      setNewStrategyName("")
      setNewStrategyDescription("")
      setIsAIAnalyzing(false)

      toast({
        title: "AI Strategy Created",
        description: `${newStrategyName} has been generated and is ready for backtesting`,
      })
    }, 3000)
  }

  const toggleStrategyStatus = (strategyId: string) => {
    setStrategies((prev) =>
      prev.map((strategy) => {
        if (strategy.id === strategyId) {
          const newStatus = strategy.status === "active" ? "paused" : "active"
          toast({
            title: `Strategy ${newStatus === "active" ? "Activated" : "Paused"}`,
            description: `${strategy.name} is now ${newStatus}`,
          })
          return { ...strategy, status: newStatus }
        }
        return strategy
      }),
    )
  }

  const runBacktest = () => {
    if (!selectedStrategy) return

    toast({
      title: "Backtesting Started",
      description: `Running backtest for ${selectedStrategy.name}...`,
    })

    // Simulate backtesting
    setTimeout(() => {
      const updatedStrategy = {
        ...selectedStrategy,
        backtestResults: {
          ...selectedStrategy.backtestResults,
          totalTrades: selectedStrategy.backtestResults.totalTrades + Math.floor(Math.random() * 50),
          averageProfit: Number.parseFloat(
            (selectedStrategy.backtestResults.averageProfit * (1 + (Math.random() * 0.2 - 0.1))).toFixed(1),
          ),
          sharpeRatio: Number.parseFloat(
            (selectedStrategy.backtestResults.sharpeRatio * (1 + (Math.random() * 0.2 - 0.1))).toFixed(1),
          ),
        },
        winRate: Math.min(100, Math.max(0, selectedStrategy.winRate + Math.floor(Math.random() * 10 - 5))),
      }

      setStrategies((prev) =>
        prev.map((strategy) => (strategy.id === selectedStrategy.id ? updatedStrategy : strategy)),
      )
      setIsBacktestOpen(false)
      setSelectedStrategy(null)

      toast({
        title: "Backtesting Complete",
        description: "Strategy performance metrics have been updated",
      })
    }, 5000)
  }

  // Filter strategies based on tab
  const filteredStrategies = strategies.filter((strategy) => {
    if (activeTab === "active") return strategy.status === "active"
    if (activeTab === "paused") return strategy.status === "paused"
    if (activeTab === "draft") return strategy.status === "draft"
    return true
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">AI Strategy Lab</h2>
          <p className="text-gray-600">Create, test, and deploy AI-powered trading strategies</p>
        </div>
        <Dialog open={isCreateStrategyOpen} onOpenChange={setIsCreateStrategyOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create AI Strategy
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center">
                <Brain className="h-5 w-5 mr-2" />
                AI Strategy Generator
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              <div>
                <Label htmlFor="strategy-name">Strategy Name</Label>
                <Input
                  id="strategy-name"
                  placeholder="e.g., AI Momentum Breakout"
                  value={newStrategyName}
                  onChange={(e) => setNewStrategyName(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="strategy-description">Strategy Description</Label>
                <Textarea
                  id="strategy-description"
                  placeholder="Describe what your strategy should do..."
                  value={newStrategyDescription}
                  onChange={(e) => setNewStrategyDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div>
                <Label>Risk Level</Label>
                <div className="mt-2">
                  <Slider value={riskLevel} onValueChange={setRiskLevel} max={100} step={1} className="w-full" />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>Conservative</span>
                    <span>Moderate</span>
                    <span>Aggressive</span>
                  </div>
                </div>
              </div>

              <div>
                <Label>Timeframe</Label>
                <Select value={timeframe} onValueChange={setTimeframe}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1min">1 Minute</SelectItem>
                    <SelectItem value="5min">5 Minutes</SelectItem>
                    <SelectItem value="15min">15 Minutes</SelectItem>
                    <SelectItem value="1h">1 Hour</SelectItem>
                    <SelectItem value="4h">4 Hours</SelectItem>
                    <SelectItem value="1d">Daily</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Select Indicators</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["RSI", "MACD", "Moving Averages", "Bollinger Bands", "Volume", "Stochastic", "ATR", "Ichimoku"].map(
                    (indicator) => (
                      <div key={indicator} className="flex items-center space-x-2">
                        <Checkbox
                          id={`indicator-${indicator}`}
                          checked={selectedIndicators.includes(indicator)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedIndicators([...selectedIndicators, indicator])
                            } else {
                              setSelectedIndicators(selectedIndicators.filter((i) => i !== indicator))
                            }
                          }}
                        />
                        <Label htmlFor={`indicator-${indicator}`}>{indicator}</Label>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <Alert>
                <Cpu className="h-4 w-4" />
                <AlertDescription>
                  Our AI will analyze market patterns, technical indicators, and sentiment data to create a custom
                  strategy based on your requirements.
                </AlertDescription>
              </Alert>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateStrategyOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={createAIStrategy} disabled={isAIAnalyzing} className="bg-blue-600 hover:bg-blue-700">
                  {isAIAnalyzing ? (
                    <>
                      <Cpu className="h-4 w-4 mr-2 animate-spin" />
                      AI Analyzing...
                    </>
                  ) : (
                    <>
                      <Brain className="h-4 w-4 mr-2" />
                      Generate Strategy
                    </>
                  )}
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="all">All Strategies ({strategies.length})</TabsTrigger>
          <TabsTrigger value="active">Active ({strategies.filter((s) => s.status === "active").length})</TabsTrigger>
          <TabsTrigger value="paused">Paused ({strategies.filter((s) => s.status === "paused").length})</TabsTrigger>
          <TabsTrigger value="draft">Draft ({strategies.filter((s) => s.status === "draft").length})</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredStrategies.map((strategy) => (
          <Card key={strategy.id} className="overflow-hidden border border-gray-200">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold">{strategy.name}</h3>
                  <Badge
                    className={
                      strategy.status === "active"
                        ? "bg-green-500 text-white"
                        : strategy.status === "paused"
                          ? "bg-yellow-500 text-white"
                          : "bg-gray-500 text-white"
                    }
                  >
                    {strategy.status}
                  </Badge>
                </div>
                <Badge
                  variant="outline"
                  className={
                    strategy.type === "AI Generated" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                  }
                >
                  {strategy.type}
                </Badge>
              </div>

              <p className="text-gray-600 text-sm mb-6">{strategy.description}</p>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">AI Confidence:</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full"
                        style={{ width: `${strategy.confidence}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-purple-600">{strategy.confidence}%</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Win Rate:</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: `${strategy.winRate}%` }}></div>
                    </div>
                    <span className="text-sm font-medium text-green-600">{strategy.winRate}%</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Profit Factor:</span>
                  <span className="text-sm font-medium">{strategy.profitFactor}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Signals Generated:</span>
                  <span className="text-sm font-medium">{strategy.signalsGenerated}</span>
                </div>
              </div>

              <div className="flex space-x-2">
                {strategy.status === "active" ? (
                  <Button
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800"
                    onClick={() => toggleStrategyStatus(strategy.id)}
                  >
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                ) : (
                  <Button
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={() => toggleStrategyStatus(strategy.id)}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Activate
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedStrategy(strategy)
                    setIsBacktestOpen(true)
                  }}
                >
                  <LineChart className="h-4 w-4" />
                </Button>
                <Button variant="outline">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Backtest Dialog */}
      <Dialog open={isBacktestOpen} onOpenChange={setIsBacktestOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Backtest Strategy: {selectedStrategy?.name}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-4">Strategy Parameters</h4>
                <div className="space-y-4">
                  <div>
                    <Label>Timeframe</Label>
                    <Select defaultValue="1d">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1min">1 Minute</SelectItem>
                        <SelectItem value="5min">5 Minutes</SelectItem>
                        <SelectItem value="15min">15 Minutes</SelectItem>
                        <SelectItem value="1h">1 Hour</SelectItem>
                        <SelectItem value="4h">4 Hours</SelectItem>
                        <SelectItem value="1d">Daily</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Test Period</Label>
                    <Select defaultValue="6m">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1m">1 Month</SelectItem>
                        <SelectItem value="3m">3 Months</SelectItem>
                        <SelectItem value="6m">6 Months</SelectItem>
                        <SelectItem value="1y">1 Year</SelectItem>
                        <SelectItem value="3y">3 Years</SelectItem>
                        <SelectItem value="5y">5 Years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Initial Capital</Label>
                    <Input type="number" defaultValue="100000" />
                  </div>

                  <div>
                    <Label>Position Size (%)</Label>
                    <Input type="number" defaultValue="10" />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-4">Current Performance</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Win Rate:</span>
                    <span className="font-medium text-green-600">{selectedStrategy?.winRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Profit Factor:</span>
                    <span className="font-medium">{selectedStrategy?.profitFactor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Trades:</span>
                    <span className="font-medium">{selectedStrategy?.backtestResults.totalTrades}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average Profit:</span>
                    <span className="font-medium text-green-600">
                      +{selectedStrategy?.backtestResults.averageProfit}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average Loss:</span>
                    <span className="font-medium text-red-600">{selectedStrategy?.backtestResults.averageLoss}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Max Drawdown:</span>
                    <span className="font-medium text-red-600">{selectedStrategy?.backtestResults.maxDrawdown}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sharpe Ratio:</span>
                    <span className="font-medium">{selectedStrategy?.backtestResults.sharpeRatio}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[300px] bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Performance chart will appear here after running backtest</p>
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                Backtesting simulates how your strategy would have performed using historical market data. Past
                performance is not indicative of future results.
              </AlertDescription>
            </Alert>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsBacktestOpen(false)}>
                Cancel
              </Button>
              <Button onClick={runBacktest} className="bg-blue-600 hover:bg-blue-700">
                Run Backtest
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
