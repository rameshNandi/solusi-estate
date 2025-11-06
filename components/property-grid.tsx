"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bed, Bath, Square, MapPin, Heart } from "lucide-react"
import { fadeIn, staggerContainer } from "@/lib/animations"

interface Property {
  title: string
  location: string
  price: string
  pricePerSqft?: string
  bedrooms: number
  bathrooms: number
  area: string
  type: string
}

interface PropertyGridProps {
  properties: Property[]
  type: "rent" | "sale"
}

export default function PropertyGrid({ properties, type }: PropertyGridProps) {
  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{properties.length} Properties Found</h2>
        <select className="border border-gray-300 rounded-lg px-4 py-2">
          <option>Sort by: Newest</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Size: Largest First</option>
        </select>
      </div>

      <motion.div variants={staggerContainer} className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        {properties.map((property, index) => (
          <motion.div
            key={index}
            variants={fadeIn}
            className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="relative h-64 overflow-hidden">
              <Image
                src={`/placeholder.svg?height=300&width=400&text=Property ${index + 1}`}
                alt={property.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-blue-600 hover:bg-blue-700">For {type === "rent" ? "Rent" : "Sale"}</Badge>
              </div>
              <Button size="sm" variant="ghost" className="absolute top-4 right-4 bg-white/80 hover:bg-white">
                <Heart className="h-4 w-4" />
              </Button>
            </div>

            <div className="p-6">
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">{property.location}</span>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{property.title}</h3>

              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-blue-600">{property.price}</span>
                {property.pricePerSqft && <span className="text-gray-500 text-sm">{property.pricePerSqft}</span>}
              </div>

              <div className="flex items-center gap-4 text-gray-600 mb-6">
                <div className="flex items-center gap-1">
                  <Bed className="h-4 w-4" />
                  <span className="text-sm">{property.bedrooms}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Bath className="h-4 w-4" />
                  <span className="text-sm">{property.bathrooms}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Square className="h-4 w-4" />
                  <span className="text-sm">{property.area}</span>
                </div>
              </div>

              <Link href={`/property/${index + 1}`}>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600">
                  View Details
                </Button>
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-12">
        <Button variant="outline" disabled>
          Previous
        </Button>
        <Button className="bg-blue-600 hover:bg-blue-700">1</Button>
        <Button variant="outline">2</Button>
        <Button variant="outline">3</Button>
        <Button variant="outline">Next</Button>
      </div>
    </motion.div>
  )
}
