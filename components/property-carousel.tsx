"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, ChevronLeft, ChevronRight, Bed, Bath, Square } from "lucide-react"

const properties = [
  {
    id: 1,
    title: "Forest City Collection",
    subtitle: "1801 Forest City",
    location: "30 Forest City TWP, MI",
    type: "Cabin",
    bedrooms: 3,
    bathrooms: 2,
    area: "1,200 sq ft",
    price: "$2,500/month",
    image: "/placeholder.svg?height=200&width=320&text=Forest House 1",
    featured: true,
  },
  {
    id: 2,
    title: "Mountain View Retreat",
    subtitle: "Alpine Lodge Series",
    location: "45 Mountain Ridge, CO",
    type: "Lodge",
    bedrooms: 4,
    bathrooms: 3,
    area: "1,800 sq ft",
    price: "$3,200/month",
    image: "/placeholder.svg?height=200&width=320&text=Mountain Lodge",
    featured: false,
  },
  {
    id: 3,
    title: "Lakeside Haven",
    subtitle: "Waterfront Collection",
    location: "12 Lake Shore Dr, WA",
    type: "Cottage",
    bedrooms: 2,
    bathrooms: 2,
    area: "950 sq ft",
    price: "$2,800/month",
    image: "/placeholder.svg?height=200&width=320&text=Lake House",
    featured: false,
  },
  {
    id: 4,
    title: "Woodland Sanctuary",
    subtitle: "Nature's Embrace",
    location: "88 Pine Valley, OR",
    type: "Cabin",
    bedrooms: 3,
    bathrooms: 2.5,
    area: "1,400 sq ft",
    price: "$2,900/month",
    image: "/placeholder.svg?height=200&width=320&text=Woodland Cabin",
    featured: false,
  },
]

export default function PropertyCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % properties.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextProperty = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % properties.length)
    setIsAutoPlaying(false)
  }

  const prevProperty = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + properties.length) % properties.length)
    setIsAutoPlaying(false)
  }

  const goToProperty = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  const currentProperty = properties[currentIndex]

  return (
    <div className="relative w-96">
      {/* Main Property Card */}
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        transition={{ duration: 0.3 }}
        className="bg-white/15 backdrop-blur-xl rounded-3xl p-8 border border-white/30 shadow-2xl"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {/* Navigation Arrows */}
        <div className="absolute top-4 right-4 flex gap-2 z-10">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevProperty}
            className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300"
          >
            <ChevronLeft className="h-4 w-4 text-white" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextProperty}
            className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300"
          >
            <ChevronRight className="h-4 w-4 text-white" />
          </motion.button>
        </div>

        {/* Property Image with Animation */}
        <div className="relative h-52 rounded-2xl overflow-hidden mb-6 shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProperty.id}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="relative w-full h-full"
            >
              <Image
                src={currentProperty.image || "/placeholder.svg"}
                alt={currentProperty.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

              {/* Featured Badge */}
              {currentProperty.featured && (
                <div className="absolute top-3 left-3">
                  <span className="bg-amber-500 text-white text-xs font-semibold px-2 py-1 rounded-full">Featured</span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Property Details with Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProperty.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="text-white">
              <p className="text-base font-medium opacity-95">{currentProperty.title}</p>
              <p className="text-sm opacity-75">{currentProperty.subtitle}</p>
              <p className="text-sm opacity-75 mt-1 flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {currentProperty.location}
              </p>
            </div>

            {/* Property Stats */}
            <div className="flex items-center gap-4 text-white/80 text-sm">
              <div className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                <span>{currentProperty.bedrooms}</span>
              </div>
              <div className="flex items-center gap-1">
                <Bath className="h-4 w-4" />
                <span>{currentProperty.bathrooms}</span>
              </div>
              <div className="flex items-center gap-1">
                <Square className="h-4 w-4" />
                <span>{currentProperty.area}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-white">
                <p className="text-base font-medium opacity-90">{currentProperty.type}</p>
                <p className="text-lg font-bold text-amber-400">{currentProperty.price}</p>
              </div>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  size="sm"
                  className="bg-white/25 hover:bg-white/35 text-white rounded-full p-3 transition-all duration-300 border border-white/20"
                >
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {properties.map((_, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              onClick={() => goToProperty(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-amber-400 w-6" : "bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Property Counter */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="absolute -bottom-4 -left-4 bg-white/20 backdrop-blur-xl rounded-2xl p-4 border border-white/30"
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-white">{String(currentIndex + 1).padStart(2, "0")}</div>
          <div className="text-xs text-white/70">of {String(properties.length).padStart(2, "0")}</div>
        </div>
      </motion.div>

      {/* Next Property Preview */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute -top-6 -right-6 w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/30 shadow-lg"
      >
        <Image
          src={properties[(currentIndex + 1) % properties.length].image || "/placeholder.svg"}
          alt="Next property"
          fill
          className="object-cover opacity-70 hover:opacity-100 transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute bottom-1 left-1 right-1">
          <div className="text-white text-xs font-medium truncate">
            {properties[(currentIndex + 1) % properties.length].title}
          </div>
        </div>
      </motion.div>

      {/* Auto-play Indicator */}
      {isAutoPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-4 left-4 flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1"
        >
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-white text-xs font-medium">Auto</span>
        </motion.div>
      )}
    </div>
  )
}
