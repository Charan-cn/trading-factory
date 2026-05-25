"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { BarChart3, TrendingUp, Radio, Brain, Eye, Bell, Lightbulb, PieChart } from "lucide-react"
import StrategyLab from "@/components/strategy-lab"
import SmartWatchlist from "@/components/smart-watchlist"

export default function AITradingPlatform() {
  const [activeTab, setActiveTab] = useState("dashboard")

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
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
                    <p className="text-3xl font-bold">2</p>
                  </div>
                  <BarChart3 className="h-10 w-10 text-blue-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100">Signals Today</p>
                    <p className="text-3xl font-bold">12</p>
                  </div>
                  <TrendingUp className="h-10 w-10 text-green-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100">Watchlist Items</p>
                    <p className="text-3xl font-bold">3</p>
                  </div>
                  <Eye className="h-10 w-10 text-purple-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100">Unread Alerts</p>
                    <p className="text-3xl font-bold">2</p>
                  </div>
                  <Bell className="h-10 w-10 text-orange-200" />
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
                      <Badge className="ml-2 bg-red-500 text-white text-xs">2</Badge>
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
                  <div className="text-center py-12">
                    <BarChart3 className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-medium text-gray-600">Dashboard Overview</h3>
                    <p className="text-gray-500 mt-2">
                      Your trading dashboard will show key metrics and performance data here.
                    </p>
                  </div>
                </TabsContent>

                {/* Breakouts Tab */}
                <TabsContent value="breakouts" className="p-6 space-y-6">
                  <div className="text-center py-12">
                    <TrendingUp className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-medium text-gray-600">Price Breakouts Scanner</h3>
                    <p className="text-gray-500 mt-2">
                      Scan for stocks breaking out of key price levels with technical analysis.
                    </p>
                  </div>
                </TabsContent>

                {/* Live Market Tab */}
                <TabsContent value="live-market" className="p-6 space-y-6">
                  <div className="text-center py-12">
                    <Radio className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-medium text-gray-600">Live Market Monitor</h3>
                    <p className="text-gray-500 mt-2">
                      Real-time market data and multi-strategy monitoring for your stocks.
                    </p>
                  </div>
                </TabsContent>

                {/* Strategy Lab Tab */}
                <TabsContent value="strategy-lab" className="p-6">
                  <StrategyLab />
                </TabsContent>

                {/* Watchlist Tab */}
                <TabsContent value="watchlist" className="p-6">
                  <SmartWatchlist />
                </TabsContent>

                {/* Other tabs */}
                <TabsContent value="alerts" className="p-6 space-y-6">
                  <div className="text-center py-12">
                    <Bell className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-medium text-gray-600">Smart Alerts</h3>
                    <p className="text-gray-500 mt-2">Real-time notifications for trading opportunities.</p>
                  </div>
                </TabsContent>

                <TabsContent value="ai-insights" className="p-6 space-y-6">
                  <div className="text-center py-12">
                    <Lightbulb className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-medium text-gray-600">AI Market Insights</h3>
                    <p className="text-gray-500 mt-2">Powered by machine learning and sentiment analysis.</p>
                  </div>
                </TabsContent>

                <TabsContent value="portfolio" className="p-6 space-y-6">
                  <div className="text-center py-12">
                    <PieChart className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-medium text-gray-600">AI Portfolio Management</h3>
                    <p className="text-gray-500 mt-2">Automated portfolio optimization and risk management.</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
