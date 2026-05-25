"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, TrendingUp, BookOpen, BarChart2, DollarSign, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import StrategyCard from "@/components/strategy-card"
import AIAlgoTradingPlatform from "@/components/ai-algo-trading-platform"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-50 to-indigo-50 py-20 overflow-hidden">
        <div className="absolute right-0 top-0 -mt-16 -mr-16">
          <svg width="404" height="384" fill="none" viewBox="0 0 404 384" className="text-blue-100 opacity-50">
            <defs>
              <pattern
                id="de316486-4a29-4312-bdfc-fbce2132a2c1"
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <rect x="0" y="0" width="4" height="4" className="text-blue-200" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="404" height="384" fill="url(#de316486-4a29-4312-bdfc-fbce2132a2c1)" />
          </svg>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Only Place You Can Find High-Return Trading Strategies with Complete Backtested Data and Free Trading
                Resources
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-xl text-gray-600 mb-8">
                Built by strong traders community.
                <br />
                Backed by data. Trusted by the community.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/strategies">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Explore Strategies
                </Button>
              </Link>
              <Link href="/community">
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  Join Community
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Algo Trading Platform Section */}
      <AIAlgoTradingPlatform />

      {/* Why Trading Factory Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Why Trading Factory?</Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              We're here to provide value and give you tools that actually work.
            </h2>
            <p className="text-xl text-gray-600">No fluff. Just proven strategies.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <CheckCircle className="h-10 w-10 text-blue-600" />,
                title: "Backtested Strategies",
                description:
                  "Every strategy is thoroughly tested with historical data to ensure reliability and performance.",
              },
              {
                icon: <BookOpen className="h-10 w-10 text-blue-600" />,
                title: "Free Education",
                description: "Access a wealth of trading knowledge without paying a single rupee.",
              },
              {
                icon: <TrendingUp className="h-10 w-10 text-blue-600" />,
                title: "Community Support",
                description: "Join thousands of Indian traders who help each other grow and succeed.",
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
        </div>
      </section>

      {/* Top Trading Strategies Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Top Trading Strategies</Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Proven Strategies</h2>
            <p className="text-xl text-gray-600">We test everything — so you don't have to.</p>
          </motion.div>

          <Tabs defaultValue="all" className="mb-12">
            <div className="flex justify-center">
              <TabsList className="bg-blue-50">
                <TabsTrigger value="all" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                  All
                </TabsTrigger>
                <TabsTrigger value="futures" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                  Futures
                </TabsTrigger>
                <TabsTrigger value="options" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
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

            <TabsContent value="all" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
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
                ].map((strategy) => (
                  <motion.div
                    key={strategy.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (strategy.id - 1) * 0.1 }}
                  >
                    <StrategyCard {...strategy} />
                  </motion.div>
                ))}
              </div>
              <div className="text-center mt-12">
                <Link href="/strategies">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                    View All Strategies <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </TabsContent>

            {/* Other tabs would have similar content but filtered by category */}
            <TabsContent value="futures">
              <div className="text-center py-12">
                <p className="text-gray-600">Showing Futures trading strategies...</p>
                <Link href="/strategies?category=futures" className="mt-4 inline-block">
                  <Button>View All Futures Strategies</Button>
                </Link>
              </div>
            </TabsContent>
            <TabsContent value="options">
              <div className="text-center py-12">
                <p className="text-gray-600">Showing Options trading strategies...</p>
                <Link href="/strategies?category=options" className="mt-4 inline-block">
                  <Button>View All Options Strategies</Button>
                </Link>
              </div>
            </TabsContent>
            <TabsContent value="swing">
              <div className="text-center py-12">
                <p className="text-gray-600">Showing Swing trading strategies...</p>
                <Link href="/strategies?category=swing" className="mt-4 inline-block">
                  <Button>View All Swing Strategies</Button>
                </Link>
              </div>
            </TabsContent>
            <TabsContent value="intraday">
              <div className="text-center py-12">
                <p className="text-gray-600">Showing Intraday trading strategies...</p>
                <Link href="/strategies?category=intraday" className="mt-4 inline-block">
                  <Button>View All Intraday Strategies</Button>
                </Link>
              </div>
            </TabsContent>
            <TabsContent value="scalping">
              <div className="text-center py-12">
                <p className="text-gray-600">Showing Scalping strategies...</p>
                <Link href="/strategies?category=scalping" className="mt-4 inline-block">
                  <Button>View All Scalping Strategies</Button>
                </Link>
              </div>
            </TabsContent>
          </Tabs>

          <div className="bg-blue-50 rounded-xl p-8 mt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">What You Get</h3>
                <p className="text-gray-600">Every strategy comes with complete documentation and support.</p>
              </div>
              {[
                {
                  icon: <CheckCircle className="h-6 w-6 text-green-500" />,
                  title: "Clear Entry/Exit Rules",
                  description: "Precise conditions for entering and exiting trades.",
                },
                {
                  icon: <BarChart2 className="h-6 w-6 text-blue-600" />,
                  title: "Complete Backtested Data (PDF)",
                  description: "Historical performance with detailed statistics.",
                },
                {
                  icon: <BookOpen className="h-6 w-6 text-blue-600" />,
                  title: "Teaching Video",
                  description: "Step-by-step explanation of how to implement the strategy.",
                },
              ].map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="mr-4 mt-1">{feature.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Market Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30">Forex, Crypto & Commodity</Badge>
              <h2 className="text-3xl font-bold mb-6">Multi-Market Access</h2>
              <p className="text-xl mb-6">Want to expand beyond stocks? We've got you covered.</p>
              <p className="mb-8">Tools and tips tailored to Indian traders</p>
              <Link href="/markets">
                <Button size="lg" variant="secondary" className="bg-white text-blue-700 hover:bg-blue-50">
                  Explore <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: <DollarSign className="h-8 w-8" />, title: "Forex", link: "/markets/forex" },
                {
                  icon: (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-8 w-8"
                    >
                      <path d="M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97"></path>
                    </svg>
                  ),
                  title: "Crypto",
                  link: "/markets/crypto",
                },
                {
                  icon: (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-8 w-8"
                    >
                      <path d="M12 22V2M2 12h20M17 7l-5 5-5-5M17 17l-5-5-5 5"></path>
                    </svg>
                  ),
                  title: "Commodities",
                  link: "/markets/commodities",
                },
                {
                  icon: (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-8 w-8"
                    >
                      <path d="M2 16V8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z"></path>
                      <path d="M12 20v-8"></path>
                      <path d="M12 12l-3-3 3-3 3 3-3 3z"></path>
                    </svg>
                  ),
                  title: "Indices",
                  link: "/markets/indices",
                },
              ].map((market, index) => (
                <Link href={market.link} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-lg p-6 flex flex-col items-center text-center hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <div className="mb-4">{market.icon}</div>
                    <h3 className="font-semibold">{market.title}</h3>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Trading?</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-xl mb-8">Join India's most practical trading community today.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/strategies">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  Explore Strategies
                </Button>
              </Link>
              <Link href="/community">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700">
                  Join Community
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
