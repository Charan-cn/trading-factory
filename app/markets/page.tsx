"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function MarketsPage() {
  const markets = [
    {
      id: "forex",
      name: "Forex",
      description: "Trade currency pairs with our specialized forex strategies designed for Indian traders.",
      image: "/placeholder.svg?height=300&width=600",
      strategies: 8,
      resources: 12,
    },
    {
      id: "crypto",
      name: "Cryptocurrency",
      description:
        "Navigate the volatile crypto markets with our data-driven approaches and risk management techniques.",
      image: "/placeholder.svg?height=300&width=600",
      strategies: 6,
      resources: 9,
    },
    {
      id: "commodities",
      name: "Commodities",
      description:
        "Trade gold, silver, oil and other commodities with strategies that account for global economic factors.",
      image: "/placeholder.svg?height=300&width=600",
      strategies: 5,
      resources: 7,
    },
    {
      id: "indices",
      name: "Indices",
      description: "Capitalize on index movements with our technical and fundamental analysis strategies.",
      image: "/placeholder.svg?height=300&width=600",
      strategies: 4,
      resources: 6,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Multi-Market Access</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">Trade Beyond Stocks</h1>
              <p className="text-xl text-gray-600 mb-8">
                Expand your trading horizons with our specialized strategies for forex, crypto, commodities, and
                indices.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Markets Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-16">
            {markets.map((market, index) => (
              <motion.div
                key={market.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div
                  className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}
                >
                  <div className="md:w-1/2">
                    <div className="relative rounded-lg overflow-hidden shadow-xl">
                      <Image
                        src={market.image || "/placeholder.svg"}
                        alt={market.name}
                        width={600}
                        height={300}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                  <div className="md:w-1/2">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{market.name}</h2>
                    <p className="text-lg text-gray-600 mb-6">{market.description}</p>
                    <div className="flex gap-6 mb-6">
                      <div>
                        <p className="text-sm text-gray-500">Strategies</p>
                        <p className="text-2xl font-bold text-blue-600">{market.strategies}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Resources</p>
                        <p className="text-2xl font-bold text-blue-600">{market.resources}</p>
                      </div>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Explore {market.name} Strategies <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-6">Ready to Diversify Your Trading?</h2>
              <p className="text-xl mb-8">Join our community and get access to all market strategies.</p>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                Join Trading Factory
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
