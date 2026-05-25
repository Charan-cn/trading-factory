"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Info, BarChart2, Clock } from "lucide-react"

interface StrategyCardProps {
  id: number
  name: string
  description: string
  winRate: number
  riskReward: number
  timeframe: string
  markets: string[]
  difficulty: string
  ranking?: number
  chartImage: string
}

export default function StrategyCard({
  id,
  name,
  description,
  winRate,
  riskReward,
  timeframe,
  markets,
  difficulty,
  ranking,
  chartImage,
}: StrategyCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className="perspective-1000 relative h-[300px] w-full">
      <motion.div
        className="w-full h-full relative preserve-3d transition-all duration-500"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Front of card */}
        <Card className="absolute w-full h-full backface-hidden overflow-hidden group hover:border-blue-500 transition-colors">
          <div className="bg-blue-50 h-[140px] relative">
            <Image src={chartImage || "/placeholder.svg"} alt={name} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent flex items-end p-3">
              <span className="text-white font-medium">{name}</span>
            </div>
            {ranking && (
              <div className="absolute top-3 right-3 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center">
                <span className="text-sm font-bold">{ranking}</span>
              </div>
            )}
          </div>
          <CardContent className="p-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="flex items-center">
                <TrendingUp className="h-4 w-4 mr-1 text-green-500" />
                Win Rate
              </span>
              <span className="font-medium text-green-500">{winRate}%</span>
            </div>
            <div className="flex justify-between text-sm mb-1">
              <span className="flex items-center">
                <BarChart2 className="h-4 w-4 mr-1 text-blue-500" />
                Risk/Reward
              </span>
              <span className="font-medium">1:{riskReward}</span>
            </div>
            <div className="flex justify-between text-sm mb-3">
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1 text-blue-500" />
                Timeframe
              </span>
              <span className="font-medium">{timeframe}</span>
            </div>
            <Button variant="outline" className="w-full mt-2" onClick={() => setIsFlipped(true)}>
              <Info className="h-4 w-4 mr-2" />
              View Details
            </Button>
          </CardContent>
        </Card>

        {/* Back of card */}
        <Card className="absolute w-full h-full backface-hidden overflow-hidden rotateY-180 p-4 flex flex-col">
          <h3 className="text-lg font-semibold text-blue-600 mb-2">{name}</h3>
          <p className="text-sm mb-3 text-gray-600">{description}</p>

          <div className="text-sm space-y-1 flex-grow">
            <div className="flex justify-between">
              <span className="text-gray-500">Difficulty:</span>
              <Badge
                variant="outline"
                className={
                  difficulty === "Beginner"
                    ? "border-green-500 text-green-600"
                    : difficulty === "Intermediate"
                      ? "border-blue-500 text-blue-600"
                      : "border-orange-500 text-orange-600"
                }
              >
                {difficulty}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Markets:</span>
              <div className="flex flex-wrap justify-end gap-1 mt-1">
                {markets.map((market, index) => (
                  <Badge key={index} variant="secondary" className="text-xs bg-blue-50 text-blue-600">
                    {market}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setIsFlipped(false)}>
              Back
            </Button>
            <Link href={`/strategies/${id}`} className="flex-1">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">View Strategy</Button>
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
