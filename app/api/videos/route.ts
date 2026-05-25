import { NextResponse } from "next/server"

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
]

export async function GET() {
  // Simulate a slight delay as a real API would have
  await new Promise((resolve) => setTimeout(resolve, 300))

  return NextResponse.json({
    success: true,
    videos,
  })
}
