"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Award, Users, Home, TrendingUp, Star, CheckCircle } from "lucide-react"
import { fadeIn, staggerContainer } from "@/lib/animations"

export default function TrustedAdvisors() {
  const stats = [
    {
      number: "17K+",
      label: "Satisfied Customers",
      icon: Users,
      color: "bg-primary",
      gradient: "from-primary to-primary/80",
    },
    {
      number: "25+",
      label: "Years of Experience",
      icon: TrendingUp,
      color: "bg-secondary",
      gradient: "from-secondary to-secondary/80",
    },
    {
      number: "150+",
      label: "Award Winning",
      icon: Award,
      color: "bg-accent",
      gradient: "from-accent to-accent/80",
    },
    {
      number: "25+",
      label: "Property Collections",
      icon: Home,
      color: "bg-muted-foreground",
      gradient: "from-muted-foreground to-muted-foreground/80",
    },
  ]

  const features = ["Expert Market Analysis", "24/7 Customer Support", "Personalized Service", "Proven Track Record"]

  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Content */}
          <motion.div variants={fadeIn} className="space-y-8">
            {/* Header */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 bg-muted text-muted-foreground px-4 py-2 rounded-full text-sm font-medium"
              >
                <Star className="h-4 w-4" />
                Trusted Excellence
              </motion.div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Your Trusted{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Real Estate
                </span>{" "}
                Advisors
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                A cutting-edge real estate agency that offers a seamless and immersive experience for finding your dream
                home in the heart of the city. We combine innovation with expertise to deliver exceptional results.
              </p>
            </div>

            {/* Features List */}
            <motion.div variants={staggerContainer} className="space-y-3">
              {features.map((feature, index) => (
                <motion.div key={index} variants={fadeIn} className="flex items-center gap-3 text-foreground">
                  <div className="w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="font-medium">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <motion.div
                    key={index}
                    variants={fadeIn}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group relative p-6 bg-card rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-border"
                  >
                    {/* Gradient Background on Hover */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                    ></div>

                    {/* Icon */}
                    <div
                      className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="h-6 w-6 text-primary-foreground" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <div className="text-3xl md:text-4xl font-bold text-card-foreground mb-2 group-hover:text-foreground transition-colors">
                        {stat.number}
                      </div>
                      <div className="text-sm text-muted-foreground font-medium group-hover:text-foreground transition-colors">
                        {stat.label}
                      </div>
                    </div>

                    {/* Hover Effect Border */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-colors duration-300"></div>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Bottom Text with Enhanced Badge */}
            {/* <motion.div
              variants={fadeIn}
              className="flex items-start gap-6 p-6 bg-muted/50 rounded-2xl border border-border"
            >
              <div className="flex-1">
                <p className="text-foreground leading-relaxed font-medium">
                  We have witnessed the ever-evolving landscape of the real estate market and become a trusted partner
                  by thousands of clients worldwide.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg cursor-pointer"
              >
                <span className="text-primary-foreground font-bold text-2xl">⚡</span>
              </motion.div>
            </motion.div> */}
          </motion.div>

          {/* Right Image */}
          <motion.div variants={fadeIn} className="relative">
            {/* Main Image Container */}
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl"
              >
                <Image
                  src="/placeholder.svg?height=600&width=500&text=Modern Luxury Home"
                  alt="Modern Luxury Home"
                  fill
                  className="object-cover"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </motion.div>

              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-xl border border-border"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-card-foreground">98%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Review Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="absolute -top-6 -right-6 bg-card p-4 rounded-2xl shadow-xl border border-border"
              >
                <div className="flex items-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-primary fill-current" />
                  ))}
                </div>
                <div className="text-sm font-medium text-card-foreground">5.0 Rating</div>
                <div className="text-xs text-muted-foreground">From 2,500+ Reviews</div>
              </motion.div>
            </div>

            {/* Floating Animation Elements */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute top-10 left-10 w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full opacity-60 blur-sm"
            />
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-20 right-10 w-6 h-6 bg-gradient-to-r from-secondary to-accent rounded-full opacity-40 blur-sm"
            />
            <motion.div
              animate={{
                y: [0, -25, 0],
                rotate: [0, 10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 2,
              }}
              className="absolute top-1/2 right-5 w-4 h-4 bg-gradient-to-r from-accent to-primary rounded-full opacity-50 blur-sm"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
