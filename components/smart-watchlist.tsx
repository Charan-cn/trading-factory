"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Trash2, Plus, LineChart, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Types
interface WatchlistItem {
  id: string
  symbol: string
  strategy: string
  price: number
  change: number
  changePercent: number
  lastSignal: "BUY" | "SELL" | null
  signalTime: string | null
  confidence: number
  alertsEnabled: boolean
}

// Available stocks
const availableStocks = [
  "RELIANCE",
  "TCS",
  "HDFCBANK",
  "INFY",
  "ICICIBANK",
  "HINDUNILVR",
  "KOTAKBANK",
  "SBIN",
  "BHARTIARTL",
  "ITC",
  "HCLTECH",
  "WIPRO",
  "ASIANPAINT",
  "MARUTI",
  "BAJFINANCE",
]

// Available strategies
const availableStrategies = [
  "AI Momentum Breakout Pro",
  "Smart Mean Reversion",
  "Momentum Breakout",
  "Gap & Go",
  "Iron Condor",
  "VWAP Reversal",
  "Harmonic Pattern",
  "Order Flow Scalping",
  "Swing Channel",
  "EMA Crossover",
]

// Initial data
const initialWatchlist: WatchlistItem[] = [
  {
    id: "w1",
    symbol: "RELIANCE",
    strategy: "AI Momentum Breakout Pro",
    price: 2460.07,
    change: 23.12,
    changePercent: 0.67,
    lastSignal: "BUY",
    signalTime: "10:30 AM",
    confidence: 94,
    alertsEnabled: true,
  },
  {
    id: "w2",
    symbol: "TCS",
    strategy: "Smart Mean Reversion",
    price: 3800.27,
    change: -17.51,
    changePercent: -0.89,
    lastSignal: "SELL",
    signalTime: "09:45 AM",
    confidence: 87,
    alertsEnabled: true,
  },
  {
    id: "w3",
    symbol: "HDFCBANK",
    strategy: "AI Momentum Breakout Pro",
    price: 1648.74,
    change: 12.94,
    changePercent: 0.69,
    lastSignal: null,
    signalTime: null,
    confidence: 76,
    alertsEnabled: false,
  },
]

export default function SmartWatchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(initialWatchlist)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [selectedStock, setSelectedStock] = useState("")
  const [selectedStrategy, setSelectedStrategy] = useState("")

  const { toast } = useToast()

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWatchlist((prev) =>
        prev.map((item) => {
          // Small random price changes
          const priceChange = (Math.random() - 0.5) * (item.price * 0.002)
          const newPrice = Number.parseFloat((item.price + priceChange).toFixed(2))
          const newChange = Number.parseFloat((item.change + priceChange).toFixed(2))
          const newChangePercent = Number.parseFloat((item.changePercent + (priceChange / item.price) * 100).toFixed(2))

          // Occasionally generate new signals
          let newSignal = item.lastSignal
          let newSignalTime = item.signalTime

          if (item.alertsEnabled && Math.random() > 0.985) {
            const signals = ["BUY", "SELL"]
            newSignal = signals[Math.floor(Math.random() * signals.length)] as "BUY" | "SELL"
            newSignalTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

            // Show toast for new signals
            toast({
              title: `🚨 ${item.symbol}: ${newSignal} Signal`,
              description: `${item.strategy} generated a ${newSignal} signal with ${item.confidence}% confidence at ₹${newPrice.toFixed(2)}`,
              duration: 6000,
            })
          }

          return {
            ...item,
            price: newPrice,
            change: newChange,
            changePercent: newChangePercent,
            lastSignal: newSignal,
            signalTime: newSignalTime,
          }
        }),
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [toast])

  // Add stock to watchlist
  const addStockToWatchlist = () => {
    if (!selectedStock || !selectedStrategy) {
      toast({
        title: "Missing Information",
        description: "Please select both a stock and a strategy",
        variant: "destructive",
      })
      return
    }

    // Check if combination already exists
    if (watchlist.some((item) => item.symbol === selectedStock && item.strategy === selectedStrategy)) {
      toast({
        title: "Already Exists",
        description: `${selectedStock} with ${selectedStrategy} is already in your watchlist`,
        variant: "destructive",
      })
      return
    }

    // Create new watchlist item
    const basePrice = 1000 + Math.random() * 3000
    const change = (Math.random() - 0.5) * 50
    const changePercent = (change / basePrice) * 100

    const newItem: WatchlistItem = {
      id: `w-${Date.now()}`,
      symbol: selectedStock,
      strategy: selectedStrategy,
      price: Number.parseFloat(basePrice.toFixed(2)),
      change: Number.parseFloat(change.toFixed(2)),
      changePercent: Number.parseFloat(changePercent.toFixed(2)),
      lastSignal: null,
      signalTime: null,
      confidence: Math.floor(Math.random() * 30) + 70,
      alertsEnabled: true,
    }

    setWatchlist((prev) => [...prev, newItem])
    setShowAddDialog(false)
    setSelectedStock("")
    setSelectedStrategy("")

    toast({
      title: "✅ Added to Watchlist",
      description: `${selectedStock} with ${selectedStrategy} strategy is now being monitored for signals`,
    })
  }

  // Toggle alerts for a stock
  const toggleAlerts = (itemId: string) => {
    setWatchlist((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, alertsEnabled: !item.alertsEnabled } : item)),
    )
  }

  // Remove stock from watchlist
  const removeStock = (itemId: string) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== itemId))
    toast({
      title: "Stock Removed",
      description: "Stock has been removed from your watchlist",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Smart Watchlist</h2>
          <p className="text-gray-600">Monitor stocks with AI-powered alerts and signals</p>
        </div>

        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setShowAddDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Stock
        </Button>
      </div>

      {/* Add Stock Modal/Dialog */}
      {showAddDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Add Stock to Watchlist</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowAddDialog(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="stock-select">Stock</Label>
                <Select value={selectedStock} onValueChange={setSelectedStock}>
                  <SelectTrigger id="stock-select">
                    <SelectValue placeholder="Select stock" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableStocks.map((stock) => (
                      <SelectItem key={stock} value={stock}>
                        {stock}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="strategy-select">Strategy</Label>
                <Select value={selectedStrategy} onValueChange={setSelectedStrategy}>
                  <SelectTrigger id="strategy-select">
                    <SelectValue placeholder="Select strategy" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableStrategies.map((strategy) => (
                      <SelectItem key={strategy} value={strategy}>
                        {strategy}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                Cancel
              </Button>
              <Button onClick={addStockToWatchlist} className="bg-blue-600 hover:bg-blue-700">
                Add to Watchlist
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Watchlist Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Symbol</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Strategy</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Price</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Change</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Last Signal</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Confidence</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Alerts</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {watchlist.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium">{item.symbol}</td>
                    <td className="py-4 px-6 text-gray-600">{item.strategy}</td>
                    <td className="py-4 px-6">₹{item.price.toFixed(2)}</td>
                    <td className="py-4 px-6">
                      <span className={item.change >= 0 ? "text-green-600" : "text-red-600"}>
                        {item.change >= 0 ? "+" : ""}
                        {item.change.toFixed(2)} ({item.changePercent.toFixed(2)}%)
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      {item.lastSignal ? (
                        <div className="flex items-center">
                          <Badge
                            className={item.lastSignal === "BUY" ? "bg-green-500 text-white" : "bg-red-500 text-white"}
                          >
                            {item.lastSignal}
                          </Badge>
                          <span className="ml-2 text-xs text-gray-500">{item.signalTime}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400">No signal</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className="bg-purple-600 h-2 rounded-full"
                            style={{ width: `${item.confidence}%` }}
                          ></div>
                        </div>
                        <span>{item.confidence}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <Switch checked={item.alertsEnabled} onCheckedChange={() => toggleAlerts(item.id)} />
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <LineChart className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => removeStock(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
