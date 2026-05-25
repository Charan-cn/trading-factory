"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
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
import { motion } from "framer-motion"
import { ArrowUp, ArrowDown, TrendingUp, Activity, Bot, Zap, AlertTriangle, Info } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

// Define strategy types
type Strategy = "ma-crossover" | "rsi" | "macd" | "bollinger" | "breakout" | "vwap"

// Define trade types
type TradeType = "BUY" | "SELL"

// Define trade interface
interface Trade {
  type: TradeType
  price: number
  date: string
  strategy: Strategy
}

// Popular Indian stocks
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
]

// Generate 30 days of stock prices
const generateStockPrices = () => {
  const prices: number[] = []
  let price = 100 + Math.random() * 20

  for (let i = 0; i < 30; i++) {
    // Add some randomness to the price
    price = price + (Math.random() - 0.5) * 5
    prices.push(Number.parseFloat(price.toFixed(2)))
  }

  return prices
}

// Generate dates for the last 30 days
const generateDates = () => {
  const dates: string[] = []
  const today = new Date()

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)
    dates.push(date.toLocaleDateString("en-US", { month: "short", day: "numeric" }))
  }

  return dates
}

// Generate indicator values based on strategy
const generateIndicatorValues = (prices: number[], strategy: Strategy) => {
  switch (strategy) {
    case "ma-crossover":
      // Simple 5-day and 10-day moving averages
      const ma5 = prices.map((_, i) => {
        if (i < 4) return null
        const sum = prices.slice(i - 4, i + 1).reduce((a, b) => a + b, 0)
        return Number.parseFloat((sum / 5).toFixed(2))
      })

      const ma10 = prices.map((_, i) => {
        if (i < 9) return null
        const sum = prices.slice(i - 9, i + 1).reduce((a, b) => a + b, 0)
        return Number.parseFloat((sum / 10).toFixed(2))
      })

      return { ma5, ma10 }

    case "rsi":
      // Simplified RSI calculation
      const rsi = prices.map((price, i) => {
        if (i < 14) return null

        let gains = 0
        let losses = 0

        for (let j = i - 13; j <= i; j++) {
          const change = prices[j] - prices[j - 1]
          if (change >= 0) {
            gains += change
          } else {
            losses -= change
          }
        }

        const avgGain = gains / 14
        const avgLoss = losses / 14

        if (avgLoss === 0) return 100

        const rs = avgGain / avgLoss
        return Number.parseFloat((100 - 100 / (1 + rs)).toFixed(2))
      })

      return { rsi }

    case "macd":
      // Simplified MACD calculation
      const ema12 = prices.map((price, i) => {
        if (i === 0) return price
        const k = 2 / (12 + 1)
        return Number.parseFloat((price * k + ema12[i - 1] * (1 - k)).toFixed(2))
      })

      const ema26 = prices.map((price, i) => {
        if (i === 0) return price
        const k = 2 / (26 + 1)
        return Number.parseFloat((price * k + ema26[i - 1] * (1 - k)).toFixed(2))
      })

      const macd = ema12.map((value, i) => {
        return Number.parseFloat((value - ema26[i]).toFixed(2))
      })

      const signal = macd.map((value, i) => {
        if (i === 0) return value
        const k = 2 / (9 + 1)
        return Number.parseFloat((value * k + signal[i - 1] * (1 - k)).toFixed(2))
      })

      return { macd, signal }

    case "bollinger":
      // Simplified Bollinger Bands calculation
      const sma20 = prices.map((_, i) => {
        if (i < 19) return null
        const sum = prices.slice(i - 19, i + 1).reduce((a, b) => a + b, 0)
        return Number.parseFloat((sum / 20).toFixed(2))
      })

      const stdDev = sma20.map((sma, i) => {
        if (sma === null) return null
        const slice = prices.slice(i - 19, i + 1)
        const squaredDiffs = slice.map((price) => Math.pow(price - sma, 2))
        const variance = squaredDiffs.reduce((a, b) => a + b, 0) / 20
        return Number.parseFloat(Math.sqrt(variance).toFixed(2))
      })

      const upperBand = sma20.map((sma, i) => {
        if (sma === null) return null
        return Number.parseFloat((sma + 2 * stdDev[i]).toFixed(2))
      })

      const lowerBand = sma20.map((sma, i) => {
        if (sma === null) return null
        return Number.parseFloat((sma - 2 * stdDev[i]).toFixed(2))
      })

      return { sma: sma20, upperBand, lowerBand }

    case "breakout":
      // Simplified breakout calculation (using 10-day high/low)
      const resistance = prices.map((_, i) => {
        if (i < 9) return null
        return Number.parseFloat(Math.max(...prices.slice(i - 9, i + 1)).toFixed(2))
      })

      const support = prices.map((_, i) => {
        if (i < 9) return null
        return Number.parseFloat(Math.min(...prices.slice(i - 9, i + 1)).toFixed(2))
      })

      return { resistance, support }

    case "vwap":
      // Simplified VWAP calculation (using random volume)
      const volumes = prices.map(() => Math.floor(Math.random() * 1000) + 500)

      const cumulativePV = prices.map((price, i) => {
        if (i === 0) return price * volumes[i]
        return cumulativePV[i - 1] + price * volumes[i]
      })

      const cumulativeVolume = volumes.map((volume, i) => {
        if (i === 0) return volume
        return cumulativeVolume[i - 1] + volume
      })

      const vwap = cumulativePV.map((pv, i) => {
        return Number.parseFloat((pv / cumulativeVolume[i]).toFixed(2))
      })

      return { vwap }
  }
}

// Generate trading signals based on strategy
const generateSignals = (prices: number[], strategy: Strategy, indicators: any) => {
  const buySignals: number[] = []
  const sellSignals: number[] = []

  switch (strategy) {
    case "ma-crossover":
      // Buy when 5-day MA crosses above 10-day MA, sell when it crosses below
      for (let i = 10; i < prices.length; i++) {
        if (indicators.ma5[i] > indicators.ma10[i] && indicators.ma5[i - 1] <= indicators.ma10[i - 1]) {
          buySignals.push(i)
        } else if (indicators.ma5[i] < indicators.ma10[i] && indicators.ma5[i - 1] >= indicators.ma10[i - 1]) {
          sellSignals.push(i)
        }
      }
      break

    case "rsi":
      // Buy when RSI crosses above 30, sell when it crosses above 70
      for (let i = 15; i < prices.length; i++) {
        if (indicators.rsi[i] > 30 && indicators.rsi[i - 1] <= 30) {
          buySignals.push(i)
        } else if (indicators.rsi[i] > 70 && indicators.rsi[i - 1] <= 70) {
          sellSignals.push(i)
        }
      }
      break

    case "macd":
      // Buy when MACD crosses above signal line, sell when it crosses below
      for (let i = 1; i < prices.length; i++) {
        if (indicators.macd[i] > indicators.signal[i] && indicators.macd[i - 1] <= indicators.signal[i - 1]) {
          buySignals.push(i)
        } else if (indicators.macd[i] < indicators.signal[i] && indicators.macd[i - 1] >= indicators.signal[i - 1]) {
          sellSignals.push(i)
        }
      }
      break

    case "bollinger":
      // Buy when price touches lower band, sell when it touches upper band
      for (let i = 20; i < prices.length; i++) {
        if (prices[i] <= indicators.lowerBand[i] && prices[i - 1] > indicators.lowerBand[i - 1]) {
          buySignals.push(i)
        } else if (prices[i] >= indicators.upperBand[i] && prices[i - 1] < indicators.upperBand[i - 1]) {
          sellSignals.push(i)
        }
      }
      break

    case "breakout":
      // Buy when price breaks above resistance, sell when it breaks below support
      for (let i = 10; i < prices.length; i++) {
        if (prices[i] > indicators.resistance[i - 1]) {
          buySignals.push(i)
        } else if (prices[i] < indicators.support[i - 1]) {
          sellSignals.push(i)
        }
      }
      break

    case "vwap":
      // Buy when price crosses above VWAP, sell when it crosses below
      for (let i = 1; i < prices.length; i++) {
        if (prices[i] > indicators.vwap[i] && prices[i - 1] <= indicators.vwap[i - 1]) {
          buySignals.push(i)
        } else if (prices[i] < indicators.vwap[i] && prices[i - 1] >= indicators.vwap[i - 1]) {
          sellSignals.push(i)
        }
      }
      break
  }

  return { buySignals, sellSignals }
}

// Generate trades based on signals
const generateTrades = (
  prices: number[],
  dates: string[],
  buySignals: number[],
  sellSignals: number[],
  strategy: Strategy,
) => {
  const trades: Trade[] = []
  let inPosition = false

  // Sort all signals chronologically
  const allSignals = [
    ...buySignals.map((index) => ({ index, type: "BUY" as TradeType })),
    ...sellSignals.map((index) => ({ index, type: "SELL" as TradeType })),
  ]

  allSignals.sort((a, b) => a.index - b.index)

  // Process signals in order
  for (const signal of allSignals) {
    if (signal.type === "BUY" && !inPosition) {
      trades.push({
        type: "BUY",
        price: prices[signal.index],
        date: dates[signal.index],
        strategy,
      })
      inPosition = true
    } else if (signal.type === "SELL" && inPosition) {
      trades.push({
        type: "SELL",
        price: prices[signal.index],
        date: dates[signal.index],
        strategy,
      })
      inPosition = false
    }
  }

  return { trades, inPosition }
}

export default function TradingStrategySection() {
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy>("ma-crossover")
  const [currentPosition, setCurrentPosition] = useState<boolean>(false)
  const [algoTradingEnabled, setAlgoTradingEnabled] = useState<boolean>(false)
  const [selectedStock, setSelectedStock] = useState<string>("RELIANCE")
  const [algoStatus, setAlgoStatus] = useState<"idle" | "running" | "paused">("idle")
  const [lastSignal, setLastSignal] = useState<TradeType | null>(null)
  const [signalTime, setSignalTime] = useState<string | null>(null)

  const { toast } = useToast()

  // Generate stock data
  const stockPrices = useMemo(() => generateStockPrices(), [])
  const dates = useMemo(() => generateDates(), [])

  // Generate indicators based on selected strategy
  const indicators = useMemo(
    () => generateIndicatorValues(stockPrices, selectedStrategy),
    [stockPrices, selectedStrategy],
  )

  // Generate signals based on selected strategy
  const { buySignals, sellSignals } = useMemo(
    () => generateSignals(stockPrices, selectedStrategy, indicators),
    [stockPrices, selectedStrategy, indicators],
  )

  // Generate trades based on signals
  const { trades, inPosition } = useMemo(
    () => generateTrades(stockPrices, dates, buySignals, sellSignals, selectedStrategy),
    [stockPrices, dates, buySignals, sellSignals, selectedStrategy],
  )

  // Update current position when trades change
  useEffect(() => {
    setCurrentPosition(inPosition)
  }, [inPosition])

  // Simulate algo trading signals
  useEffect(() => {
    if (!algoTradingEnabled || algoStatus !== "running") return

    // Simulate a new signal every 10-20 seconds
    const interval = setInterval(
      () => {
        const randomSignal = Math.random() > 0.5 ? "BUY" : "SELL"
        setLastSignal(randomSignal as TradeType)
        setSignalTime(new Date().toLocaleTimeString())

        toast({
          title: `${randomSignal} Signal Detected`,
          description: `Algo trading bot executed a ${randomSignal} order for ${selectedStock} at ${new Date().toLocaleTimeString()}`,
        })
      },
      Math.random() * 10000 + 10000,
    )

    return () => clearInterval(interval)
  }, [algoTradingEnabled, algoStatus, selectedStock, toast])

  // Toggle algo trading
  const toggleAlgoTrading = () => {
    if (!algoTradingEnabled) {
      setAlgoTradingEnabled(true)
      setAlgoStatus("running")
      toast({
        title: "Algo Trading Enabled",
        description: `Automated trading started for ${selectedStock} using ${getStrategyName(selectedStrategy)} strategy`,
      })
    } else {
      setAlgoTradingEnabled(false)
      setAlgoStatus("idle")
      setLastSignal(null)
      setSignalTime(null)
      toast({
        title: "Algo Trading Disabled",
        description: "Automated trading has been stopped",
      })
    }
  }

  // Pause/resume algo trading
  const toggleAlgoStatus = () => {
    if (algoStatus === "running") {
      setAlgoStatus("paused")
      toast({
        title: "Algo Trading Paused",
        description: "Automated trading has been paused",
      })
    } else {
      setAlgoStatus("running")
      toast({
        title: "Algo Trading Resumed",
        description: "Automated trading has been resumed",
      })
    }
  }

  // Prepare chart data
  const chartData = {
    labels: dates,
    datasets: [
      {
        label: "Stock Price",
        data: stockPrices,
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.5)",
        tension: 0.1,
        pointRadius: 0,
        pointHoverRadius: 5,
      },
    ],
  }

  // Add indicator lines based on selected strategy
  if (selectedStrategy === "ma-crossover") {
    chartData.datasets.push(
      {
        label: "5-Day MA",
        data: indicators.ma5,
        borderColor: "rgb(16, 185, 129)",
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.1,
      },
      {
        label: "10-Day MA",
        data: indicators.ma10,
        borderColor: "rgb(245, 158, 11)",
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.1,
      },
    )
  } else if (selectedStrategy === "bollinger") {
    chartData.datasets.push(
      {
        label: "SMA (20)",
        data: indicators.sma,
        borderColor: "rgb(107, 114, 128)",
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.1,
      },
      {
        label: "Upper Band",
        data: indicators.upperBand,
        borderColor: "rgb(239, 68, 68)",
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.1,
        borderDash: [5, 5],
      },
      {
        label: "Lower Band",
        data: indicators.lowerBand,
        borderColor: "rgb(16, 185, 129)",
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.1,
        borderDash: [5, 5],
      },
    )
  } else if (selectedStrategy === "vwap") {
    chartData.datasets.push({
      label: "VWAP",
      data: indicators.vwap,
      borderColor: "rgb(139, 92, 246)",
      borderWidth: 2,
      pointRadius: 0,
      tension: 0.1,
    })
  } else if (selectedStrategy === "breakout") {
    chartData.datasets.push(
      {
        label: "Resistance",
        data: indicators.resistance,
        borderColor: "rgb(239, 68, 68)",
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.1,
        borderDash: [5, 5],
      },
      {
        label: "Support",
        data: indicators.support,
        borderColor: "rgb(16, 185, 129)",
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.1,
        borderDash: [5, 5],
      },
    )
  }

  // Add buy/sell points
  const buyPoints = stockPrices.map((price, i) => (buySignals.includes(i) ? price : null))
  const sellPoints = stockPrices.map((price, i) => (sellSignals.includes(i) ? price : null))

  chartData.datasets.push(
    {
      label: "Buy Signals",
      data: buyPoints,
      backgroundColor: "rgb(16, 185, 129)",
      borderColor: "white",
      borderWidth: 2,
      pointRadius: 6,
      pointHoverRadius: 8,
      showLine: false,
    },
    {
      label: "Sell Signals",
      data: sellPoints,
      backgroundColor: "rgb(239, 68, 68)",
      borderColor: "white",
      borderWidth: 2,
      pointRadius: 6,
      pointHoverRadius: 8,
      showLine: false,
    },
  )

  // Chart options
  const chartOptions: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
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
          callback: (value) => `$${value}`,
        },
      },
    },
    interaction: {
      mode: "nearest",
      axis: "x",
      intersect: false,
    },
  }

  // Get strategy name for display
  const getStrategyName = (strategy: Strategy) => {
    switch (strategy) {
      case "ma-crossover":
        return "Moving Average Crossover"
      case "rsi":
        return "RSI"
      case "macd":
        return "MACD"
      case "bollinger":
        return "Bollinger Bands"
      case "breakout":
        return "Breakout Strategy"
      case "vwap":
        return "VWAP"
    }
  }

  // Get strategy description
  const getStrategyDescription = (strategy: Strategy) => {
    switch (strategy) {
      case "ma-crossover":
        return "Uses 5-day and 10-day moving averages. Buy when the 5-day MA crosses above the 10-day MA, sell when it crosses below."
      case "rsi":
        return "Uses the Relative Strength Index. Buy when RSI crosses above 30 (oversold), sell when it crosses above 70 (overbought)."
      case "macd":
        return "Uses Moving Average Convergence Divergence. Buy when MACD line crosses above signal line, sell when it crosses below."
      case "bollinger":
        return "Uses Bollinger Bands. Buy when price touches the lower band, sell when it touches the upper band."
      case "breakout":
        return "Identifies support and resistance levels. Buy when price breaks above resistance, sell when it breaks below support."
      case "vwap":
        return "Uses Volume Weighted Average Price. Buy when price crosses above VWAP, sell when it crosses below."
    }
  }

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Trading Strategy Simulator</h2>
            <p className="text-lg text-gray-600">
              Test different trading strategies on historical data and see how they perform.
            </p>
          </div>

          {/* Algo Trading Integration Section */}
          <Card className="mb-8 border-2 border-blue-100">
            <CardHeader className="bg-blue-50">
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center">
                  <Bot className="h-5 w-5 mr-2 text-blue-600" />
                  Algorithmic Trading Integration
                </CardTitle>
                <Badge className={algoTradingEnabled ? "bg-green-500" : "bg-gray-400"}>
                  {algoTradingEnabled ? "Enabled" : "Disabled"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="stock-select">Select Stock</Label>
                    <Select value={selectedStock} onValueChange={setSelectedStock} disabled={algoTradingEnabled}>
                      <SelectTrigger id="stock-select">
                        <SelectValue placeholder="Choose a stock" />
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

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Switch id="algo-trading" checked={algoTradingEnabled} onCheckedChange={toggleAlgoTrading} />
                      <Label htmlFor="algo-trading">Enable Algo Trading</Label>
                    </div>
                    {algoTradingEnabled && (
                      <Button
                        size="sm"
                        variant={algoStatus === "running" ? "outline" : "default"}
                        onClick={toggleAlgoStatus}
                        className={algoStatus === "running" ? "" : "bg-blue-600 hover:bg-blue-700"}
                      >
                        {algoStatus === "running" ? "Pause" : "Resume"}
                      </Button>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2">
                  {algoTradingEnabled ? (
                    <div className="space-y-4">
                      <Alert className="bg-blue-50 border-blue-200">
                        <Info className="h-4 w-4 text-blue-600" />
                        <AlertDescription className="text-blue-800">
                          <span className="font-medium">Active Strategy:</span> {getStrategyName(selectedStrategy)} on{" "}
                          {selectedStock}
                        </AlertDescription>
                      </Alert>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Status</p>
                          <Badge
                            className={
                              algoStatus === "running"
                                ? "bg-green-500"
                                : algoStatus === "paused"
                                  ? "bg-yellow-500"
                                  : "bg-gray-500"
                            }
                          >
                            {algoStatus === "running" ? (
                              <Zap className="h-3 w-3 mr-1" />
                            ) : (
                              <Bot className="h-3 w-3 mr-1" />
                            )}
                            {algoStatus.charAt(0).toUpperCase() + algoStatus.slice(1)}
                          </Badge>
                        </div>

                        {lastSignal && signalTime && (
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Last Signal</p>
                            <div className="flex items-center">
                              <Badge className={lastSignal === "BUY" ? "bg-green-500 mr-2" : "bg-red-500 mr-2"}>
                                {lastSignal}
                              </Badge>
                              <span className="text-sm">{signalTime}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <p className="text-sm text-gray-600">
                        When a {getStrategyName(selectedStrategy)} signal is detected for {selectedStock}, the algo
                        trading system will automatically execute trades based on your predefined rules.
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <Bot className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">
                          Enable algorithmic trading to automatically execute trades when strategy signals are detected.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Select a Trading Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  {
                    id: "ma-crossover",
                    name: "Moving Average Crossover",
                    icon: <TrendingUp className="h-4 w-4 mr-2" />,
                  },
                  { id: "rsi", name: "RSI", icon: <Activity className="h-4 w-4 mr-2" /> },
                  { id: "macd", name: "MACD", icon: <TrendingUp className="h-4 w-4 mr-2" /> },
                  { id: "bollinger", name: "Bollinger Bands", icon: <Activity className="h-4 w-4 mr-2" /> },
                  { id: "breakout", name: "Breakout", icon: <TrendingUp className="h-4 w-4 mr-2" /> },
                  { id: "vwap", name: "VWAP", icon: <Activity className="h-4 w-4 mr-2" /> },
                ].map((strategy) => (
                  <Button
                    key={strategy.id}
                    variant={selectedStrategy === strategy.id ? "default" : "outline"}
                    className={`justify-start ${selectedStrategy === strategy.id ? "bg-blue-600 hover:bg-blue-700" : ""}`}
                    onClick={() => setSelectedStrategy(strategy.id as Strategy)}
                    disabled={algoTradingEnabled}
                  >
                    {strategy.icon}
                    <span className="truncate">{strategy.name}</span>
                  </Button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-medium text-blue-800 mb-2">{getStrategyName(selectedStrategy)}</h3>
                <p className="text-sm text-blue-700">{getStrategyDescription(selectedStrategy)}</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Price Chart with {getStrategyName(selectedStrategy)}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <Line data={chartData} options={chartOptions} />
                </div>
                <div className="flex items-center justify-center mt-4 space-x-6">
                  <div className="flex items-center">
                    <span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                    <span className="text-sm text-gray-600">Buy Signal</span>
                  </div>
                  <div className="flex items-center">
                    <span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                    <span className="text-sm text-gray-600">Sell Signal</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Demo Portfolio</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Current Position</h3>
                  <div className="flex items-center">
                    <Badge className={currentPosition ? "bg-green-500" : "bg-gray-500"}>
                      {currentPosition ? "In Trade" : "No Trade"}
                    </Badge>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Recent Trades</h3>
                  {trades.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Type</TableHead>
                          <TableHead>Price</TableHead>
                          <TableHead>Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {trades
                          .slice(-5)
                          .reverse()
                          .map((trade, index) => (
                            <TableRow key={index}>
                              <TableCell>
                                <Badge className={trade.type === "BUY" ? "bg-green-500" : "bg-red-500"}>
                                  {trade.type === "BUY" ? (
                                    <ArrowUp className="h-3 w-3 mr-1" />
                                  ) : (
                                    <ArrowDown className="h-3 w-3 mr-1" />
                                  )}
                                  {trade.type}
                                </Badge>
                              </TableCell>
                              <TableCell>${trade.price.toFixed(2)}</TableCell>
                              <TableCell>{trade.date}</TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <p>No trades generated yet</p>
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <Tabs defaultValue="performance">
                    <TabsList className="w-full">
                      <TabsTrigger value="performance" className="flex-1">
                        Performance
                      </TabsTrigger>
                      <TabsTrigger value="statistics" className="flex-1">
                        Statistics
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="performance" className="pt-4">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Win Rate</span>
                          <span className="font-medium">{Math.floor(Math.random() * 30) + 50}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Profit Factor</span>
                          <span className="font-medium">{(Math.random() * 1 + 1.2).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Max Drawdown</span>
                          <span className="font-medium">{Math.floor(Math.random() * 10) + 5}%</span>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="statistics" className="pt-4">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Total Trades</span>
                          <span className="font-medium">{trades.length}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Avg. Hold Time</span>
                          <span className="font-medium">{Math.floor(Math.random() * 5) + 2} days</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Sharpe Ratio</span>
                          <span className="font-medium">{(Math.random() * 1 + 0.8).toFixed(2)}</span>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Algo Trading Warning */}
          {algoTradingEnabled && (
            <Alert className="mt-8 border-yellow-200 bg-yellow-50">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                <strong>Important:</strong> Algorithmic trading is currently enabled. The system will automatically
                execute trades when {getStrategyName(selectedStrategy)} signals are detected for {selectedStock}.
              </AlertDescription>
            </Alert>
          )}
        </motion.div>
      </div>
    </section>
  )
}
