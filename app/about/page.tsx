"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Users, TrendingUp, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-50 to-indigo-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                India's Most Practical Trading Community
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-xl text-gray-600 mb-8">
                Trading Factory was started by real traders tired of all the noise in the market. We're based in
                Bengaluru and built to help Indian traders succeed — with actual data, no false claims, and a strong
                community.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:w-1/2"
            >
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Our Story</Badge>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                We're building the biggest Indian trading community.
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                No fake promises. No shortcuts. Just real traders helping each other grow.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Trading Factory was born out of frustration with the current state of trading education in India. Too
                many "gurus" selling dreams, not enough practical knowledge backed by data.
              </p>
              <p className="text-lg text-gray-600">
                Our team consists of professional traders, data scientists, and educators who believe that trading
                success comes from discipline, proper education, and community support.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:w-1/2"
            >
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Trading Factory team"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Our Values</Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">We believe in:</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp className="h-10 w-10 text-blue-600" />,
                title: "Sharing what works",
                description:
                  "We only share strategies and methods that have been thoroughly tested and proven to work in real market conditions.",
              },
              {
                icon: <BookOpen className="h-10 w-10 text-blue-600" />,
                title: "Educating with honesty",
                description:
                  "Trading is not a get-rich-quick scheme. We're honest about the challenges and committed to providing realistic education.",
              },
              {
                icon: <Users className="h-10 w-10 text-blue-600" />,
                title: "Building India's biggest trader-first platform",
                description:
                  "Every decision we make puts the Indian trader first. We're building a platform by traders, for traders.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="mb-4">{value.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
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
              <h2 className="text-3xl font-bold mb-6">Join India's Most Practical Trading Community</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-xl mb-8">Be part of a community that values honesty, data, and real results.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                Explore Strategies
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700">
                Join Community
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
