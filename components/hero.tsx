"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Info, Twitter, Instagram, Linkedin } from "lucide-react"
import SearchBar from "./search-bar"
import PropertyCarousel from "./property-carousel"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/Home/hero1.jpg?height=1080&width=1920&text=Forest House Aerial View')`,
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between h-full px-4 sm:px-6 lg:px-12 pb-32 pt-8 lg:pt-0">
        {/* Left Content */}
        <div className="flex-1 max-w-2xl text-center lg:text-left mb-8 lg:mb-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -50 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extralight text-white mb-8 lg:mb-12 leading-[0.9] tracking-tight">
              Looking for
              <br />
              <span className="font-medium bg-gradient-to-r from-white via-blue-100 to-primary bg-clip-text text-transparent">
                a forest home?
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mb-6 lg:mb-8"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 sm:px-10 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                  Find a house
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-white/90 text-lg sm:text-xl max-w-lg leading-relaxed mx-auto lg:mx-0 font-light"
            >
              Discover the serenity of living amidst nature in our charming houses far from the hustle and bustle of the
              city forest.
            </motion.p>
          </motion.div>
        </div>

        {/* Right Property Carousel */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 50, scale: isVisible ? 1 : 0.9 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="hidden xl:block"
        >
          <PropertyCarousel />
        </motion.div>
      </div>

      {/* Bottom Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
        className="absolute bottom-4 sm:bottom-8 left-4 right-4 sm:left-6 sm:right-6 lg:left-12 lg:right-12 z-10"
      >
        <SearchBar />
      </motion.div>

      {/* Bottom Left Info Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        className="absolute bottom-4 sm:bottom-8 left-4 sm:left-6 lg:left-12 z-10"
      >
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            size="sm"
            variant="ghost"
            className="bg-white/10 hover:bg-white/20 text-white rounded-full p-3 backdrop-blur-sm transition-all duration-300"
          >
            <Info className="h-5 w-5" />
          </Button>
        </motion.div>
      </motion.div>

      {/* Bottom Right Social Icons */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 50 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="absolute bottom-4 sm:bottom-8 right-4 sm:right-6 lg:right-12 z-10 flex space-x-3"
      >
        {[Twitter, Instagram, Linkedin].map((Icon, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 + index * 0.1 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              size="sm"
              variant="ghost"
              className="bg-white/10 hover:bg-white/20 text-white rounded-full p-3 backdrop-blur-sm transition-all duration-300"
            >
              <Icon className="h-4 w-4" />
            </Button>
          </motion.div>
        ))}
      </motion.div>

      {/* Floating Animation Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 right-1/4 w-2 h-2 bg-white/30 rounded-full hidden lg:block"
      />
      <motion.div
        animate={{
          y: [0, -15, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-1/3 left-1/3 w-1 h-1 bg-white/40 rounded-full hidden lg:block"
      />
      <motion.div
        animate={{
          y: [0, -25, 0],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 bg-white/25 rounded-full hidden lg:block"
      />
    </section>
  )
}
