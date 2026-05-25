"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Play, Clock, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"

interface VideoCardProps {
  id: number
  title: string
  description: string
  duration: string
  category: string
  thumbnail: string
}

export function VideoCard({ id, title, description, duration, category, thumbnail }: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative group rounded-lg overflow-hidden"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className="aspect-video bg-blue-900/20 rounded-lg overflow-hidden">
        <Image
          src={thumbnail || "/placeholder.svg"}
          alt={title}
          width={320}
          height={180}
          className="w-full h-full object-cover transition-transform duration-300"
          style={{ transform: isHovered ? "scale(1.05)" : "scale(1)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <h4 className="font-medium text-white mb-1">{title}</h4>
          <div className="flex items-center text-xs text-white/80 mb-3">
            <Clock className="h-3 w-3 mr-1" />
            <span>{duration}</span>
            <span className="mx-2">•</span>
            <Tag className="h-3 w-3 mr-1" />
            <span>{category}</span>
          </div>
          <Button size="sm" className="w-full">
            <Play className="h-4 w-4 mr-2" />
            Watch Now
          </Button>
        </div>
      </div>
      <div className="p-2">
        <h4 className="font-medium truncate">{title}</h4>
        <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{description}</p>
      </div>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Button size="icon" variant="secondary" className="rounded-full bg-white/20 backdrop-blur-sm">
            <Play className="text-white" />
          </Button>
        </motion.div>
      </div>
    </motion.div>
  )
}
