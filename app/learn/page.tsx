"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Clock, BookOpen, BarChart2, TrendingUp } from "lucide-react"

// Mock data for educational videos
const videos = [
  {
    id: 1,
    title: "Trading Basics: Understanding Market Structure",
    description: "Learn the fundamentals of market structure and how to identify key levels.",
    duration: "18:45",
    category: "Beginner",
    thumbnail: "/placeholder.svg?height=180&width=320",
  },
  {
    id: 2,
    title: "Technical Analysis Fundamentals",
    description: "Master the basics of technical analysis and chart patterns.",
    duration: "24:12",
    category: "Beginner",
    thumbnail: "/placeholder.svg?height=180&width=320",
  },
  {
    id: 3,
    title: "Risk Management Strategies",
    description: "Learn how to protect your capital with proper risk management.",
    duration: "15:30",
    category: "Beginner",
    thumbnail: "/placeholder.svg?height=180&width=320",
  },
  {
    id: 4,
    title: "Advanced Price Action Trading",
    description: "Take your trading to the next level with advanced price action techniques.",
    duration: "32:18",
    category: "Advanced",
    thumbnail: "/placeholder.svg?height=180&width=320",
  },
  {
    id: 5,
    title: "Trading Psychology: Mastering Your Emotions",
    description: "Overcome emotional trading and develop a winning mindset.",
    duration: "27:45",
    category: "Intermediate",
    thumbnail: "/placeholder.svg?height=180&width=320",
  },
  {
    id: 6,
    title: "Fibonacci Retracement Strategies",
    description: "Learn how to use Fibonacci tools to identify potential reversal zones.",
    duration: "22:10",
    category: "Intermediate",
    thumbnail: "/placeholder.svg?height=180&width=320",
  },
  {
    id: 7,
    title: "Volume Profile Trading",
    description: "Understand how to use volume profile to identify key support and resistance levels.",
    duration: "28:35",
    category: "Advanced",
    thumbnail: "/placeholder.svg?height=180&width=320",
  },
  {
    id: 8,
    title: "Options Trading Basics",
    description: "Learn the fundamentals of options trading and basic strategies.",
    duration: "35:20",
    category: "Beginner",
    thumbnail: "/placeholder.svg?height=180&width=320",
  },
  {
    id: 9,
    title: "Candlestick Patterns Mastery",
    description: "Identify and trade high-probability candlestick patterns.",
    duration: "26:15",
    category: "Intermediate",
    thumbnail: "/placeholder.svg?height=180&width=320",
  },
]

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Learn</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">Master the Markets, Free of Cost</h1>
              <p className="text-xl text-gray-600 mb-8">
                Dive into a handpicked collection of trading tutorials, guides, and market knowledge that you won't find
                anywhere else.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Educational Videos Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-blue-50">
                <TabsTrigger value="all" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                  All
                </TabsTrigger>
                <TabsTrigger
                  value="beginner"
                  className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  Beginner
                </TabsTrigger>
                <TabsTrigger
                  value="intermediate"
                  className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  Intermediate
                </TabsTrigger>
                <TabsTrigger
                  value="advanced"
                  className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  Advanced
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {videos.map((video) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (video.id % 6) * 0.1 }}
                  >
                    <Card className="overflow-hidden group hover:shadow-md transition-shadow">
                      <div className="relative aspect-video">
                        <Image
                          src={video.thumbnail || "/placeholder.svg"}
                          alt={video.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button size="icon" variant="secondary" className="rounded-full bg-white/20 backdrop-blur-sm">
                            <Play className="text-white" />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-2">{video.title}</h3>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{video.description}</p>
                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>{video.duration}</span>
                          <span className="mx-2">•</span>
                          <span>{video.category}</span>
                        </div>
                      </CardContent>
                      <CardFooter className="p-4 pt-0">
                        <Button variant="outline" className="w-full">
                          Watch Now
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Other tabs would have similar content but filtered by category */}
            <TabsContent value="beginner">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {videos
                  .filter((video) => video.category === "Beginner")
                  .map((video) => (
                    <motion.div
                      key={video.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: (video.id % 6) * 0.1 }}
                    >
                      <Card className="overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="relative aspect-video">
                          <Image
                            src={video.thumbnail || "/placeholder.svg"}
                            alt={video.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Button
                              size="icon"
                              variant="secondary"
                              className="rounded-full bg-white/20 backdrop-blur-sm"
                            >
                              <Play className="text-white" />
                            </Button>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-gray-900 mb-2">{video.title}</h3>
                          <p className="text-sm text-gray-600 line-clamp-2 mb-3">{video.description}</p>
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>{video.duration}</span>
                            <span className="mx-2">•</span>
                            <span>{video.category}</span>
                          </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                          <Button variant="outline" className="w-full">
                            Watch Now
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>
            <TabsContent value="intermediate">
              <div className="text-center py-12">
                <p className="text-gray-600">Showing Intermediate level videos...</p>
              </div>
            </TabsContent>
            <TabsContent value="advanced">
              <div className="text-center py-12">
                <p className="text-gray-600">Showing Advanced level videos...</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Learning Paths</Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Structured Learning Journeys</h2>
            <p className="text-xl text-gray-600">Follow our curated learning paths to master trading step by step.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen className="h-10 w-10 text-blue-600" />,
                title: "Beginner to Pro",
                description: "Start from the basics and build a solid foundation in trading.",
                modules: 12,
                duration: "6 weeks",
              },
              {
                icon: <BarChart2 className="h-10 w-10 text-blue-600" />,
                title: "Technical Analysis Mastery",
                description: "Deep dive into chart patterns, indicators, and technical trading strategies.",
                modules: 8,
                duration: "4 weeks",
              },
              {
                icon: <TrendingUp className="h-10 w-10 text-blue-600" />,
                title: "Options Trading",
                description: "Learn options strategies from basic to advanced levels.",
                modules: 10,
                duration: "5 weeks",
              },
            ].map((path, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="mb-4">{path.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">{path.title}</h3>
                    <p className="text-gray-600 mb-4">{path.description}</p>
                    <div className="flex justify-between text-sm text-gray-500 mb-6">
                      <span>{path.modules} Modules</span>
                      <span>{path.duration}</span>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Start Learning</Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* E-Books Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">E-Books & Guides</Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">In-Depth Trading Knowledge</h2>
            <p className="text-xl text-gray-600">Download our free e-books and comprehensive trading guides.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "The Complete Guide to Technical Analysis",
                pages: 85,
                image: "/placeholder.svg?height=300&width=200",
              },
              {
                title: "Risk Management for Indian Traders",
                pages: 62,
                image: "/placeholder.svg?height=300&width=200",
              },
              {
                title: "Options Trading Strategies",
                pages: 94,
                image: "/placeholder.svg?height=300&width=200",
              },
              {
                title: "Trading Psychology Mastery",
                pages: 78,
                image: "/placeholder.svg?height=300&width=200",
              },
            ].map((book, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative h-64 bg-blue-50">
                    <Image
                      src={book.image || "/placeholder.svg"}
                      alt={book.title}
                      fill
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{book.title}</h3>
                    <p className="text-sm text-gray-500 mb-4">{book.pages} pages</p>
                    <Button variant="outline" className="w-full">
                      Download PDF
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
