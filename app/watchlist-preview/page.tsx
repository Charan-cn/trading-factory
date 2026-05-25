"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Trash2, Plus, TrendingUp, TrendingDown } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Types
interface WatchlistItem {
  id: string
  stock: string
  strategy: string
  price: number
  change: number
  changePercent: number
  lastSignal: "BUY" | "SELL" | null
  signalTime: string | null
  alertsEnabled: boolean
  addedAt: string
}

// Available stocks
const availableStocks = [
  "Infosys",
  "TCS",
  "Reliance",
  "HDFC Bank",
  "ICICI Bank",
  "Wipro",
  "HCL Tech",
  "Tech Mahindra",
  "Bharti Airtel",
  "ITC",
  "Hindustan Unilever",
  "Kotak Bank",
  "Axis Bank",
  "SBI",
  "Maruti Suzuki",
  "Bajaj Finance",
  "Asian Paints",
  "Nestle",
  "ONGC",
  "Coal India",
  "Power Grid",
  "NTPC",
  "IOC",
  "BPCL",
  "Grasim",
  "UltraTech",
]

// Available strategies
const availableStrategies = [
  "Momentum Breakout",
  "Gap & Go",
  "Iron Condor",
  "VWAP Reversal",
  "Harmonic Pattern",
  "Order Flow Scalping",
  "Swing Channel",
  "EMA Crossover",
  "RSI Divergence",
  "Bollinger Squeeze",
  "Support Resistance",
  "Volume Profile",
]

export default function WatchlistPreview() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([])
  const [selectedStock, setSelectedStock] = useState("")
  const [selectedStrategy, setSelectedStrategy] = useState("")

  const { toast } = useToast()

  // Simulate real-time price updates and signal generation
  useEffect(() => {
    const interval = setInterval(() => {
      setWatchlist((prev) =>
        prev.map((item) => {
          // Random price changes
          const priceChange = (Math.random() - 0.5) * (item.price * 0.01)
          const newPrice = Number.parseFloat((item.price + priceChange).toFixed(2))
          const newChange = Number.parseFloat((item.change + priceChange).toFixed(2))
          const newChangePercent = Number.parseFloat((item.changePercent + (priceChange / item.price) * 100).toFixed(2))

          // Occasionally generate signals for enabled alerts
          let newSignal = item.lastSignal
          let newSignalTime = item.signalTime

          if (item.alertsEnabled && Math.random() > 0.97) {
            const signals = ["BUY", "SELL"]
            newSignal = signals[Math.floor(Math.random() * signals.length)] as "BUY" | "SELL"
            newSignalTime = new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })

            // Show alert notification
            toast({
              title: `${item.stock}: ${newSignal} Signal`,
              description: `${item.strategy} strategy triggered a ${newSignal} signal at ₹${newPrice.toFixed(2)}`,
              duration: 5000,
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
    }, 3000)

    return () => clearInterval(interval)
  }, [toast])

  // Add stock and strategy to watchlist
  const addToWatchlist = () => {
    if (!selectedStock || !selectedStrategy) {
      toast({
        title: "Selection Required",
        description: "Please select both a stock and a strategy",
        variant: "destructive",
      })
      return
    }

    // Check if combination already exists
    const exists = watchlist.some((item) => item.stock === selectedStock && item.strategy === selectedStrategy)

    if (exists) {
      toast({
        title: "Already Exists",
        description: `${selectedStock} with ${selectedStrategy} is already in your watchlist`,
        variant: "destructive",
      })
      return
    }

    // Generate random starting price
    const basePrice = 500 + Math.random() * 2000
    const change = (Math.random() - 0.5) * 50
    const changePercent = (change / basePrice) * 100

    const newItem: WatchlistItem = {
      id: `${selectedStock}-${selectedStrategy}-${Date.now()}`,
      stock: selectedStock,
      strategy: selectedStrategy,
      price: Number.parseFloat(basePrice.toFixed(2)),
      change: Number.parseFloat(change.toFixed(2)),
      changePercent: Number.parseFloat(changePercent.toFixed(2)),
      lastSignal: null,
      signalTime: null,
      alertsEnabled: true,
      addedAt: new Date().toLocaleString(),
    }

    setWatchlist((prev) => [...prev, newItem])
    setSelectedStock("")
    setSelectedStrategy("")

    toast({
      title: "Added to Watchlist",
      description: `${selectedStock} with ${selectedStrategy} strategy is now being monitored`,
    })
  }

  // Toggle alerts for an item
  const toggleAlerts = (itemId: string) => {
    setWatchlist((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, alertsEnabled: !item.alertsEnabled } : item)),
    )
  }

  // Remove item from watchlist
  const removeFromWatchlist = (itemId: string) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== itemId))
    toast({
      title: "Removed from Watchlist",
      description: "Item has been removed from your watchlist",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Watchlist & Alerts</h1>
            <p className="text-gray-600">Select any stock and strategy combination to monitor for trading signals</p>
          </div>

          {/* Add to Watchlist Form */}
          <Card>
            <CardHeader>
              <CardTitle>Add to Watchlist</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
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

                <Button
                  onClick={addToWatchlist}
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={!selectedStock || !selectedStrategy}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add to Watchlist
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Watchlist Table */}
          <Card>
            <CardHeader>
              <CardTitle>Your Watchlist ({watchlist.length} items)</CardTitle>
            </CardHeader>
            <CardContent>
              {watchlist.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium">No stocks in your watchlist</p>
                  <p className="text-sm">Add a stock and strategy combination above to start monitoring</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Stock</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Strategy</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Price</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Change</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Last Signal</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Alerts</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {watchlist.map((item) => (
                        <tr key={item.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{item.stock}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline" className="text-xs">
                              {item.strategy}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">₹{item.price.toFixed(2)}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center">
                              {item.change >= 0 ? (
                                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                              ) : (
                                <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                              )}
                              <span className={item.change >= 0 ? "text-green-600" : "text-red-600"}>
                                {item.change >= 0 ? "+" : ""}
                                {item.change.toFixed(2)} ({item.changePercent.toFixed(2)}%)
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            {item.lastSignal ? (
                              <div className="flex items-center">
                                <Badge
                                  className={
                                    item.lastSignal === "BUY" ? "bg-green-500 text-white" : "bg-red-500 text-white"
                                  }
                                >
                                  {item.lastSignal}
                                </Badge>
                                <span className="ml-2 text-xs text-gray-500">{item.signalTime}</span>
                              </div>
                            ) : (
                              <span className="text-gray-400 text-sm">No signal</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <Switch checked={item.alertsEnabled} onCheckedChange={() => toggleAlerts(item.id)} />
                          </td>
                          <td className="py-3 px-4">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeFromWatchlist(item.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Alerts */}
          {watchlist.some((item) => item.lastSignal) && (
            <Card>
              <CardHeader>
                <CardTitle>Recent Signals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {watchlist
                    .filter((item) => item.lastSignal)
                    .slice(0, 5)
                    .map((item) => (
                      <div
                        key={`${item.id}-signal`}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <Badge
                            className={item.lastSignal === "BUY" ? "bg-green-500 text-white" : "bg-red-500 text-white"}
                          >
                            {item.lastSignal}
                          </Badge>
                          <div>
                            <p className="font-medium">{item.stock}</p>
                            <p className="text-sm text-gray-600">{item.strategy}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">₹{item.price.toFixed(2)}</p>
                          <p className="text-sm text-gray-500">{item.signalTime}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Demo Instructions */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 rounded-full p-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-blue-900 mb-2">How to use this watchlist:</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>1. Select a stock from the dropdown (e.g., "Infosys")</li>
                    <li>2. Choose a trading strategy (e.g., "Momentum Breakout")</li>
                    <li>3. Click "Add to Watchlist" to start monitoring</li>
                    <li>4. You'll receive alerts when the strategy detects trading signals</li>
                    <li>5. Toggle alerts on/off or remove items as needed</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
