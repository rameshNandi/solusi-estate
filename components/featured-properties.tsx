"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Bed,
  Bath,
  Square,
  MapPin,
  Heart,
  ChevronLeft,
  ChevronRight,
  Star,
  Eye,
  Share2,
  Calendar,
  TrendingUp,
} from "lucide-react"
import { fadeIn, staggerContainer } from "@/lib/animations"
import { saleProperties } from "@/lib/data"

export default function FeaturedProperties() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [hoveredProperty, setHoveredProperty] = useState<number | null>(null)
  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const carouselRef = useRef<HTMLDivElement>(null)

  // Extended properties with additional data for modern UI
  const extendedProperties = saleProperties.map((property, index) => ({
    ...property,
    id: index + 1,
    rating: 4.5 + Math.random() * 0.5,
    views: Math.floor(Math.random() * 500) + 100,
    daysOnMarket: Math.floor(Math.random() * 30) + 1,
    priceChange: Math.random() > 0.5 ? "up" : "down",
    priceChangePercent: Math.floor(Math.random() * 10) + 1,
    virtualTour: Math.random() > 0.5,
    featured: index < 2,
    images: [
      `/placeholder.svg?height=400&width=600&text=Property ${index + 1} - Main`,
      `/placeholder.svg?height=400&width=600&text=Property ${index + 1} - Kitchen`,
      `/placeholder.svg?height=400&width=600&text=Property ${index + 1} - Bedroom`,
    ],
  }))

  const itemsPerView = {
    mobile: 1,
    tablet: 2,
    desktop: 3,
  }

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex + itemsPerView.desktop >= extendedProperties.length ? 0 : prevIndex + 1,
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, extendedProperties.length])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + itemsPerView.desktop >= extendedProperties.length ? 0 : prevIndex + 1))
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? Math.max(0, extendedProperties.length - itemsPerView.desktop) : prevIndex - 1,
    )
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  const toggleFavorite = (propertyId: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(propertyId)) {
        newFavorites.delete(propertyId)
      } else {
        newFavorites.add(propertyId)
      }
      return newFavorites
    })
  }

  const visibleProperties = extendedProperties.slice(currentIndex, currentIndex + itemsPerView.desktop)

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background via-muted/30 to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          {/* Header Section */}
          <motion.div variants={fadeIn} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="h-4 w-4" />
              Featured Collection
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              Premium{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Properties</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Discover our handpicked selection of exceptional properties that offer the perfect blend of luxury,
              comfort, and prime location. Each property is carefully curated to meet the highest standards.
            </p>
          </motion.div>

          {/* Carousel Controls */}
          <motion.div variants={fadeIn} className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-2xl font-bold text-foreground">{extendedProperties.length}</span>
                <span>Premium Properties</span>
              </div>
              {isAutoPlaying && (
                <div className="flex items-center gap-2 bg-muted/50 px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span className="text-xs text-muted-foreground">Auto-playing</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevSlide}
                className="w-12 h-12 bg-background border border-border rounded-full flex items-center justify-center hover:bg-muted transition-all duration-300 shadow-lg"
              >
                <ChevronLeft className="h-5 w-5 text-foreground" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextSlide}
                className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-all duration-300 shadow-lg"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </motion.div>

          {/* Properties Carousel */}
          <motion.div
            variants={fadeIn}
            className="relative"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="overflow-hidden rounded-3xl">
              <motion.div
                ref={carouselRef}
                className="flex gap-6"
                animate={{ x: `-${currentIndex * (100 / itemsPerView.desktop)}%` }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                {extendedProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3"
                    onMouseEnter={() => setHoveredProperty(property.id)}
                    onMouseLeave={() => setHoveredProperty(null)}
                  >
                    <div className="group relative bg-card rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-border/50">
                      {/* Property Image */}
                      <div className="relative h-72 overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={hoveredProperty === property.id ? 1 : 0}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.5 }}
                            className="relative w-full h-full"
                          >
                            <Image
                              src={hoveredProperty === property.id ? property.images[1] : property.images[0]}
                              alt={property.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                          </motion.div>
                        </AnimatePresence>

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        {/* Top Badges */}
                        <div className="absolute top-4 left-4 flex flex-col gap-2">
                          {property.featured && (
                            <Badge className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
                              ⭐ Featured
                            </Badge>
                          )}
                          <Badge className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
                            {property.type}
                          </Badge>
                          {property.virtualTour && (
                            <Badge variant="secondary" className="bg-background/90 text-foreground shadow-lg">
                              🏠 Virtual Tour
                            </Badge>
                          )}
                        </div>

                        {/* Top Right Actions */}
                        <div className="absolute top-4 right-4 flex flex-col gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => toggleFavorite(property.id)}
                            className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
                              favorites.has(property.id)
                                ? "bg-red-500 text-white"
                                : "bg-background/80 text-foreground hover:bg-background"
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${favorites.has(property.id) ? "fill-current" : ""}`} />
                          </motion.button>

                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-10 h-10 bg-background/80 hover:bg-background text-foreground rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300"
                          >
                            <Share2 className="h-4 w-4" />
                          </motion.button>
                        </div>

                        {/* Bottom Stats Overlay */}
                        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="flex items-center justify-between text-white text-sm">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1">
                                <Eye className="h-4 w-4" />
                                <span>{property.views}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-current text-accent" />
                                <span>{property.rating.toFixed(1)}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 text-xs bg-background/20 backdrop-blur-sm px-2 py-1 rounded-full">
                              <Calendar className="h-3 w-3" />
                              <span>{property.daysOnMarket} days</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Property Details */}
                      <div className="p-6">
                        {/* Location */}
                        <div className="flex items-center text-muted-foreground mb-3">
                          <MapPin className="h-4 w-4 mr-2 text-primary" />
                          <span className="text-sm font-medium">{property.location}</span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2 text-card-foreground">
                          {property.title}
                        </h3>

                        {/* Price Section */}
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-3xl font-bold text-foreground">{property.price}</span>
                            {property.pricePerSqft && (
                              <span className="text-muted-foreground text-sm ml-2">{property.pricePerSqft}</span>
                            )}
                          </div>
                          <div
                            className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                              property.priceChange === "up" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                            }`}
                          >
                            <TrendingUp className={`h-3 w-3 ${property.priceChange === "down" ? "rotate-180" : ""}`} />
                            <span>{property.priceChangePercent}%</span>
                          </div>
                        </div>

                        {/* Property Features */}
                        <div className="flex items-center gap-6 text-muted-foreground mb-6">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Bed className="h-4 w-4 text-primary" />
                            </div>
                            <span className="text-sm font-medium">{property.bedrooms} Beds</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Bath className="h-4 w-4 text-primary" />
                            </div>
                            <span className="text-sm font-medium">{property.bathrooms} Baths</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Square className="h-4 w-4 text-primary" />
                            </div>
                            <span className="text-sm font-medium">{property.area}</span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                          <Link href={`/property/${property.id}`} className="flex-1">
                            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold">
                              View Details
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            className="px-4 rounded-xl border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                          >
                            Tour
                          </Button>
                        </div>
                      </div>

                      {/* Hover Effect Border */}
                      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none"></div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: Math.ceil(extendedProperties.length / itemsPerView.desktop) }).map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    Math.floor(currentIndex / itemsPerView.desktop) === index
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted hover:bg-muted-foreground"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Bottom CTA Section */}
          <motion.div variants={fadeIn} className="text-center mt-16">
            <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-8 border border-border/50">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Ready to Find Your Dream Home?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Explore our complete collection of premium properties and find the perfect match for your lifestyle and
                budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/sale">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-8">
                    View All Properties
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-xl px-8 bg-transparent"
                  >
                    Schedule Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
