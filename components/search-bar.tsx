"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MapPin, Home, DollarSign, Sliders } from "lucide-react"

export default function SearchBar() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="w-full max-w-6xl mx-auto"
    >
      <div className="bg-background/20 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-border/30">
        {/* Main Search Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          {/* Location Input */}
          <div className="relative lg:col-span-2">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground">
              <MapPin className="h-5 w-5" />
            </div>
            <Input
              placeholder="Enter location, city, or neighborhood"
              className="pl-12 h-14 bg-background/10 text-foreground placeholder:text-muted-foreground border border-border/20 rounded-2xl text-base font-medium focus:bg-background/20 focus:border-border/40 transition-all duration-300"
            />
          </div>

          {/* Property Type */}
          <div className="relative">
            <Select>
              <SelectTrigger className="h-14 bg-background/10 text-foreground border border-border/20 rounded-2xl focus:bg-background/20 focus:border-border/40 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <Home className="h-5 w-5 text-muted-foreground" />
                  <SelectValue placeholder="Property Type" className="text-foreground" />
                </div>
              </SelectTrigger>
              <SelectContent className="bg-background/95 backdrop-blur-xl border border-border rounded-2xl">
                <SelectItem value="all" className="rounded-xl">
                  All Types
                </SelectItem>
                <SelectItem value="house" className="rounded-xl">
                  House
                </SelectItem>
                <SelectItem value="apartment" className="rounded-xl">
                  Apartment
                </SelectItem>
                <SelectItem value="villa" className="rounded-xl">
                  Villa
                </SelectItem>
                <SelectItem value="cabin" className="rounded-xl">
                  Cabin
                </SelectItem>
                <SelectItem value="cottage" className="rounded-xl">
                  Cottage
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price Range */}
          <div className="relative">
            <Select>
              <SelectTrigger className="h-14 bg-background/10 text-foreground border border-border/20 rounded-2xl focus:bg-background/20 focus:border-border/40 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                  <SelectValue placeholder="Price Range" className="text-foreground" />
                </div>
              </SelectTrigger>
              <SelectContent className="bg-background/95 backdrop-blur-xl border border-border rounded-2xl">
                <SelectItem value="all" className="rounded-xl">
                  All Prices
                </SelectItem>
                <SelectItem value="0-1k" className="rounded-xl">
                  $0 - $1,000
                </SelectItem>
                <SelectItem value="1k-2k" className="rounded-xl">
                  $1,000 - $2,000
                </SelectItem>
                <SelectItem value="2k-3k" className="rounded-xl">
                  $2,000 - $3,000
                </SelectItem>
                <SelectItem value="3k-5k" className="rounded-xl">
                  $3,000 - $5,000
                </SelectItem>
                <SelectItem value="5k+" className="rounded-xl">
                  $5,000+
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Search Button */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="lg"
              className="h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-semibold text-base shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </motion.div>
        </div>

        {/* Advanced Filters Toggle */}
        <div className="flex items-center justify-between">
          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm font-medium transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Sliders className="h-4 w-4" />
            Advanced Filters
            <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.3 }} className="ml-1">
              ▼
            </motion.div>
          </motion.button>

          <div className="flex items-center gap-4 text-muted-foreground text-sm">
            <span>Popular: Forest Homes, Lakefront, Mountain View</span>
          </div>
        </div>

        {/* Expanded Filters */}
        <motion.div
          initial={false}
          animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="pt-6 border-t border-border/20 mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Bedrooms */}
              <div>
                <label className="text-muted-foreground text-sm font-medium mb-2 block">Bedrooms</label>
                <Select>
                  <SelectTrigger className="h-12 bg-background/10 text-foreground border border-border/20 rounded-xl">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="bg-background/95 backdrop-blur-xl">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="1">1+</SelectItem>
                    <SelectItem value="2">2+</SelectItem>
                    <SelectItem value="3">3+</SelectItem>
                    <SelectItem value="4">4+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Bathrooms */}
              <div>
                <label className="text-muted-foreground text-sm font-medium mb-2 block">Bathrooms</label>
                <Select>
                  <SelectTrigger className="h-12 bg-background/10 text-foreground border border-border/20 rounded-xl">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="bg-background/95 backdrop-blur-xl">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="1">1+</SelectItem>
                    <SelectItem value="2">2+</SelectItem>
                    <SelectItem value="3">3+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Square Footage */}
              <div>
                <label className="text-muted-foreground text-sm font-medium mb-2 block">Square Feet</label>
                <Select>
                  <SelectTrigger className="h-12 bg-background/10 text-foreground border border-border/20 rounded-xl">
                    <SelectValue placeholder="Any Size" />
                  </SelectTrigger>
                  <SelectContent className="bg-background/95 backdrop-blur-xl">
                    <SelectItem value="any">Any Size</SelectItem>
                    <SelectItem value="500-1000">500 - 1,000 sq ft</SelectItem>
                    <SelectItem value="1000-1500">1,000 - 1,500 sq ft</SelectItem>
                    <SelectItem value="1500-2000">1,500 - 2,000 sq ft</SelectItem>
                    <SelectItem value="2000+">2,000+ sq ft</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Amenities */}
              <div>
                <label className="text-muted-foreground text-sm font-medium mb-2 block">Amenities</label>
                <Select>
                  <SelectTrigger className="h-12 bg-background/10 text-foreground border border-border/20 rounded-xl">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-background/95 backdrop-blur-xl">
                    <SelectItem value="parking">Parking</SelectItem>
                    <SelectItem value="garden">Garden</SelectItem>
                    <SelectItem value="fireplace">Fireplace</SelectItem>
                    <SelectItem value="pool">Swimming Pool</SelectItem>
                    <SelectItem value="gym">Gym</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Quick Filter Tags */}
            <div className="mt-6">
              <p className="text-muted-foreground text-sm font-medium mb-3">Quick Filters:</p>
              <div className="flex flex-wrap gap-2">
                {["Pet Friendly", "Furnished", "Utilities Included", "Short Term", "Long Term", "New Listing"].map(
                  (tag) => (
                    <motion.button
                      key={tag}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-background/10 hover:bg-background/20 text-foreground/90 text-sm rounded-full border border-border/20 transition-all duration-300"
                    >
                      {tag}
                    </motion.button>
                  ),
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
