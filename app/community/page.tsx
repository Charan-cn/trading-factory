"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Users, MessageSquare, Calendar, CheckCircle } from "lucide-react"

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Community</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">Join India's Most Practical Trading Community</h1>
              <p className="text-xl text-gray-600 mb-8">
                Connect with like-minded traders, share ideas, and grow together in our supportive community.
              </p>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                Join Community <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Community Benefits</h2>
            <p className="text-xl text-gray-600">
              Being part of our community gives you access to a wealth of knowledge and support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-10 w-10 text-blue-600" />,
                title: "Connect with Traders",
                description: "Network with experienced traders who share their insights and strategies.",
              },
              {
                icon: <MessageSquare className="h-10 w-10 text-blue-600" />,
                title: "Daily Market Discussion",
                description: "Participate in daily market analysis and trading idea discussions.",
              },
              {
                icon: <Calendar className="h-10 w-10 text-blue-600" />,
                title: "Live Webinars",
                description: "Attend regular webinars hosted by professional traders and market experts.",
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="mb-4">{benefit.icon}</div>
                    <CardTitle className="text-xl font-semibold text-gray-900">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:w-1/2"
            >
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Community Features</Badge>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">What You Get as a Member</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our community is designed to help you grow as a trader with valuable resources and support.
              </p>
              <div className="space-y-4">
                {[
                  "Access to private Discord server with 5,000+ traders",
                  "Daily market analysis and trade ideas",
                  "Weekly live trading sessions",
                  "Monthly Q&A with professional traders",
                  "Early access to new strategies and tools",
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
              <Button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white">
                Join Now <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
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
                  alt="Trading community"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Membership Plans Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">Membership Plans</Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Choose Your Membership</h2>
            <p className="text-xl text-gray-600">Select the plan that best fits your trading journey and goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Basic",
                price: "₹999",
                duration: "per month",
                description: "Perfect for beginners looking to learn the basics of trading.",
                features: [
                  "Access to community forum",
                  "Basic strategy guides",
                  "Weekly market analysis",
                  "Email support",
                ],
                buttonText: "Get Started",
                highlighted: false,
              },
              {
                name: "Pro",
                price: "₹2,499",
                duration: "per month",
                description: "For serious traders who want to take their skills to the next level.",
                features: [
                  "Everything in Basic",
                  "Access to all strategies",
                  "Daily trade ideas",
                  "Live trading sessions",
                  "Priority support",
                ],
                buttonText: "Join Pro",
                highlighted: true,
              },
              {
                name: "Elite",
                price: "₹5,999",
                duration: "per month",
                description: "For professional traders seeking advanced strategies and personalized guidance.",
                features: [
                  "Everything in Pro",
                  "One-on-one mentoring",
                  "Custom strategy development",
                  "Algorithmic trading tools",
                  "24/7 support",
                ],
                buttonText: "Join Elite",
                highlighted: false,
              },
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className={`h-full relative overflow-hidden ${plan.highlighted ? "border-blue-500 shadow-lg" : "border-gray-200"}`}
                >
                  {plan.highlighted && (
                    <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 transform translate-x-8 translate-y-4 rotate-45">
                      Popular
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-gray-900">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-3xl font-bold text-blue-600">{plan.price}</span>
                      <span className="text-gray-500 ml-1">{plan.duration}</span>
                    </div>
                    <p className="text-gray-600 mt-2">{plan.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${plan.highlighted ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-900"}`}
                    >
                      {plan.buttonText}
                    </Button>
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
              <h2 className="text-3xl font-bold mb-6">Ready to Join Our Trading Community?</h2>
              <p className="text-xl mb-8">Take the first step towards becoming a better trader today.</p>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                Join Now
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
