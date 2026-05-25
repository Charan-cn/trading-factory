"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { motion } from "framer-motion"
import {
  Bot,
  Zap,
  Brain,
  Eye,
  Bell,
  TrendingUp,
  Play,
  Pause,
  Settings,
  Plus,
  Trash2,
  Edit,
  DollarSign,
  BarChart3,
  Target,
  Shield,
  Cpu,
  Activity,
  LineChart,
  PieChart,
  Filter,
  Bookmark,
  Lightbulb,
  Rocket,
  Globe,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Volume2,
  Clock,
  Radio,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Types
interface AIStrategy {
  id: string
  name: string
  description: string
  type: "ai-generated" | "custom" | "template"
  confidence: number
  backtestResults: {
    winRate: number
    profitFactor: number
    maxDrawdown: number
    sharpeRatio: number
  }
  signals: number
  status: "active" | "paused" | "draft"
  createdAt: string
}

interface WatchlistItem {
  id: string
  symbol: string
  strategy: string
  currentPrice: number
  change: number
  changePercent: number
  lastSignal?: "BUY" | "SELL" | null
  signalTime?: string
  alertsEnabled: boolean
  confidence: number
}

interface AIInsight {
  id: string
  type: "market_sentiment" | "strategy_recommendation" | "risk_alert" | "opportunity"
  title: string
  description: string
  confidence: number
  timestamp: string
  actionable: boolean
}

interface BreakoutStock {
  id: string
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  avgVolume: number
  volumeRatio: number
  breakoutType: "resistance" | "support" | "range"
  breakoutLevel: number
  strength: "weak" | "moderate" | "strong"
  timeframe: string
  rsi: number
  macd: number
  bollinger: "upper" | "lower" | "middle"
  timestamp: string
}

interface LiveMarketStock {
  id: string
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  high: number
  low: number
  open: number
  strategies: string[]
  alerts: number
  lastUpdate: string
}

interface StrategyAlert {
  id: string
  symbol: string
  strategy: string
  type: "BUY" | "SELL" | "HOLD"
  price: number
  confidence: number
  timestamp: string
  conditions: string[]
}

// Mock data
const aiStrategies: AIStrategy[] = [
  {
    id: "ai-momentum-1",
    name: "AI Momentum Breakout Pro",
    description: "AI-powered momentum strategy using machine learning to identify high-probability breakouts",
    type: "ai-generated",
    confidence: 94,
    backtestResults: {
      winRate: 78,
      profitFactor: 2.4,
      maxDrawdown: 12,
      sharpeRatio: 1.8,
    },
    signals: 156,
    status: "active",
    createdAt: "2024-01-15",
  },
  {
    id: "ai-reversal-1",
    name: "Smart Mean Reversion",
    description: "Neural network-based mean reversion strategy with sentiment analysis",
    type: "ai-generated",
    confidence: 87,
    backtestResults: {
      winRate: 72,
      profitFactor: 1.9,
      maxDrawdown: 8,
      sharpeRatio: 1.6,
    },
    signals: 203,
    status: "active",
    createdAt: "2024-01-10",
  },
  {
    id: "custom-scalp-1",
    name: "Custom Scalping Bot",
    description: "High-frequency scalping strategy for intraday trading",
    type: "custom",
    confidence: 82,
    backtestResults: {
      winRate: 65,
      profitFactor: 1.7,
      maxDrawdown: 15,
      sharpeRatio: 1.4,
    },
    signals: 89,
    status: "paused",
    createdAt: "2024-01-08",
  },
]

const breakoutStocks: BreakoutStock[] = [
  {
    id: "b1",
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    price: 2456.75,
    change: 45.3,
    changePercent: 1.88,
    volume: 2500000,
    avgVolume: 1800000,
    volumeRatio: 1.39,
    breakoutType: "resistance",
    breakoutLevel: 2420.0,
    strength: "strong",
    timeframe: "Daily",
    rsi: 68.5,
    macd: 12.3,
    bollinger: "upper",
    timestamp: "10:30 AM",
  },
  {
    id: "b2",
    symbol: "TCS",
    name: "Tata Consultancy Services",
    price: 3789.2,
    change: -25.8,
    changePercent: -0.68,
    volume: 1200000,
    avgVolume: 900000,
    volumeRatio: 1.33,
    breakoutType: "support",
    breakoutLevel: 3800.0,
    strength: "moderate",
    timeframe: "4H",
    rsi: 32.1,
    macd: -8.7,
    bollinger: "lower",
    timestamp: "10:25 AM",
  },
  {
    id: "b3",
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd",
    price: 1654.3,
    change: 28.9,
    changePercent: 1.78,
    volume: 3200000,
    avgVolume: 2100000,
    volumeRatio: 1.52,
    breakoutType: "range",
    breakoutLevel: 1640.0,
    strength: "strong",
    timeframe: "1H",
    rsi: 72.3,
    macd: 15.6,
    bollinger: "upper",
    timestamp: "10:28 AM",
  },
  {
    id: "b4",
    symbol: "INFY",
    name: "Infosys Ltd",
    price: 1456.8,
    change: 18.5,
    changePercent: 1.29,
    volume: 1800000,
    avgVolume: 1400000,
    volumeRatio: 1.29,
    breakoutType: "resistance",
    breakoutLevel: 1445.0,
    strength: "moderate",
    timeframe: "Daily",
    rsi: 65.2,
    macd: 8.9,
    bollinger: "middle",
    timestamp: "10:32 AM",
  },
]

const liveMarketStocks: LiveMarketStock[] = [
  {
    id: "lm1",
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    price: 2456.75,
    change: 45.3,
    changePercent: 1.88,
    volume: 2500000,
    high: 2465.0,
    low: 2420.5,
    open: 2425.0,
    strategies: ["AI Momentum Breakout Pro", "Smart Mean Reversion"],
    alerts: 3,
    lastUpdate: "10:30:45",
  },
  {
    id: "lm2",
    symbol: "TCS",
    name: "Tata Consultancy Services",
    price: 3789.2,
    change: -25.8,
    changePercent: -0.68,
    volume: 1200000,
    high: 3820.0,
    low: 3785.0,
    open: 3815.0,
    strategies: ["Smart Mean Reversion"],
    alerts: 1,
    lastUpdate: "10:30:42",
  },
  {
    id: "lm3",
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd",
    price: 1654.3,
    change: 28.9,
    changePercent: 1.78,
    volume: 3200000,
    high: 1658.0,
    low: 1635.0,
    open: 1640.0,
    strategies: ["AI Momentum Breakout Pro", "Custom Scalping Bot"],
    alerts: 2,
    lastUpdate: "10:30:48",
  },
]

const strategyAlerts: StrategyAlert[] = [
  {
    id: "sa1",
    symbol: "RELIANCE",
    strategy: "AI Momentum Breakout Pro",
    type: "BUY",
    price: 2456.75,
    confidence: 94,
    timestamp: "10:30 AM",
    conditions: ["Price broke above resistance", "Volume surge detected", "RSI showing momentum"],
  },
  {
    id: "sa2",
    symbol: "TCS",
    strategy: "Smart Mean Reversion",
    type: "SELL",
    price: 3789.2,
    confidence: 87,
    timestamp: "10:25 AM",
    conditions: ["Price below support", "RSI oversold", "MACD bearish crossover"],
  },
]

const watchlistData: WatchlistItem[] = [
  {
    id: "w1",
    symbol: "RELIANCE",
    strategy: "AI Momentum Breakout Pro",
    currentPrice: 2456.75,
    change: 23.45,
    changePercent: 0.96,
    lastSignal: "BUY",
    signalTime: "10:30 AM",
    alertsEnabled: true,
    confidence: 94,
  },
  {
    id: "w2",
    symbol: "TCS",
    strategy: "Smart Mean Reversion",
    currentPrice: 3789.2,
    change: -15.8,
    changePercent: -0.42,
    lastSignal: "SELL",
    signalTime: "09:45 AM",
    alertsEnabled: true,
    confidence: 87,
  },
  {
    id: "w3",
    symbol: "HDFCBANK",
    strategy: "AI Momentum Breakout Pro",
    currentPrice: 1654.3,
    change: 8.9,
    changePercent: 0.54,
    lastSignal: null,
    alertsEnabled: false,
    confidence: 76,
  },
]

const alertsData: {
  id: string
  type: string
  symbol: string
  message: string
  timestamp: string
  priority: string
  read: boolean
}[] = [
  {
    id: "a1",
    type: "signal",
    symbol: "RELIANCE",
    message: "Strong BUY signal detected with 94% confidence",
    timestamp: "10:30 AM",
    priority: "high",
    read: false,
  },
  {
    id: "a2",
    type: "signal",
    symbol: "TCS",
    message: "SELL signal triggered - Mean reversion opportunity",
    timestamp: "09:45 AM",
    priority: "medium",
    read: false,
  },
  {
    id: "a3",
    type: "price",
    symbol: "INFY",
    message: "Price crossed above resistance level ₹1,450",
    timestamp: "09:15 AM",
    priority: "medium",
    read: true,
  },
]

const aiInsights: AIInsight[] = [
  {
    id: "i1",
    type: "market_sentiment",
    title: "Bullish Market Sentiment Detected",
    description: "AI analysis shows 78% bullish sentiment across IT sector stocks",
    confidence: 85,
    timestamp: "2 hours ago",
    actionable: true,
  },
  {
    id: "i2",
    type: "strategy_recommendation",
    title: "Momentum Strategy Performing Well",
    description: "Your AI Momentum strategy is outperforming market by 12%",
    confidence: 92,
    timestamp: "4 hours ago",
    actionable: false,
  },
  {
    id: "i3",
    type: "opportunity",
    title: "New Breakout Opportunity",
    description: "HDFC Bank showing strong breakout patterns with high volume",
    confidence: 88,
    timestamp: "6 hours ago",
    actionable: true,
  },
]

export default function AIAlgoTradingPlatform() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isStrategyLabOpen, setIsStrategyLabOpen] = useState(false)
  const [isAddStockOpen, setIsAddStockOpen] = useState(false)
  const [newStrategyName, setNewStrategyName] = useState("")
  const [newStrategyDescription, setNewStrategyDescription] = useState("")
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([])
  const [riskLevel, setRiskLevel] = useState([50])
  const [timeframe, setTimeframe] = useState("5min")
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(watchlistData)
  const [alerts, setAlerts] =
    useState<
      {
        id: string
        type: string
        symbol: string
        message: string
        timestamp: string
        priority: string
        read: boolean
      }[]
    >(alertsData)
  const [strategies, setStrategies] = useState<AIStrategy[]>(aiStrategies)
  const [insights] = useState<AIInsight[]>(aiInsights)
  const [isAIAnalyzing, setIsAIAnalyzing] = useState(false)
  const [breakouts, setBreakouts] = useState<BreakoutStock[]>(breakoutStocks)
  const [liveMarket, setLiveMarket] = useState<LiveMarketStock[]>(liveMarketStocks)
  const [breakoutFilters, setBreakoutFilters] = useState({
    type: "all",
    strength: "all",
    timeframe: "all",
    minVolume: 0,
  })
  const [selectedStock, setSelectedStock] = useState("")
  const [selectedStrategiesForStock, setSelectedStrategiesForStock] = useState<string[]>([])

  const { toast } = useToast()

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update watchlist prices
      setWatchlist((prev) =>
        prev.map((item) => ({
          ...item,
          currentPrice: item.currentPrice + (Math.random() - 0.5) * 10,
          change: item.change + (Math.random() - 0.5) * 5,
          changePercent: item.changePercent + (Math.random() - 0.5) * 0.5,
        })),
      )

      // Update breakout stocks
      setBreakouts((prev) =>
        prev.map((stock) => ({
          ...stock,
          price: stock.price + (Math.random() - 0.5) * 20,
          change: stock.change + (Math.random() - 0.5) * 10,
          changePercent: stock.changePercent + (Math.random() - 0.5) * 1,
          volume: stock.volume + Math.floor((Math.random() - 0.5) * 100000),
          rsi: Math.max(0, Math.min(100, stock.rsi + (Math.random() - 0.5) * 5)),
        })),
      )

      // Update live market
      setLiveMarket((prev) =>
        prev.map((stock) => ({
          ...stock,
          price: stock.price + (Math.random() - 0.5) * 15,
          change: stock.change + (Math.random() - 0.5) * 8,
          changePercent: stock.changePercent + (Math.random() - 0.5) * 0.8,
          volume: stock.volume + Math.floor((Math.random() - 0.5) * 50000),
          lastUpdate: new Date().toLocaleTimeString(),
        })),
      )

      // Occasionally add new alerts
      if (Math.random() > 0.9) {
        const newAlert = {
          id: `alert-${Date.now()}`,
          type: "signal",
          symbol: watchlistData[Math.floor(Math.random() * watchlistData.length)].symbol,
          message: `New ${Math.random() > 0.5 ? "BUY" : "SELL"} signal detected`,
          timestamp: new Date().toLocaleTimeString(),
          priority: "medium",
          read: false,
        }
        setAlerts((prev) => [newAlert, ...prev.slice(0, 9)])
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [])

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
      const newStrategy: AIStrategy = {
        id: `ai-${Date.now()}`,
        name: newStrategyName,
        description: newStrategyDescription,
        type: "ai-generated",
        confidence: Math.floor(Math.random() * 20) + 80,
        backtestResults: {
          winRate: Math.floor(Math.random() * 30) + 60,
          profitFactor: Number.parseFloat((Math.random() * 2 + 1).toFixed(1)),
          maxDrawdown: Math.floor(Math.random() * 15) + 5,
          sharpeRatio: Number.parseFloat((Math.random() * 1.5 + 1).toFixed(1)),
        },
        signals: Math.floor(Math.random() * 200) + 50,
        status: "draft",
        createdAt: new Date().toLocaleDateString(),
      }

      setStrategies((prev) => [newStrategy, ...prev])
      setIsStrategyLabOpen(false)
      setNewStrategyName("")
      setNewStrategyDescription("")
      setIsAIAnalyzing(false)

      toast({
        title: "AI Strategy Created",
        description: `${newStrategyName} has been generated and is ready for backtesting`,
      })
    }, 3000)
  }

  const addStockToLiveMarket = () => {
    if (!selectedStock || selectedStrategiesForStock.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please select a stock and at least one strategy",
        variant: "destructive",
      })
      return
    }

    const newStock: LiveMarketStock = {
      id: `lm-${Date.now()}`,
      symbol: selectedStock,
      name: `${selectedStock} Ltd`,
      price: 1000 + Math.random() * 2000,
      change: (Math.random() - 0.5) * 50,
      changePercent: (Math.random() - 0.5) * 3,
      volume: Math.floor(Math.random() * 2000000) + 500000,
      high: 0,
      low: 0,
      open: 0,
      strategies: selectedStrategiesForStock,
      alerts: 0,
      lastUpdate: new Date().toLocaleTimeString(),
    }

    setLiveMarket((prev) => [newStock, ...prev])
    setIsAddStockOpen(false)
    setSelectedStock("")
    setSelectedStrategiesForStock([])

    toast({
      title: "Stock Added to Live Market",
      description: `${selectedStock} is now being monitored with ${selectedStrategiesForStock.length} strategies`,
    })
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

  const toggleWatchlistAlert = (itemId: string) => {
    setWatchlist((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, alertsEnabled: !item.alertsEnabled } : item)),
    )
  }

  const markAlertAsRead = (alertId: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, read: true } : alert)))
  }

  const getBreakoutIcon = (type: string) => {
    switch (type) {
      case "resistance":
        return <ArrowUp className="h-4 w-4 text-green-600" />
      case "support":
        return <ArrowDown className="h-4 w-4 text-red-600" />
      case "range":
        return <BarChart3 className="h-4 w-4 text-blue-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case "strong":
        return "text-green-600 bg-green-50"
      case "moderate":
        return "text-yellow-600 bg-yellow-50"
      case "weak":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const filteredBreakouts = breakouts.filter((stock) => {
    if (breakoutFilters.type !== "all" && stock.breakoutType !== breakoutFilters.type) return false
    if (breakoutFilters.strength !== "all" && stock.strength !== breakoutFilters.strength) return false
    if (breakoutFilters.timeframe !== "all" && stock.timeframe !== breakoutFilters.timeframe) return false
    if (stock.volume < breakoutFilters.minVolume) return false
    return true
  })

  const unreadAlertsCount = alerts.filter((alert) => !alert.read).length
  const activeStrategiesCount = strategies.filter((s) => s.status === "active").length
  const totalSignalsToday = strategies.reduce(
    (sum, s) => sum + (s.status === "active" ? Math.floor(Math.random() * 10) : 0),
    0,
  )

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <Brain className="h-4 w-4 mr-2" />
              AI-Powered Algo Trading Platform
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Next-Generation AI Trading Platform</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Harness the power of artificial intelligence to create, test, and deploy sophisticated trading strategies.
              Get real-time alerts, AI insights, and automated execution.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100">Active Strategies</p>
                    <p className="text-3xl font-bold">{activeStrategiesCount}</p>
                  </div>
                  <Bot className="h-10 w-10 text-blue-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100">Signals Today</p>
                    <p className="text-3xl font-bold">{totalSignalsToday}</p>
                  </div>
                  <Zap className="h-10 w-10 text-green-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100">Breakouts Today</p>
                    <p className="text-3xl font-bold">{breakouts.length}</p>
                  </div>
                  <TrendingUp className="h-10 w-10 text-purple-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100">Live Stocks</p>
                    <p className="text-3xl font-bold">{liveMarket.length}</p>
                  </div>
                  <Radio className="h-10 w-10 text-orange-200" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Platform */}
          <Card className="shadow-2xl border-0">
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="border-b bg-gray-50 px-6 py-4">
                  <TabsList className="grid w-full grid-cols-8 bg-white">
                    <TabsTrigger value="dashboard" className="flex items-center">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Dashboard
                    </TabsTrigger>
                    <TabsTrigger value="breakouts" className="flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Breakouts
                    </TabsTrigger>
                    <TabsTrigger value="live-market" className="flex items-center">
                      <Radio className="h-4 w-4 mr-2" />
                      Live Market
                    </TabsTrigger>
                    <TabsTrigger value="strategy-lab" className="flex items-center">
                      <Brain className="h-4 w-4 mr-2" />
                      Strategy Lab
                    </TabsTrigger>
                    <TabsTrigger value="watchlist" className="flex items-center">
                      <Eye className="h-4 w-4 mr-2" />
                      Watchlist
                    </TabsTrigger>
                    <TabsTrigger value="alerts" className="flex items-center">
                      <Bell className="h-4 w-4 mr-2" />
                      Alerts
                      {unreadAlertsCount > 0 && (
                        <Badge className="ml-2 bg-red-500 text-white text-xs">{unreadAlertsCount}</Badge>
                      )}
                    </TabsTrigger>
                    <TabsTrigger value="ai-insights" className="flex items-center">
                      <Lightbulb className="h-4 w-4 mr-2" />
                      AI Insights
                    </TabsTrigger>
                    <TabsTrigger value="portfolio" className="flex items-center">
                      <PieChart className="h-4 w-4 mr-2" />
                      Portfolio
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* Dashboard Tab */}
                <TabsContent value="dashboard" className="p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Activity className="h-5 w-5 mr-2" />
                          Live Strategy Performance
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {strategies
                            .filter((s) => s.status === "active")
                            .map((strategy) => (
                              <div
                                key={strategy.id}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                              >
                                <div>
                                  <h4 className="font-medium">{strategy.name}</h4>
                                  <p className="text-sm text-gray-600">Confidence: {strategy.confidence}%</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm text-green-600 font-medium">
                                    +{strategy.backtestResults.winRate}% Win Rate
                                  </p>
                                  <Badge className="bg-green-500">
                                    <Zap className="h-3 w-3 mr-1" />
                                    Active
                                  </Badge>
                                </div>
                              </div>
                            ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <TrendingUp className="h-5 w-5 mr-2" />
                          Recent Breakouts
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {breakouts.slice(0, 3).map((stock) => (
                            <div key={stock.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                {getBreakoutIcon(stock.breakoutType)}
                                <div>
                                  <p className="font-medium">{stock.symbol}</p>
                                  <p className="text-sm text-gray-600">{stock.breakoutType} breakout</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-medium">₹{stock.price.toFixed(2)}</p>
                                <p className={`text-sm ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                                  {stock.change >= 0 ? "+" : ""}
                                  {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Globe className="h-5 w-5 mr-2" />
                        Market Overview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                          <p className="text-sm text-gray-600">Market Sentiment</p>
                          <p className="text-2xl font-bold text-blue-600">Bullish</p>
                          <p className="text-xs text-gray-500">78% confidence</p>
                        </div>
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <p className="text-sm text-gray-600">Active Trades</p>
                          <p className="text-2xl font-bold text-green-600">12</p>
                          <p className="text-xs text-gray-500">Across 8 stocks</p>
                        </div>
                        <div className="text-center p-4 bg-purple-50 rounded-lg">
                          <p className="text-sm text-gray-600">AI Accuracy</p>
                          <p className="text-2xl font-bold text-purple-600">94%</p>
                          <p className="text-xs text-gray-500">Last 30 days</p>
                        </div>
                        <div className="text-center p-4 bg-orange-50 rounded-lg">
                          <p className="text-sm text-gray-600">Total P&L</p>
                          <p className="text-2xl font-bold text-orange-600">+₹45,230</p>
                          <p className="text-xs text-gray-500">This month</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Breakouts Tab */}
                <TabsContent value="breakouts" className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-bold">Price Breakouts Scanner</h3>
                      <p className="text-gray-600">Real-time breakout detection with technical analysis</p>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh Scan
                    </Button>
                  </div>

                  {/* Filters */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Filter className="h-5 w-5 mr-2" />
                        Scan Filters
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <Label>Breakout Type</Label>
                          <Select
                            value={breakoutFilters.type}
                            onValueChange={(value) => setBreakoutFilters({ ...breakoutFilters, type: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Types</SelectItem>
                              <SelectItem value="resistance">Resistance Breakout</SelectItem>
                              <SelectItem value="support">Support Breakdown</SelectItem>
                              <SelectItem value="range">Range Breakout</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Strength</Label>
                          <Select
                            value={breakoutFilters.strength}
                            onValueChange={(value) => setBreakoutFilters({ ...breakoutFilters, strength: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Strengths</SelectItem>
                              <SelectItem value="strong">Strong</SelectItem>
                              <SelectItem value="moderate">Moderate</SelectItem>
                              <SelectItem value="weak">Weak</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Timeframe</Label>
                          <Select
                            value={breakoutFilters.timeframe}
                            onValueChange={(value) => setBreakoutFilters({ ...breakoutFilters, timeframe: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Timeframes</SelectItem>
                              <SelectItem value="1H">1 Hour</SelectItem>
                              <SelectItem value="4H">4 Hours</SelectItem>
                              <SelectItem value="Daily">Daily</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Min Volume</Label>
                          <Input
                            type="number"
                            placeholder="0"
                            value={breakoutFilters.minVolume}
                            onChange={(e) =>
                              setBreakoutFilters({ ...breakoutFilters, minVolume: Number(e.target.value) })
                            }
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Breakouts Table */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Detected Breakouts ({filteredBreakouts.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Symbol</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Change</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Strength</TableHead>
                            <TableHead>Volume</TableHead>
                            <TableHead>RSI</TableHead>
                            <TableHead>MACD</TableHead>
                            <TableHead>Time</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredBreakouts.map((stock) => (
                            <TableRow key={stock.id}>
                              <TableCell>
                                <div>
                                  <p className="font-medium">{stock.symbol}</p>
                                  <p className="text-xs text-gray-500">{stock.name}</p>
                                </div>
                              </TableCell>
                              <TableCell>₹{stock.price.toFixed(2)}</TableCell>
                              <TableCell>
                                <span className={stock.change >= 0 ? "text-green-600" : "text-red-600"}>
                                  {stock.change >= 0 ? "+" : ""}
                                  {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                                </span>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  {getBreakoutIcon(stock.breakoutType)}
                                  <span className="capitalize">{stock.breakoutType}</span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge className={getStrengthColor(stock.strength)}>{stock.strength}</Badge>
                              </TableCell>
                              <TableCell>
                                <div>
                                  <p className="text-sm">{(stock.volume / 1000000).toFixed(2)}M</p>
                                  <p className="text-xs text-gray-500">{stock.volumeRatio.toFixed(2)}x avg</p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <span
                                  className={
                                    stock.rsi > 70
                                      ? "text-red-600"
                                      : stock.rsi < 30
                                        ? "text-green-600"
                                        : "text-gray-600"
                                  }
                                >
                                  {stock.rsi.toFixed(1)}
                                </span>
                              </TableCell>
                              <TableCell>
                                <span className={stock.macd > 0 ? "text-green-600" : "text-red-600"}>
                                  {stock.macd.toFixed(1)}
                                </span>
                              </TableCell>
                              <TableCell>{stock.timestamp}</TableCell>
                              <TableCell>
                                <div className="flex space-x-1">
                                  <Button size="sm" variant="outline">
                                    <LineChart className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Live Market Tab */}
                <TabsContent value="live-market" className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-bold">Live Market Monitor</h3>
                      <p className="text-gray-600">Real-time monitoring with multiple strategies per stock</p>
                    </div>
                    <Dialog open={isAddStockOpen} onOpenChange={setIsAddStockOpen}>
                      <DialogTrigger asChild>
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Stock
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Add Stock to Live Market</DialogTitle>
                        </DialogHeader>

                        <div className="space-y-6">
                          <div>
                            <Label htmlFor="stock-symbol">Stock Symbol</Label>
                            <Input
                              id="stock-symbol"
                              placeholder="e.g., RELIANCE, TCS, INFY"
                              value={selectedStock}
                              onChange={(e) => setSelectedStock(e.target.value.toUpperCase())}
                            />
                          </div>

                          <div>
                            <Label>Select Strategies</Label>
                            <div className="grid grid-cols-1 gap-3 mt-2">
                              {strategies.map((strategy) => (
                                <div key={strategy.id} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={strategy.id}
                                    checked={selectedStrategiesForStock.includes(strategy.id)}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        setSelectedStrategiesForStock([...selectedStrategiesForStock, strategy.id])
                                      } else {
                                        setSelectedStrategiesForStock(
                                          selectedStrategiesForStock.filter((id) => id !== strategy.id),
                                        )
                                      }
                                    }}
                                  />
                                  <Label htmlFor={strategy.id} className="flex-1">
                                    <div>
                                      <p className="font-medium">{strategy.name}</p>
                                      <p className="text-sm text-gray-600">{strategy.description}</p>
                                    </div>
                                  </Label>
                                </div>
                              ))}
                            </div>
                          </div>

                          <Alert>
                            <Radio className="h-4 w-4" />
                            <AlertDescription>
                              Selected strategies will monitor this stock in real-time and generate alerts when
                              conditions are met.
                            </AlertDescription>
                          </Alert>

                          <div className="flex justify-end space-x-2">
                            <Button variant="outline" onClick={() => setIsAddStockOpen(false)}>
                              Cancel
                            </Button>
                            <Button onClick={addStockToLiveMarket} className="bg-blue-600 hover:bg-blue-700">
                              Add to Live Market
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {/* Live Market Table */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>Live Stocks ({liveMarket.length})</span>
                        <Badge className="bg-green-500">
                          <Radio className="h-3 w-3 mr-1" />
                          Live
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Symbol</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Change</TableHead>
                            <TableHead>Volume</TableHead>
                            <TableHead>High/Low</TableHead>
                            <TableHead>Strategies</TableHead>
                            <TableHead>Alerts</TableHead>
                            <TableHead>Last Update</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {liveMarket.map((stock) => (
                            <TableRow key={stock.id}>
                              <TableCell>
                                <div>
                                  <p className="font-medium">{stock.symbol}</p>
                                  <p className="text-xs text-gray-500">{stock.name}</p>
                                </div>
                              </TableCell>
                              <TableCell>₹{stock.price.toFixed(2)}</TableCell>
                              <TableCell>
                                <span className={stock.change >= 0 ? "text-green-600" : "text-red-600"}>
                                  {stock.change >= 0 ? "+" : ""}
                                  {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                                </span>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-1">
                                  <Volume2 className="h-3 w-3 text-gray-400" />
                                  <span className="text-sm">{(stock.volume / 1000000).toFixed(2)}M</span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="text-sm">
                                  <p className="text-green-600">H: ₹{stock.high.toFixed(2)}</p>
                                  <p className="text-red-600">L: ₹{stock.low.toFixed(2)}</p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="space-y-1">
                                  {stock.strategies.slice(0, 2).map((strategy, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {strategy.split(" ")[0]}
                                    </Badge>
                                  ))}
                                  {stock.strategies.length > 2 && (
                                    <Badge variant="outline" className="text-xs">
                                      +{stock.strategies.length - 2} more
                                    </Badge>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell>
                                {stock.alerts > 0 ? (
                                  <Badge className="bg-red-500">{stock.alerts} alerts</Badge>
                                ) : (
                                  <span className="text-gray-400">No alerts</span>
                                )}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3 text-gray-400" />
                                  <span className="text-xs">{stock.lastUpdate}</span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-1">
                                  <Button size="sm" variant="outline">
                                    <LineChart className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Settings className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>

                  {/* Strategy Alerts */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Bell className="h-5 w-5 mr-2" />
                        Strategy Alerts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {strategyAlerts.map((alert) => (
                          <div key={alert.id} className="p-4 border rounded-lg">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start space-x-3">
                                <Badge className={alert.type === "BUY" ? "bg-green-500" : "bg-red-500"}>
                                  {alert.type}
                                </Badge>
                                <div>
                                  <h4 className="font-medium">
                                    {alert.symbol} - {alert.strategy}
                                  </h4>
                                  <p className="text-sm text-gray-600">Price: ₹{alert.price.toFixed(2)}</p>
                                  <p className="text-sm text-gray-600">Confidence: {alert.confidence}%</p>
                                  <div className="mt-2">
                                    <p className="text-xs text-gray-500">Conditions met:</p>
                                    <ul className="text-xs text-gray-600 list-disc list-inside">
                                      {alert.conditions.map((condition, index) => (
                                        <li key={index}>{condition}</li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-sm text-gray-500">{alert.timestamp}</p>
                                <Button size="sm" className="mt-2">
                                  Execute Trade
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Strategy Lab Tab */}
                <TabsContent value="strategy-lab" className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-bold">AI Strategy Lab</h3>
                      <p className="text-gray-600">Create, test, and deploy AI-powered trading strategies</p>
                    </div>
                    <Dialog open={isStrategyLabOpen} onOpenChange={setIsStrategyLabOpen}>
                      <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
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
                              <Slider
                                value={riskLevel}
                                onValueChange={setRiskLevel}
                                max={100}
                                step={1}
                                className="w-full"
                              />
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

                          <Alert>
                            <Cpu className="h-4 w-4" />
                            <AlertDescription>
                              Our AI will analyze market patterns, technical indicators, and sentiment data to create a
                              custom strategy based on your requirements.
                            </AlertDescription>
                          </Alert>

                          <div className="flex justify-end space-x-2">
                            <Button variant="outline" onClick={() => setIsStrategyLabOpen(false)}>
                              Cancel
                            </Button>
                            <Button
                              onClick={createAIStrategy}
                              disabled={isAIAnalyzing}
                              className="bg-gradient-to-r from-blue-600 to-purple-600"
                            >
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
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {strategies.map((strategy) => (
                      <Card key={strategy.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg">{strategy.name}</CardTitle>
                              <Badge
                                className={
                                  strategy.type === "ai-generated"
                                    ? "bg-purple-100 text-purple-800"
                                    : strategy.type === "custom"
                                      ? "bg-blue-100 text-blue-800"
                                      : "bg-gray-100 text-gray-800"
                                }
                              >
                                {strategy.type === "ai-generated"
                                  ? "AI Generated"
                                  : strategy.type === "custom"
                                    ? "Custom"
                                    : "Template"}
                              </Badge>
                            </div>
                            <Badge
                              className={
                                strategy.status === "active"
                                  ? "bg-green-500"
                                  : strategy.status === "paused"
                                    ? "bg-yellow-500"
                                    : "bg-gray-500"
                              }
                            >
                              {strategy.status}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-600 mb-4">{strategy.description}</p>

                          <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-sm">
                              <span>AI Confidence:</span>
                              <span className="font-medium text-purple-600">{strategy.confidence}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Win Rate:</span>
                              <span className="font-medium text-green-600">{strategy.backtestResults.winRate}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Profit Factor:</span>
                              <span className="font-medium">{strategy.backtestResults.profitFactor}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Signals Generated:</span>
                              <span className="font-medium">{strategy.signals}</span>
                            </div>
                          </div>

                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant={strategy.status === "active" ? "secondary" : "default"}
                              onClick={() => toggleStrategyStatus(strategy.id)}
                              className="flex-1"
                            >
                              {strategy.status === "active" ? (
                                <Pause className="h-4 w-4 mr-1" />
                              ) : (
                                <Play className="h-4 w-4 mr-1" />
                              )}
                              {strategy.status === "active" ? "Pause" : "Activate"}
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Settings className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Watchlist Tab */}
                <TabsContent value="watchlist" className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-bold">Smart Watchlist</h3>
                      <p className="text-gray-600">Monitor stocks with AI-powered alerts and signals</p>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Stock
                    </Button>
                  </div>

                  <Card>
                    <CardContent className="pt-6">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Symbol</TableHead>
                            <TableHead>Strategy</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Change</TableHead>
                            <TableHead>Last Signal</TableHead>
                            <TableHead>Confidence</TableHead>
                            <TableHead>Alerts</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {watchlist.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell className="font-medium">{item.symbol}</TableCell>
                              <TableCell className="text-sm text-gray-600">{item.strategy}</TableCell>
                              <TableCell>₹{item.currentPrice.toFixed(2)}</TableCell>
                              <TableCell>
                                <span className={item.change >= 0 ? "text-green-600" : "text-red-600"}>
                                  {item.change >= 0 ? "+" : ""}
                                  {item.change.toFixed(2)} ({item.changePercent.toFixed(2)}%)
                                </span>
                              </TableCell>
                              <TableCell>
                                {item.lastSignal ? (
                                  <div className="flex items-center space-x-2">
                                    <Badge className={item.lastSignal === "BUY" ? "bg-green-500" : "bg-red-500"}>
                                      {item.lastSignal}
                                    </Badge>
                                    <span className="text-xs text-gray-500">{item.signalTime}</span>
                                  </div>
                                ) : (
                                  <span className="text-gray-400">No signal</span>
                                )}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  <div className="w-12 bg-gray-200 rounded-full h-2">
                                    <div
                                      className="bg-purple-600 h-2 rounded-full"
                                      style={{ width: `${item.confidence}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-sm">{item.confidence}%</span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Switch
                                  checked={item.alertsEnabled}
                                  onCheckedChange={() => toggleWatchlistAlert(item.id)}
                                />
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-1">
                                  <Button size="sm" variant="outline">
                                    <LineChart className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Alerts Tab */}
                <TabsContent value="alerts" className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-bold">Smart Alerts</h3>
                      <p className="text-gray-600">Real-time notifications for trading opportunities</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                      <Button variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {alerts.map((alert) => (
                      <Card
                        key={alert.id}
                        className={`cursor-pointer transition-all ${
                          !alert.read ? "border-blue-200 bg-blue-50" : "border-gray-200"
                        }`}
                        onClick={() => markAlertAsRead(alert.id)}
                      >
                        <CardContent className="pt-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-3">
                              <div
                                className={`p-2 rounded-full ${
                                  alert.type === "signal"
                                    ? "bg-blue-100"
                                    : alert.type === "price"
                                      ? "bg-green-100"
                                      : alert.type === "volume"
                                        ? "bg-purple-100"
                                        : "bg-orange-100"
                                }`}
                              >
                                {alert.type === "signal" ? (
                                  <Zap className="h-4 w-4 text-blue-600" />
                                ) : alert.type === "price" ? (
                                  <TrendingUp className="h-4 w-4 text-green-600" />
                                ) : alert.type === "volume" ? (
                                  <BarChart3 className="h-4 w-4 text-purple-600" />
                                ) : (
                                  <Bell className="h-4 w-4 text-orange-600" />
                                )}
                              </div>
                              <div>
                                <div className="flex items-center space-x-2">
                                  <h4 className="font-medium">{alert.symbol}</h4>
                                  <Badge
                                    className={
                                      alert.priority === "high"
                                        ? "bg-red-100 text-red-800"
                                        : alert.priority === "medium"
                                          ? "bg-yellow-100 text-yellow-800"
                                          : "bg-gray-100 text-gray-800"
                                    }
                                  >
                                    {alert.priority}
                                  </Badge>
                                  {!alert.read && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                                </div>
                                <p className="text-gray-600 mt-1">{alert.message}</p>
                                <p className="text-sm text-gray-500 mt-1">{alert.timestamp}</p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <Bookmark className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* AI Insights Tab */}
                <TabsContent value="ai-insights" className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-bold">AI Market Insights</h3>
                      <p className="text-gray-600">Powered by machine learning and sentiment analysis</p>
                    </div>
                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      <Rocket className="h-4 w-4 mr-2" />
                      Generate New Insights
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {insights.map((insight) => (
                      <Card key={insight.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-2">
                              <div
                                className={`p-2 rounded-full ${
                                  insight.type === "market_sentiment"
                                    ? "bg-blue-100"
                                    : insight.type === "strategy_recommendation"
                                      ? "bg-green-100"
                                      : insight.type === "risk_alert"
                                        ? "bg-red-100"
                                        : "bg-purple-100"
                                }`}
                              >
                                {insight.type === "market_sentiment" ? (
                                  <Globe className="h-4 w-4 text-blue-600" />
                                ) : insight.type === "strategy_recommendation" ? (
                                  <Target className="h-4 w-4 text-green-600" />
                                ) : insight.type === "risk_alert" ? (
                                  <Shield className="h-4 w-4 text-red-600" />
                                ) : (
                                  <Lightbulb className="h-4 w-4 text-purple-600" />
                                )}
                              </div>
                              <div>
                                <CardTitle className="text-lg">{insight.title}</CardTitle>
                                <p className="text-sm text-gray-500">{insight.timestamp}</p>
                              </div>
                            </div>
                            <Badge className="bg-purple-100 text-purple-800">{insight.confidence}% confidence</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600 mb-4">{insight.description}</p>
                          {insight.actionable && (
                            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                              Take Action
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Portfolio Tab */}
                <TabsContent value="portfolio" className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-bold">AI Portfolio Management</h3>
                      <p className="text-gray-600">Automated portfolio optimization and risk management</p>
                    </div>
                    <Button className="bg-green-600 hover:bg-green-700">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Optimize Portfolio
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Total Portfolio Value</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-3xl font-bold text-green-600">₹2,45,680</p>
                        <p className="text-sm text-green-600">+₹12,340 (+5.3%) today</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Active Positions</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-3xl font-bold">8</p>
                        <p className="text-sm text-gray-600">Across 6 strategies</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Risk Score</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-3xl font-bold text-yellow-600">Medium</p>
                        <p className="text-sm text-gray-600">AI-optimized risk level</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Portfolio Allocation</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { name: "RELIANCE", allocation: 25, value: "₹61,420", change: "+2.3%" },
                          { name: "TCS", allocation: 20, value: "₹49,136", change: "-0.8%" },
                          { name: "HDFCBANK", allocation: 18, value: "₹44,222", change: "+1.2%" },
                          { name: "INFY", allocation: 15, value: "₹36,852", change: "+3.1%" },
                          { name: "Others", allocation: 22, value: "₹54,050", change: "+1.8%" },
                        ].map((stock, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{ width: `${stock.allocation}%` }}
                                ></div>
                              </div>
                              <span className="font-medium">{stock.name}</span>
                              <span className="text-sm text-gray-600">{stock.allocation}%</span>
                            </div>
                            <div className="text-right">
                              <p className="font-medium">{stock.value}</p>
                              <p
                                className={`text-sm ${stock.change.startsWith("+") ? "text-green-600" : "text-red-600"}`}
                              >
                                {stock.change}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
