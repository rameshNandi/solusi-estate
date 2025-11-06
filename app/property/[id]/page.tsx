"use client"

import { Input } from "@/components/ui/input"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { fadeIn, staggerContainer } from "@/lib/animations"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import PropertyGallery from "@/components/property-gallery"
import PropertyContactForm from "@/components/property-contact-form"
import PropertyMap from "@/components/property-map"
import { Bed, Bath, Square, Car, Calendar, Heart, Share2, Printer, CheckCircle2 } from "lucide-react"
import { saleProperties, rentalProperties } from "@/lib/data"

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  // In a real app, you would fetch the property data based on the ID
  // For this example, we'll just use the first property from our mock data
  const property = [...saleProperties, ...rentalProperties][0]
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="overflow-hidden">
      {/* Property Gallery */}
      <PropertyGallery
        images={[
          "/placeholder.svg?height=600&width=1200&text=Property Image 1",
          "/placeholder.svg?height=600&width=1200&text=Property Image 2",
          "/placeholder.svg?height=600&width=1200&text=Property Image 3",
          "/placeholder.svg?height=600&width=1200&text=Property Image 4",
        ]}
      />

      {/* Property Details */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">
                {/* Header */}
                <motion.div variants={fadeIn} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <Badge className="bg-blue-600 hover:bg-blue-700">For Sale</Badge>
                      <h1 className="text-3xl md:text-4xl font-bold mt-2">Luxury Waterfront Villa</h1>
                      <p className="text-lg text-gray-600">123 Oceanview Drive, Miami, FL 33139</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-blue-600">$2,450,000</p>
                      <p className="text-gray-600">$850/sq.ft</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 py-4 border-y">
                    <div className="flex items-center gap-2">
                      <Bed className="h-5 w-5 text-blue-600" />
                      <span>4 Bedrooms</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="h-5 w-5 text-blue-600" />
                      <span>3.5 Bathrooms</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Square className="h-5 w-5 text-blue-600" />
                      <span>2,850 sq.ft</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Car className="h-5 w-5 text-blue-600" />
                      <span>2 Garage Spaces</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <span>Built in 2018</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className={isFavorite ? "text-red-500" : ""}
                      onClick={() => setIsFavorite(!isFavorite)}
                    >
                      <Heart className={`h-4 w-4 mr-2 ${isFavorite ? "fill-current" : ""}`} />
                      {isFavorite ? "Saved" : "Save"}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm">
                      <Printer className="h-4 w-4 mr-2" />
                      Print
                    </Button>
                  </div>
                </motion.div>

                {/* Tabs */}
                <motion.div variants={fadeIn}>
                  <Tabs defaultValue="description">
                    <TabsList className="grid grid-cols-4 mb-8">
                      <TabsTrigger value="description">Description</TabsTrigger>
                      <TabsTrigger value="details">Details</TabsTrigger>
                      <TabsTrigger value="features">Features</TabsTrigger>
                      <TabsTrigger value="location">Location</TabsTrigger>
                    </TabsList>

                    <TabsContent value="description" className="space-y-4">
                      <p className="text-gray-700">
                        This stunning waterfront villa offers luxurious living with breathtaking ocean views from nearly
                        every room. Designed by award-winning architect Michael Johnson, this contemporary masterpiece
                        seamlessly blends indoor and outdoor living spaces.
                      </p>
                      <p className="text-gray-700">
                        The open floor plan features floor-to-ceiling windows that flood the space with natural light
                        and showcase the panoramic water views. The gourmet kitchen is equipped with top-of-the-line
                        appliances, custom cabinetry, and a large center island perfect for entertaining.
                      </p>
                      <p className="text-gray-700">
                        The luxurious primary suite includes a private balcony, walk-in closet, and a spa-like bathroom
                        with a soaking tub and rainfall shower. Three additional bedrooms, each with their own ensuite
                        bathroom, provide comfortable accommodations for family and guests.
                      </p>
                      <p className="text-gray-700">
                        Outside, the property features a resort-style pool, spacious deck, outdoor kitchen, and private
                        dock. Additional amenities include a home theater, wine cellar, smart home technology, and a
                        two-car garage.
                      </p>
                    </TabsContent>

                    <TabsContent value="details" className="space-y-6">
                      <div>
                        <h3 className="text-lg font-bold mb-3">Property Details</h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Property ID</span>
                            <span className="font-medium">BSE-10045</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Property Type</span>
                            <span className="font-medium">Villa</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Property Status</span>
                            <span className="font-medium">For Sale</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Property Size</span>
                            <span className="font-medium">2,850 sq.ft</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Land Size</span>
                            <span className="font-medium">0.35 acres</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Bedrooms</span>
                            <span className="font-medium">4</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Bathrooms</span>
                            <span className="font-medium">3.5</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Garage</span>
                            <span className="font-medium">2 Cars</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Year Built</span>
                            <span className="font-medium">2018</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Property Price</span>
                            <span className="font-medium">$2,450,000</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold mb-3">Additional Details</h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Cooling</span>
                            <span className="font-medium">Central A/C</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Heating</span>
                            <span className="font-medium">Forced Air</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Water</span>
                            <span className="font-medium">City Water</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Sewer</span>
                            <span className="font-medium">Public Sewer</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">HOA Fee</span>
                            <span className="font-medium">$750/month</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Property Tax</span>
                            <span className="font-medium">$18,500/year</span>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="features" className="space-y-6">
                      <div>
                        <h3 className="text-lg font-bold mb-4">Interior Features</h3>
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                          {[
                            "Open Floor Plan",
                            "Smart Home System",
                            "Wine Cellar",
                            "Home Theater",
                            "Chef's Kitchen",
                            "Walk-in Closets",
                            "Marble Countertops",
                            "Custom Cabinetry",
                            "Hardwood Floors",
                          ].map((feature, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 text-blue-600" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold mb-4">Exterior Features</h3>
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                          {[
                            "Waterfront",
                            "Private Dock",
                            "Infinity Pool",
                            "Outdoor Kitchen",
                            "Landscaped Garden",
                            "Covered Patio",
                            "Fire Pit",
                            "Outdoor Shower",
                            "Security System",
                          ].map((feature, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 text-blue-600" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold mb-4">Community Features</h3>
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                          {[
                            "Gated Community",
                            "24/7 Security",
                            "Tennis Courts",
                            "Clubhouse",
                            "Fitness Center",
                            "Walking Trails",
                          ].map((feature, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 text-blue-600" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="location">
                      <div className="space-y-6">
                        <div className="h-[400px] bg-gray-200 rounded-lg overflow-hidden">
                          <PropertyMap address="123 Oceanview Drive, Miami, FL 33139" />
                        </div>

                        <div>
                          <h3 className="text-lg font-bold mb-4">Nearby Amenities</h3>
                          <div className="grid sm:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-medium mb-2">Schools</h4>
                              <ul className="space-y-1 text-gray-700">
                                <li>Miami Beach Elementary - 0.5 miles</li>
                                <li>Nautilus Middle School - 0.8 miles</li>
                                <li>Miami Beach Senior High - 1.2 miles</li>
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">Shopping</h4>
                              <ul className="space-y-1 text-gray-700">
                                <li>Lincoln Road Mall - 1.5 miles</li>
                                <li>Bal Harbour Shops - 2.3 miles</li>
                                <li>Aventura Mall - 8.5 miles</li>
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">Dining</h4>
                              <ul className="space-y-1 text-gray-700">
                                <li>Joe's Stone Crab - 1.2 miles</li>
                                <li>Prime 112 - 1.8 miles</li>
                                <li>Nobu Miami - 2.1 miles</li>
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">Transportation</h4>
                              <ul className="space-y-1 text-gray-700">
                                <li>Miami International Airport - 15 miles</li>
                                <li>Port of Miami - 5 miles</li>
                                <li>Metrobus Stop - 0.3 miles</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </motion.div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div initial="hidden" animate="visible" variants={fadeIn} className="sticky top-8 space-y-8">
                <PropertyContactForm />

                {/* Agent Info */}
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                  <h3 className="text-lg font-bold mb-4">Listing Agent</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative h-16 w-16 rounded-full overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=64&width=64&text=Agent"
                        alt="Agent"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold">Sarah Johnson</h4>
                      <p className="text-gray-600">Senior Real Estate Agent</p>
                      <p className="text-sm text-gray-500">License #RE123456</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Phone:</strong> (555) 123-4567
                    </p>
                    <p>
                      <strong>Email:</strong> sarah@blueskyestates.com
                    </p>
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600">
                    Contact Agent
                  </Button>
                </div>

                {/* Mortgage Calculator */}
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                  <h3 className="text-lg font-bold mb-4">Mortgage Calculator</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Home Price</label>
                      <Input defaultValue="$2,450,000" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Down Payment</label>
                      <Input defaultValue="$490,000" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Interest Rate</label>
                      <Input defaultValue="6.5%" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Loan Term</label>
                      <Input defaultValue="30 years" />
                    </div>
                    <Button variant="outline" className="w-full">
                      Calculate Payment
                    </Button>
                    <div className="text-center pt-2">
                      <p className="text-sm text-gray-600">Estimated Monthly Payment</p>
                      <p className="text-2xl font-bold text-blue-600">$12,450</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Properties */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-2xl md:text-3xl font-bold mb-8"
          >
            Similar Properties
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {saleProperties.slice(0, 3).map((property, index) => (
              <motion.div key={index} variants={fadeIn} className="bg-white rounded-lg overflow-hidden shadow-md">
                <div className="relative h-48">
                  <Image
                    src={`/placeholder.svg?height=200&width=400&text=Property ${index + 1}`}
                    alt={property.title}
                    fill
                    className="object-cover"
                  />
                  <Badge className="absolute top-3 left-3 bg-blue-600">For Sale</Badge>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{property.title}</h3>
                  <p className="text-gray-600 mb-3">{property.location}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-blue-600">{property.price}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Bed className="h-4 w-4" />
                      {property.bedrooms}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      {property.bathrooms}
                    </span>
                    <span className="flex items-center gap-1">
                      <Square className="h-4 w-4" />
                      {property.area}
                    </span>
                  </div>
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
