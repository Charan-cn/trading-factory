"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Eye, Settings, Plus, Trash2, LineChart, Clock, Info, Star, StarOff } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
} from "chart.js"

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

// Types
interface WatchlistStock {
  id: string
  symbol: string
  name: string
  sector: string
  price: number
  change: number
  changePercent: number
  volume: number
  favorite: boolean
  strategies: WatchlistStrategy[]
  alerts: number
  lastUpdate: string
  priceHistory: number[]
  technicals: {
    rsi: number
    macd: number
    ema20: number
    sma50: number
    sma200: number
    bollingerUpper: number
    bollingerLower: number
    atr: number
    adx: number
  }
}

interface WatchlistStrategy {
  id: string
  name: string
  enabled: boolean
  lastSignal: "BUY" | "SELL" | "HOLD" | null
  signalTime: string | null
  confidence: number
  profitLoss: number
  profitLossPercent: number
  alertSettings: {
    buySignals: boolean
    sellSignals: boolean
    priceTargets: boolean
    stopLoss: boolean
    minConfidence: number
  }
}

interface Strategy {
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
    totalTrades: number
    averageProfit: number
    averageLoss: number
    averageHoldingPeriod: number
    bestTrade: number
    worstTrade: number
  }
  signals: number
  status: "active" | "paused" | "draft"
  createdAt: string
}

// Mock data
const popularStocks = [
  { symbol: "RELIANCE", name: "Reliance Industries Ltd", sector: "Energy" },
  { symbol: "TCS", name: "Tata Consultancy Services", sector: "IT" },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd", sector: "Banking" },
  { symbol: "INFY", name: "Infosys Ltd", sector: "IT" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever", sector: "FMCG" },
  { symbol: "ICICIBANK", name: "ICICI Bank Ltd", sector: "Banking" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank", sector: "Banking" },
  { symbol: "SBIN", name: "State Bank of India", sector: "Banking" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd", sector: "Telecom" },
  { symbol: "ITC", name: "ITC Ltd", sector: "FMCG" },
]

const availableStrategies: Strategy[] = [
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
      totalTrades: 156,
      averageProfit: 3.2,
      averageLoss: -1.5,
      averageHoldingPeriod: 4.5,
      bestTrade: 12.5,
      worstTrade: -5.8,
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
      totalTrades: 203,
      averageProfit: 2.8,
      averageLoss: -1.7,
      averageHoldingPeriod: 3.2,
      bestTrade: 9.8,
      worstTrade: -4.5,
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
      totalTrades: 89,
      averageProfit: 1.5,
      averageLoss: -0.9,
      averageHoldingPeriod: 0.8,
      bestTrade: 5.2,
      worstTrade: -3.1,
    },
    signals: 89,
    status: "paused",
    createdAt: "2024-01-08",
  },
]

// Generate random price history
const generatePriceHistory = (basePrice: number, days = 30) => {
  const prices: number[] = []
  let price = basePrice

  for (let i = 0; i < days; i++) {
    price = price + (Math.random() - 0.5) * (price * 0.03)
    prices.push(Number.parseFloat(price.toFixed(2)))
  }

  return prices
}

// Generate dates for the last 30 days
const generateDates = (days = 30) => {
  const dates: string[] = []
  const today = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)
    dates.push(date.toLocaleDateString("en-US", { month: "short", day: "numeric" }))
  }

  return dates
}

// Initial watchlist data
const initialWatchlistData: WatchlistStock[] = [
  {
    id: "w1",
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    sector: "Energy",
    price: 2456.75,
    change: 23.45,
    changePercent: 0.96,
    volume: 2500000,
    favorite: true,
    strategies: [
      {
        id: "ai-momentum-1",
        name: "AI Momentum Breakout Pro",
        enabled: true,
        lastSignal: "BUY",
        signalTime: "10:30 AM",
        confidence: 94,
        profitLoss: 2345.5,
        profitLossPercent: 3.8,
        alertSettings: {
          buySignals: true,
          sellSignals: true,
          priceTargets: true,
          stopLoss: true,
          minConfidence: 80,
        },
      },
      {
        id: "ai-reversal-1",
        name: "Smart Mean Reversion",
        enabled: false,
        lastSignal: null,
        signalTime: null,
        confidence: 0,
        profitLoss: 0,
        profitLossPercent: 0,
        alertSettings: {
          buySignals: true,
          sellSignals: true,
          priceTargets: false,
          stopLoss: false,
          minConfidence: 70,
        },
      },
    ],
    alerts: 2,
    lastUpdate: "10:30:45",
    priceHistory: generatePriceHistory(2456.75),
    technicals: {
      rsi: 68.5,
      macd: 12.3,
      ema20: 2420.5,
      sma50: 2380.2,
      sma200: 2250.8,
      bollingerUpper: 2520.4,
      bollingerLower: 2380.6,
      atr: 45.2,
      adx: 28.5,
    },
  },
  {
    id: "w2",
    symbol: "TCS",
    name: "Tata Consultancy Services",
    sector: "IT",
    price: 3789.2,
    change: -15.8,
    changePercent: -0.42,
    volume: 1200000,
    favorite: false,
    strategies: [
      {
        id: "ai-reversal-1",
        name: "Smart Mean Reversion",
        enabled: true,
        lastSignal: "SELL",
        signalTime: "09:45 AM",
        confidence: 87,
        profitLoss: -850.25,
        profitLossPercent: -1.2,
        alertSettings: {
          buySignals: true,
          sellSignals: true,
          priceTargets: true,
          stopLoss: true,
          minConfidence: 75,
        },
      },
    ],
    alerts: 1,
    lastUpdate: "10:28:32",
    priceHistory: generatePriceHistory(3789.2),
    technicals: {
      rsi: 32.1,
      macd: -8.7,
      ema20: 3820.5,
      sma50: 3850.2,
      sma200: 3720.8,
      bollingerUpper: 3900.4,
      bollingerLower: 3750.6,
      atr: 65.8,
      adx: 22.3,
    },
  },
  {
    id: "w3",
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd",
    sector: "Banking",
    price: 1654.3,
    change: 8.9,
    changePercent: 0.54,
    volume: 3200000,
    favorite: true,
    strategies: [
      {
        id: "custom-scalp-1",
        name: "Custom Scalping Bot",
        enabled: true,
        lastSignal: "HOLD",
        signalTime: "10:15 AM",
        confidence: 76,
        profitLoss: 1250.75,
        profitLossPercent: 2.5,
        alertSettings: {
          buySignals: true,
          sellSignals: true,
          priceTargets: false,
          stopLoss: true,
          minConfidence: 60,
        },
      },
    ],
    alerts: 0,
    lastUpdate: "10:29:15",
    priceHistory: generatePriceHistory(1654.3),
    technicals: {
      rsi: 58.3,
      macd: 5.2,
      ema20: 1640.5,
      sma50: 1620.2,
      sma200: 1580.8,
      bollingerUpper: 1680.4,
      bollingerLower: 1620.6,
      atr: 25.8,
      adx: 24.7,
    },
  },
]

export default function EnhancedWatchlist() {
  const [watchlistStocks, setWatchlistStocks] = useState<WatchlistStock[]>(initialWatchlistData)
  const [isAddStockOpen, setIsAddStockOpen] = useState(false)
  const [isAddStrategyOpen, setIsAddStrategyOpen] = useState(false)
  const [selectedStock, setSelectedStock] = useState("")
  const [selectedStockForStrategy, setSelectedStockForStrategy] = useState<WatchlistStock | null>(null)
  const [selectedStrategies, setSelectedStrategies] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterSector, setFilterSector] = useState("all")
  const [filterStrategy, setFilterStrategy] = useState("all")
  const [filterFavorites, setFilterFavorites] = useState(false)
  const [activeTab, setActiveTab] = useState("all")
  const [selectedStockDetails, setSelectedStockDetails] = useState<WatchlistStock | null>(null)
  const [alertSettings, setAlertSettings] = useState({
    buySignals: true,
    sellSignals: true,
    priceTargets: false,
    stopLoss: false,
    minConfidence: 70,
  })
  const [minConfidence, setMinConfidence] = useState([70])
  const [chartTimeframe, setChartTimeframe] = useState("1M")

  const { toast } = useToast()

  // Dates for chart
  const chartDates = generateDates()

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWatchlistStocks((prev) =>
        prev.map((stock) => {
          // Update price with small random changes
          const priceChange = (Math.random() - 0.5) * (stock.price * 0.005)
          const newPrice = Number.parseFloat((stock.price + priceChange).toFixed(2))
          const newChange = Number.parseFloat((stock.change + priceChange).toFixed(2))
          const newChangePercent = Number.parseFloat(
            (stock.changePercent + (priceChange / stock.price) * 100).toFixed(2),
          )

          // Update price history
          const newPriceHistory = [...stock.priceHistory.slice(1), newPrice]

          // Update technicals with small changes
          const newTechnicals = {
            ...stock.technicals,
            rsi: Math.max(0, Math.min(100, stock.technicals.rsi + (Math.random() - 0.5) * 2)),
            macd: stock.technicals.macd + (Math.random() - 0.5) * 1,
            ema20: stock.technicals.ema20 + (Math.random() - 0.5) * 5,
          }

          // Occasionally update signals for enabled strategies
          const newStrategies = stock.strategies.map((strategy) => {
            if (strategy.enabled && Math.random() > 0.95) {
              const signals = ["BUY", "SELL", "HOLD"]
              const newSignal = signals[Math.floor(Math.random() * signals.length)] as "BUY" | "SELL" | "HOLD"
              const newConfidence = Math.floor(Math.random() * 20) + 75
              const newProfitLoss = strategy.profitLoss + (Math.random() - 0.4) * 200
              const newProfitLossPercent = strategy.profitLossPercent + (Math.random() - 0.4) * 0.5

              // Show toast for new signals
              if (strategy.alertSettings.buySignals && newSignal === "BUY") {
                toast({
                  title: `${stock.symbol}: BUY Signal`,
                  description: `${strategy.name} generated a BUY signal with ${newConfidence}% confidence`,
                })
              } else if (strategy.alertSettings.sellSignals && newSignal === "SELL") {
                toast({
                  title: `${stock.symbol}: SELL Signal`,
                  description: `${strategy.name} generated a SELL signal with ${newConfidence}% confidence`,
                })
              }

              return {
                ...strategy,
                lastSignal: newSignal,
                signalTime: new Date().toLocaleTimeString(),
                confidence: newConfidence,
                profitLoss: Number.parseFloat(newProfitLoss.toFixed(2)),
                profitLossPercent: Number.parseFloat(newProfitLossPercent.toFixed(2)),
              }
            }
            return strategy
          })

          return {
            ...stock,
            price: newPrice,
            change: newChange,
            changePercent: newChangePercent,
            priceHistory: newPriceHistory,
            technicals: newTechnicals,
            strategies: newStrategies,
            lastUpdate: new Date().toLocaleTimeString(),
          }
        }),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [toast])

  // Add stock to watchlist
  const addStockToWatchlist = () => {
    if (!selectedStock) {
      toast({
        title: "Missing Information",
        description: "Please select a stock",
        variant: "destructive",
      })
      return
    }

    // Check if stock already exists in watchlist
    if (watchlistStocks.some((stock) => stock.symbol === selectedStock)) {
      toast({
        title: "Stock Already in Watchlist",
        description: `${selectedStock} is already in your watchlist`,
        variant: "destructive",
      })
      return
    }

    // Find stock details from popular stocks
    const stockDetails = popularStocks.find((stock) => stock.symbol === selectedStock)
    if (!stockDetails) return

    // Create new stock with selected strategies
    const basePrice = 1000 + Math.random() * 3000
    const newStock: WatchlistStock = {
      id: `w-${Date.now()}`,
      symbol: stockDetails.symbol,
      name: stockDetails.name,
      sector: stockDetails.sector,
      price: Number.parseFloat(basePrice.toFixed(2)),
      change: Number.parseFloat((Math.random() * 20 - 10).toFixed(2)),
      changePercent: Number.parseFloat((Math.random() * 2 - 1).toFixed(2)),
      volume: Math.floor(Math.random() * 3000000) + 500000,
      favorite: false,
      strategies: selectedStrategies.map((strategyId) => {
        const strategy = availableStrategies.find((s) => s.id === strategyId)
        return {
          id: strategyId,
          name: strategy?.name || "Unknown Strategy",
          enabled: true,
          lastSignal: null,
          signalTime: null,
          confidence: 0,
          profitLoss: 0,
          profitLossPercent: 0,
          alertSettings: { ...alertSettings, minConfidence: minConfidence[0] },
        }
      }),
      alerts: 0,
      lastUpdate: new Date().toLocaleTimeString(),
      priceHistory: generatePriceHistory(basePrice),
      technicals: {
        rsi: Number.parseFloat((Math.random() * 70 + 15).toFixed(1)),
        macd: Number.parseFloat((Math.random() * 20 - 10).toFixed(1)),
        ema20: Number.parseFloat((basePrice * (1 + (Math.random() * 0.1 - 0.05))).toFixed(1)),
        sma50: Number.parseFloat((basePrice * (1 + (Math.random() * 0.15 - 0.075))).toFixed(1)),
        sma200: Number.parseFloat((basePrice * (1 + (Math.random() * 0.2 - 0.1))).toFixed(1)),
        bollingerUpper: Number.parseFloat((basePrice * 1.05).toFixed(1)),
        bollingerLower: Number.parseFloat((basePrice * 0.95).toFixed(1)),
        atr: Number.parseFloat((basePrice * 0.02).toFixed(1)),
        adx: Number.parseFloat((Math.random() * 40 + 10).toFixed(1)),
      },
    }

    setWatchlistStocks((prev) => [...prev, newStock])
    setIsAddStockOpen(false)
    setSelectedStock("")
    setSelectedStrategies([])

    toast({
      title: "Stock Added to Watchlist",
      description: `${stockDetails.symbol} has been added to your watchlist with ${selectedStrategies.length} strategies`,
    })
  }

  // Add strategy to existing stock
  const addStrategyToStock = () => {
    if (!selectedStockForStrategy) return

    const updatedWatchlist = watchlistStocks.map((stock) => {
      if (stock.id === selectedStockForStrategy.id) {
        // Add selected strategies that aren't already assigned to this stock
        const newStrategies = selectedStrategies
          .filter((strategyId) => !stock.strategies.some((s) => s.id === strategyId))
          .map((strategyId) => {
            const strategy = availableStrategies.find((s) => s.id === strategyId)
            return {
              id: strategyId,
              name: strategy?.name || "Unknown Strategy",
              enabled: true,
              lastSignal: null,
              signalTime: null,
              confidence: 0,
              profitLoss: 0,
              profitLossPercent: 0,
              alertSettings: { ...alertSettings, minConfidence: minConfidence[0] },
            }
          })

        return {
          ...stock,
          strategies: [...stock.strategies, ...newStrategies],
        }
      }
      return stock
    })

    setWatchlistStocks(updatedWatchlist)
    setIsAddStrategyOpen(false)
    setSelectedStockForStrategy(null)
    setSelectedStrategies([])

    toast({
      title: "Strategies Added",
      description: `${selectedStrategies.length} strategies added to ${selectedStockForStrategy.symbol}`,
    })
  }

  // Toggle favorite status
  const toggleFavorite = (stockId: string) => {
    setWatchlistStocks((prev) =>
      prev.map((stock) => (stock.id === stockId ? { ...stock, favorite: !stock.favorite } : stock)),
    )
  }

  // Toggle strategy enabled status
  const toggleStrategyEnabled = (stockId: string, strategyId: string) => {
    setWatchlistStocks((prev) =>
      prev.map((stock) => {
        if (stock.id === stockId) {
          return {
            ...stock,
            strategies: stock.strategies.map((strategy) =>
              strategy.id === strategyId ? { ...strategy, enabled: !strategy.enabled } : strategy,
            ),
          }
        }
        return stock
      }),
    )
  }

  // Remove stock from watchlist
  const removeStock = (stockId: string) => {
    setWatchlistStocks((prev) => prev.filter((stock) => stock.id !== stockId))
    setSelectedStockDetails(null)

    toast({
      title: "Stock Removed",
      description: "Stock has been removed from your watchlist",
    })
  }

  // Remove strategy from stock
  const removeStrategy = (stockId: string, strategyId: string) => {
    setWatchlistStocks((prev) =>
      prev.map((stock) => {
        if (stock.id === stockId) {
          return {
            ...stock,
            strategies: stock.strategies.filter((strategy) => strategy.id !== strategyId),
          }
        }
        return stock
      }),
    )

    if (selectedStockDetails?.id === stockId) {
      setSelectedStockDetails((prev) => {
        if (!prev) return null
        return {
          ...prev,
          strategies: prev.strategies.filter((strategy) => strategy.id !== strategyId),
        }
      })
    }

    toast({
      title: "Strategy Removed",
      description: "Strategy has been removed from this stock",
    })
  }

  // Update alert settings for a strategy
  const updateAlertSettings = (stockId: string, strategyId: string, settings: any) => {
    setWatchlistStocks((prev) =>
      prev.map((stock) => {
        if (stock.id === stockId) {
          return {
            ...stock,
            strategies: stock.strategies.map((strategy) =>
              strategy.id === strategyId
                ? {
                    ...strategy,
                    alertSettings: { ...strategy.alertSettings, ...settings },
                  }
                : strategy,
            ),
          }
        }
        return stock
      }),
    )

    if (selectedStockDetails?.id === stockId) {
      setSelectedStockDetails((prev) => {
        if (!prev) return null
        return {
          ...prev,
          strategies: prev.strategies.map((strategy) =>
            strategy.id === strategyId
              ? {
                  ...strategy,
                  alertSettings: { ...strategy.alertSettings, ...settings },
                }
              : strategy,
          ),
        }
      })
    }
  }

  // Filter stocks based on search, sector, strategy, and favorites
  const filteredStocks = watchlistStocks.filter((stock) => {
    // Filter by search term
    if (searchTerm && !stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !stock.name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }

    // Filter by sector
    if (filterSector !== "all" && stock.sector !== filterSector) {
      return false
    }

    // Filter by strategy
    if (filterStrategy !== "all" && !stock.strategies.some((s) => s.id === filterStrategy)) {
      return false
    }

    // Filter by favorites
    if (filterFavorites && !stock.favorite) {
      return false
    }

    // Filter by tab
    if (activeTab === "signals" && !stock.strategies.some((s) => s.lastSignal)) {
      return false
    }

    if (activeTab === "profitable" && !stock.strategies.some((s) => s.profitLoss > 0)) {
      return false
    }

    if (activeTab === "losing" && !stock.strategies.some((s) => s.profitLoss < 0)) {
      return false
    }

    return true
  })

  // Chart options
  const chartOptions: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: "index",
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
        },
        ticks: {
          callback: (value) => `₹${value}`,
        },
      },
    },
    interaction: {
      mode: "nearest",
      axis: "x",
      intersect: false,
    },
  }

  // Prepare chart data for selected stock
  const chartData = {
    labels: chartDates,
    datasets: [
      {
        label: selectedStockDetails?.symbol || "Price",
        data: selectedStockDetails?.priceHistory || [],
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.5)",
        tension: 0.1,
        pointRadius: 0,
        pointHoverRadius: 5,
      },
    ],
  }

  // If stock has EMA and SMA, add them to chart
  if (selectedStockDetails) {
    // Add EMA20
    chartData.datasets.push({
      label: "EMA 20",
      data: selectedStockDetails.priceHistory.map(
        (_, i) => selectedStockDetails.technicals.ema20 + (Math.random() - 0.5) * 10,
      ),
      borderColor: "rgb(16, 185, 129)",
      borderWidth: 1.5,
      pointRadius: 0,
      tension: 0.1,
    })

    // Add SMA50
    chartData.datasets.push({
      label: "SMA 50",
      data: selectedStockDetails.priceHistory.map(
        (_, i) => selectedStockDetails.technicals.sma50 + (Math.random() - 0.5) * 15,
      ),
      borderColor: "rgb(245, 158, 11)",
      borderWidth: 1.5,
      pointRadius: 0,
      tension: 0.1,
    })

    // Add Bollinger Bands
    chartData.datasets.push(
      {
        label: "Upper Band",
        data: selectedStockDetails.priceHistory.map(
          (price) => price * (1 + 0.02 + Math.random() * 0.01),
        ),
        borderColor: "rgba(239, 68, 68, 0.5)",
        borderWidth: 1,
        pointRadius: 0,
        tension: 0.1,
        borderDash: [5, 5],
      },
      {
        label: "Lower Band",
        data: selectedStockDetails.priceHistory.map(
          (price) => price * (1 - 0.02 - Math.random() * 0.01),
        ),
        borderColor: "rgba(239, 68, 68, 0.5)",
        borderWidth: 1,
        pointRadius: 0,
        tension: 0.1,
        borderDash: [5, 5],
      },
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Enhanced Watchlist</h2>
          <p className="text-gray-600">Monitor your favorite stocks with AI-powered strategies</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isAddStockOpen} onOpenChange={setIsAddStockOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Stock
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add Stock to Watchlist</DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="stock-select">Select Stock</Label>
                  <Select value={selectedStock} onValueChange={setSelectedStock}>
                    <SelectTrigger id="stock-select">
                      <SelectValue placeholder="Choose a stock" />
                    </SelectTrigger>
                    <SelectContent>
                      {popularStocks.map((stock) => (
                        <SelectItem key={stock.symbol} value={stock.symbol}>
                          {stock.symbol} - {stock.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Select Strategies</Label>
                  <div className="grid grid-cols-1 gap-3 mt-2">
                    {availableStrategies.map((strategy) => (
                      <div key={strategy.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`add-${strategy.id}`}
                          checked={selectedStrategies.includes(strategy.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedStrategies([...selectedStrategies, strategy.id])
                            } else {
                              setSelectedStrategies(selectedStrategies.filter((id) => id !== strategy.id))
                            }
                          }}
                        />
                        <Label htmlFor={`add-${strategy.id}`} className="flex-1">
                          <div>
                            <p className="font-medium">{strategy.name}</p>
                            <p className="text-sm text-gray-600">{strategy.description}</p>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Alert Settings</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="buy-signals"
                        checked={alertSettings.buySignals}
                        onCheckedChange={(checked) =>
                          setAlertSettings({ ...alertSettings, buySignals: !!checked })
                        }
                      />
                      <Label htmlFor="buy-signals">Buy Signals</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sell-signals"
                        checked={alertSettings.sellSignals}
                        onCheckedChange={(checked) =>
                          setAlertSettings({ ...alertSettings, sellSignals: !!checked })
                        }
                      />
                      <Label htmlFor="sell-signals">Sell Signals</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="price-targets"
                        checked={alertSettings.priceTargets}
                        onCheckedChange={(checked) =>
                          setAlertSettings({ ...alertSettings, priceTargets: !!checked })
                        }
                      />
                      <Label htmlFor="price-targets">Price Targets</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="stop-loss"
                        checked={alertSettings.stopLoss}
                        onCheckedChange={(checked) =>
                          setAlertSettings({ ...alertSettings, stopLoss: !!checked })
                        }
                      />
                      <Label htmlFor="stop-loss">Stop Loss</Label>
                    </div>
                  </div>

                  <div>
                    <Label>Minimum Confidence ({minConfidence}%)</Label>
                    <Slider
                      value={minConfidence}
                      onValueChange={setMinConfidence}
                      max={100}
                      step={5}
                      className="w-full mt-2"
                    />
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Selected strategies will monitor this stock in real-time and generate alerts based on your settings.
                  </AlertDescription>
                </Alert>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddStockOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addStockToWatchlist} className="bg-blue-600 hover:bg-blue-700">
                    Add to Watchlist
                  </Button>
                </DialogFooter>
              </div>
            </DialogContent>
          </Dialog>

          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Input
                  id="search"
                  placeholder="Search by symbol or name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Eye className="h-4 w-4" />
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="sector-filter">Sector</Label>
              <Select value={filterSector} onValueChange={setFilterSector}>
                <SelectTrigger id="sector-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sectors</SelectItem>
                  {Array.from(new Set(popularStocks.map((stock) => stock.sector))).map((sector) => (
                    <SelectItem key={sector} value={sector}>
                      {sector}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="strategy-filter">Strategy</Label>
              <Select value={filterStrategy} onValueChange={setFilterStrategy}>
                <SelectTrigger id="strategy-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Strategies</SelectItem>
                  {availableStrategies.map((strategy) => (
                    <SelectItem key={strategy.id} value={strategy.id}>
                      {strategy.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="favorites-only"
                  checked={filterFavorites}
                  onCheckedChange={(checked) => setFilterFavorites(!!checked)}
                />
                <Label htmlFor="favorites-only" className="flex items-center">
                  <Star className="h-4 w-4 mr-1 text-yellow-500" />
                  Favorites Only
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="all">All Stocks ({watchlistStocks.length})</TabsTrigger>
          <TabsTrigger value="signals">
            With Signals ({watchlistStocks.filter((s) => s.strategies.some((st) => st.lastSignal)).length})
          </TabsTrigger>
          <TabsTrigger value="profitable">
            Profitable ({watchlistStocks.filter((s) => s.strategies.some((st) => st.profitLoss > 0)).length})
          </TabsTrigger>
          <TabsTrigger value="losing">
            Losing ({watchlistStocks.filter((s) => s.strategies.some((st) => st.profitLoss < 0)).length})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Watchlist table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Watchlist ({filteredStocks.length} stocks)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[30px]"></TableHead>
                  <TableHead>Symbol</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Change</TableHead>
                  <TableHead>Strategies</TableHead>
                  <TableHead>Signals</TableHead>
                  <TableHead>P/L</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStocks.length > 0 ? (
                  filteredStocks.map((stock) => (
                    <TableRow key={stock.id} className="cursor-pointer hover:bg-gray-50">
                      <TableCell onClick={() => toggleFavorite(stock.id)}>
                        {stock.favorite ? (
                          <Star className="h-4 w-4 text-yellow-500" />
                        ) : (
                          <StarOff className="h-4 w-4 text-gray-300" />
                        )}
                      </TableCell>
                      <TableCell onClick={() => setSelectedStockDetails(stock)}>
                        <div>
                          <p className="font-medium">{stock.symbol}</p>
                          <p className="text-xs text-gray-500">{stock.sector}</p>
                        </div>
                      </TableCell>
                      <TableCell onClick={() => setSelectedStockDetails(stock)}>
                        <div>
                          <p className="font-medium">₹{stock.price.toFixed(2)}</p>
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="h-3 w-3 mr-1" />
                            {stock.lastUpdate}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell onClick={() => setSelectedStockDetails(stock)}>
                        <span className={stock.change >= 0 ? "text-green-600" : "text-red-600"}>
                          {stock.change >= 0 ? "+" : ""}
                          {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                        </span>
                      </TableCell>
                      <TableCell onClick={() => setSelectedStockDetails(stock)}>
                        <div className="space-y-1">
                          {stock.strategies.slice(0, 2).map((strategy) => (
                            <Badge
                              key={strategy.id}
                              variant="outline"
                              className={`text-xs ${strategy.enabled ? "" : "opacity-50"}`}
                            >
                              {strategy.name.split(" ")[0]}
                            </Badge>
                          ))}
                          {stock.strategies.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{stock.strategies.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell onClick={() => setSelectedStockDetails(stock)}>
                        <div className="space-y-1">
                          {stock.strategies
                            .filter((s) => s.lastSignal)
                            .slice(0, 2)
                            .map((strategy, idx) => (
                              <Badge
                                key={idx}
                                className={
                                  strategy.lastSignal === "BUY"
                                    ? "bg-green-500"
                                    : strategy.lastSignal === "SELL"
                                      ? "bg-red-500"
                                      : "bg-yellow-500"
                                }
                              >
                                {strategy.lastSignal}
                              </Badge>
                            ))}
                          {stock.strategies.filter((s) => s.lastSignal).length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{stock.strategies.filter((s) => s.lastSignal).length - 2} more
                            </Badge>
                          )}
                          {!stock.strategies.some((s) => s.lastSignal) && (
                            <span className="text-gray-400 text-sm">No signals</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell onClick={() => setSelectedStockDetails(stock)}>
                        {stock.strategies.some((s) => s.profitLoss !== 0) ? (
                          <div>
                            <p
                              className={
                                stock.strategies.reduce((sum, s) => sum + s.profitLoss, 0) >= 0
                                  ? "text-green-600 font-medium"
                                  : "text-red-600 font-medium"
                              }
                            >
                              {stock.strategies.reduce((sum, s) => sum + s.profitLoss, 0) >= 0 ? "+" : ""}
                              ₹{Math.abs(stock.strategies.reduce((sum, s) => sum + s.profitLoss, 0)).toFixed(2)}
                            </p>
                            <p
                              className={
                                stock.strategies.reduce((sum, s) => sum + s.profitLossPercent, 0) >= 0
                                  ? "text-green-600 text-xs"
                                  : "text-red-600 text-xs"
                              }
                            >
                              {stock.strategies.reduce((sum, s) => sum + s.profitLossPercent, 0) >= 0 ? "+" : ""}
                              {Math.abs(stock.strategies.reduce((sum, s) => sum + s.profitLossPercent, 0)).toFixed(2)}%
                            </p>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">No data</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button size="sm" variant="outline">
                                <Plus className="h-4 w-4" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-60">
                              <div className="space-y-2">
                                <h4 className="font-medium">Add Strategy</h4>
                                <p className="text-sm text-gray-600">Add a new strategy to {stock.symbol}</p>
                                <Button
                                  size="sm"
                                  className="w-full"
                                  onClick={() => {
                                    setSelectedStockForStrategy(stock)
                                    setIsAddStrategyOpen(true)
                                  }}
                                >
                                  <Plus className="h-4 w-4 mr-2" />
                                  Add Strategy
                                </Button>
                              </div>
                            </PopoverContent>
                          </Popover>
                          <Button size="sm" variant="outline" onClick={() => setSelectedStockDetails(stock)}>
                            <LineChart className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => removeStock(stock.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      No stocks found matching your filters
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Stock details */}
        <Card>
          {selectedStockDetails ? (
            <>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center space-x-2">
                      <CardTitle>{selectedStockDetails.symbol}</CardTitle>
                      {selectedStockDetails.favorite ? (
                        <Star className="h-4 w-4 text-yellow-500" />
                      ) : (
                        <StarOff className="h-4 w-4 text-gray-300" />
                      )}
                    </div>
                    <CardDescription>{selectedStockDetails.name}</CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold">₹{selectedStockDetails.price.toFixed(2)}</p>
                    <p
                      className={`text-sm ${
                        selectedStockDetails.change >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {selectedStockDetails.change >= 0 ? "+" : ""}
                      {selectedStockDetails.change.toFixed(2)} ({selectedStockDetails.changePercent.toFixed(2)}%)
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Chart */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium">Price Chart</h4>
                    <div className="flex space-x-1">
                      {["1D", "1W", "1M", "3M", "1Y"].map((tf) => (
                        <Button
                          key={tf}
                          size="sm"
                          variant={chartTimeframe === tf ? "default" : "outline"}
                          className={`px-2 py-1 h-7 text-xs ${
                            chartTimeframe === tf ? "bg-blue-600" : ""
                          }`}
                          onClick={() => setChartTimeframe(tf)}
                        >
                          {tf}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="h-[200px]">
                    <Line data={chartData} options={chartOptions} />
                  </div>
                </div>

                {/* Technical indicators */}
                <div>
                  <h4 className="font-medium mb-2">Technical Indicators</h4>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2 bg-gray-50 rounded-md">
                      <p className="text-xs text-gray-500">RSI</p>
                      <p
                        className={
                          selectedStockDetails.technicals.rsi > 70
                            ? "text-red-600 font-medium"
                            : selectedStockDetails.technicals.rsi < 30
                              ? "text-green-600 font-medium"
                              : "font-medium"
                        }
                      >
                        {selectedStockDetails.technicals.rsi.toFixed(1)}
                      </p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded-md">
                      <p className="text-xs text-gray-500">MACD</p>
                      <p
                        className={
                          selectedStockDetails.technicals.macd > 0
                            ? "text-green-600 font-medium"
                            : "text-red-600 font-medium"
                        }
                      >
                        {selectedStockDetails.technicals.macd.toFixed(1)}
                      </p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded-md">
                      <p className="text-xs text-gray-500">ADX</p>
                      <p className="font-medium">{selectedStockDetails.technicals.adx.toFixed(1)}</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded-md">
                      <p className="text-xs text-gray-500">EMA 20</p>
                      <p className="font-medium">₹{selectedStockDetails.technicals.ema20.toFixed(1)}</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded-md">
                      <p className="text-xs text-gray-500">SMA 50</p>
                      <p className="font-medium">₹{selectedStockDetails.technicals.sma50.toFixed(1)}</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded-md">
                      <p className="text-xs text-gray-500">SMA 200</p>
                      <p className="font-medium">₹{selectedStockDetails.technicals.sma200.toFixed(1)}</p>
                    </div>
                  </div>
                </div>

                {/* Strategies */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium">Applied Strategies</h4>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedStockForStrategy(selectedStockDetails)
                        setIsAddStrategyOpen(true)
                      }}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>

                  {selectedStockDetails.strategies.length > 0 ? (
                    <div className="space-y-3">
                      {selectedStockDetails.strategies.map((strategy) => (
                        <div key={strategy.id} className="border rounded-lg p-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="flex items-center space-x-2">
                                <h5 className="font-medium">{strategy.name}</h5>
                                <Switch
                                  checked={strategy.enabled}
                                  onCheckedChange={() =>
                                    toggleStrategyEnabled(selectedStockDetails.id, strategy.id)
                                  }
                                  className="scale-75"
                                />
                              </div>
                              {strategy.lastSignal && (
                                <div className="flex items-center mt-1">
                                  <Badge
                                    className={
                                      strategy.lastSignal === "BUY"
                                        ? "bg-green-500 mr-2"
                                        : strategy.lastSignal === "SELL"
                                          ? "bg-red-500 mr-2"
                                          : "bg-yellow-500 mr-2"
                                    }
                                  >
                                    {strategy.lastSignal}
                                  </Badge>
                                  <span className="text-xs text-gray-500">{strategy.signalTime}</span>
                                </div>
                              )}
                            </div>
                            <div className="text-right">
                              {strategy.profitLoss !== 0 && (
                                <>
                                  <p
                                    className={
                                      strategy.profitLoss >= 0
                                        ? "text-green-600 font-medium"
                                        : "text-red-600 font-medium"
                                    }
                                  >
                                    {strategy.profitLoss >= 0 ? "+" : ""}₹{Math.abs(strategy.profitLoss).toFixed(2)}
                                  </p>
                                  <p
                                    className={
                                      strategy.profitLossPercent >= 0
                                        ? "text-green-600 text-xs"
                                        : "text-red-600 text-xs"
                                    }
                                  >
                                    {strategy.profitLossPercent >= 0 ? "+" : ""}
                                    {Math.abs(strategy.profitLossPercent).toFixed(2)}%
                                  </p>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="mt-2 pt-2 border-t">
                            <div className="flex justify-between items-center">
                              <p className="text-xs text-gray-500">Alert Settings</p>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                                    <Settings className="h-3 w-3" />
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-80">
                                  <div className="space-y-4">
                                    <h4 className="font-medium">Alert Settings</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                      <div className="flex items-center space-x-2">
                                        <Checkbox
                                          id={`buy-${strategy.id}`}
                                          checked={strategy.alertSettings.buySignals}
                                          onCheckedChange={(checked) =>
                                            updateAlertSettings(selectedStockDetails.id, strategy.id, {
                                              buySignals: !!checked,
                                            })
                                          }
                                        />
                                        <Label htmlFor={`buy-${strategy.id}`}>Buy Signals</Label>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <Checkbox
                                          id={`sell-${strategy.id}`}
                                          checked={strategy.alertSettings.sellSignals}
                                          onCheckedChange={(checked) =>
                                            updateAlertSettings(selectedStockDetails.id, strategy.id, {
                                              sellSignals: !!checked,
                                            })
                                          }
                                        />
                                        <Label htmlFor={`sell-${strategy.id}`}>Sell Signals</Label>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <Checkbox
                                          id={`price-${strategy.id}`}
                                          checked={strategy.alertSettings.priceTargets}
                                          onCheckedChange={(checked) =>
                                            updateAlertSettings(selectedStockDetails.id, strategy.id, {
                                              priceTargets: !!checked,
                                            })
                                          }
                                        />
                                        <Label htmlFor={`price-${strategy.id}`}>Price Targets</Label>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <Checkbox
                                          id={`stop-${strategy.id}`}
                                          checked={strategy.alertSettings.stopLoss}
                                          onCheckedChange={(checked) =>
                                            updateAlertSettings(selectedStockDetails.id, strategy.id, {
                                              stopLoss: !!checked,
                                            })
                                          }
                                        />
                                        <Label htmlFor={`stop-${strategy.id}`}>Stop Loss</Label>
                                      </div>
                                    </div>
                                    <div>
                                      <Label>Min Confidence: {strategy.alertSettings.minConfidence}%</Label>
                                      <Slider
                                        value={[strategy.alertSettings.minConfidence]}
                                        onValueChange={(value) =>
                                          updateAlertSettings(selectedStockDetails.id, strategy.id, {
                                            minConfidence: value[0],
                                          })
                                        }
                                        max={100}
                                        step={5}
                                        className="w-full mt-2"
                                      />
                                    </div>
                                  </div>
                                </PopoverContent>
                              </Popover>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {strategy.alertSettings.buySignals && (
                                <Badge variant="outline" className="text-xs">
                                  Buy
                                </Badge>
                              )}
                              {strategy.alertSettings.sellSignals && (
                                <Badge variant="outline" className="text-xs">
                                  Sell
                                </Badge>
                              )}
                              {strategy.alertSettings.priceTargets && (
                                <Badge variant="outline" className="text-xs">
                                  Targets
                                </Badge>
                              )}
                              {strategy.alertSettings.stopLoss && (
                                <Badge variant="outline" className="text-xs">
                                  Stop Loss
                                </Badge>
                              )}
                              <Badge variant="outline" className="text-xs">
                                {strategy.alertSettings.minConfidence}% Conf
                              </Badge>
                            </div>
                          </div>

                          <div className="mt-2 flex justify-end">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => removeStrategy(selectedStockDetails.i\
