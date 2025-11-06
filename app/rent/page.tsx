"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { fadeIn } from "@/lib/animations"
import PropertyGrid from "@/components/property-grid"
import PropertyFilters from "@/components/property-filters"
import { rentalProperties } from "@/lib/data"
import HeroSection from "@/components/hero-section"

export default function RentPage() {
  const [filteredProperties, setFilteredProperties] = useState(rentalProperties)

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection
        title="Find Your Perfect Rental"
        description="Browse our extensive collection of premium rental properties in the most desirable locations. From cozy apartments to luxury homes, we have something for every lifestyle and budget."
        gradientFrom="from-palette-dark-teal"
        gradientTo="to-palette-medium-blue"
        height="lg"
        textAlign="left"
        maxWidth="max-w-4xl"
      />

      {/* Properties Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <motion.div initial="hidden" animate="visible" variants={fadeIn} className="lg:col-span-1">
              <PropertyFilters
                onFilterChange={(filtered) => setFilteredProperties(filtered)}
                properties={rentalProperties}
              />
            </motion.div>
            <div className="lg:col-span-3">
              <PropertyGrid properties={filteredProperties} type="rent" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
