"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import AlgoTradingDashboard from "@/components/algo-trading-dashboard"
import { Bot, Zap, Shield, TrendingUp, AlertTriangle } from "lucide-react"

export default function AlgoTradingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">
                <Bot className="h-4 w-4 mr-2" />
                Algorithmic Trading
              </Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">Automate Your Trading Strategy</h1>
              <p className="text-xl text-gray-600 mb-8">
                Deploy sophisticated trading algorithms that execute trades automatically based on your chosen
                strategies. No emotions, just data-driven decisions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: <Zap className="h-10 w-10 text-blue-600" />,
                title: "Lightning Fast Execution",
                description: "Execute trades in milliseconds with our high-performance trading infrastructure.",
              },
              {
                icon: <Shield className="h-10 w-10 text-green-600" />,
                title: "Risk Management",
                description: "Built-in risk controls and position sizing to protect your capital.",
              },
              {
                icon: <TrendingUp className="h-10 w-10 text-purple-600" />,
                title: "Proven Strategies",
                description: "Choose from backtested strategies with verified performance metrics.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="mb-4">{feature.icon}</div>
                    <CardTitle className="text-xl font-semibold text-gray-900">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Important Notice */}
          <Alert className="mb-8 border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <strong>Important:</strong> Algorithmic trading involves substantial risk of loss. Past performance does
              not guarantee future results. Only trade with capital you can afford to lose. Ensure you understand the
              risks before deploying any trading bot.
            </AlertDescription>
          </Alert>

          {/* Main Dashboard */}
          <AlgoTradingDashboard />
        </div>
      </section>
    </div>
  )
}
