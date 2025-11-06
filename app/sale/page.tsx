"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { fadeIn } from "@/lib/animations"
import PropertyGrid from "@/components/property-grid"
import PropertyFilters from "@/components/property-filters"
import { saleProperties } from "@/lib/data"
import HeroSection from "@/components/hero-section"

export default function SalePage() {
  const [filteredProperties, setFilteredProperties] = useState(saleProperties)

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection
        title="Properties for Sale"
        description="Discover your dream home among our exclusive selection of properties for sale. From starter homes to luxury estates, find the perfect property that matches your vision and budget."
        gradientFrom="from-palette-light-yellow"
        gradientTo="to-palette-golden-yellow"
        height="lg"
        textAlign="left"
        maxWidth="max-w-4xl"
        titleClassName="text-palette-dark-teal"
        descriptionClassName="text-palette-dark-teal/90"
      />

      {/* Properties Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <motion.div initial="hidden" animate="visible" variants={fadeIn} className="lg:col-span-1">
              <PropertyFilters
                onFilterChange={(filtered) => setFilteredProperties(filtered)}
                properties={saleProperties}
              />
            </motion.div>
            <div className="lg:col-span-3">
              <PropertyGrid properties={filteredProperties} type="sale" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
