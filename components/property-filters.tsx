"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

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

interface PropertyFiltersProps {
  properties: Property[]
  onFilterChange: (filteredProperties: Property[]) => void
}

export default function PropertyFilters({ properties, onFilterChange }: PropertyFiltersProps) {
  const [priceRange, setPriceRange] = useState([0, 5000000])
  const [bedrooms, setBedrooms] = useState<number | null>(null)
  const [bathrooms, setBathrooms] = useState<number | null>(null)
  const [propertyTypes, setPropertyTypes] = useState<string[]>([])

  const handleFilterChange = () => {
    let filtered = properties

    // Filter by price range
    filtered = filtered.filter((property) => {
      const price = Number.parseInt(property.price.replace(/[$,]/g, ""))
      return price >= priceRange[0] && price <= priceRange[1]
    })

    // Filter by bedrooms
    if (bedrooms !== null) {
      filtered = filtered.filter((property) => property.bedrooms >= bedrooms)
    }

    // Filter by bathrooms
    if (bathrooms !== null) {
      filtered = filtered.filter((property) => property.bathrooms >= bathrooms)
    }

    // Filter by property types
    if (propertyTypes.length > 0) {
      filtered = filtered.filter((property) => propertyTypes.includes(property.type.toLowerCase()))
    }

    onFilterChange(filtered)
  }

  const handlePropertyTypeChange = (type: string, checked: boolean) => {
    if (checked) {
      setPropertyTypes([...propertyTypes, type])
    } else {
      setPropertyTypes(propertyTypes.filter((t) => t !== type))
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Price Range */}
          <div>
            <Label className="text-base font-medium mb-3 block">Price Range</Label>
            <Slider value={priceRange} onValueChange={setPriceRange} max={5000000} step={50000} className="mb-3" />
            <div className="flex justify-between text-sm text-gray-600">
              <span>${priceRange[0].toLocaleString()}</span>
              <span>${priceRange[1].toLocaleString()}</span>
            </div>
          </div>

          {/* Bedrooms */}
          <div>
            <Label className="text-base font-medium mb-3 block">Bedrooms</Label>
            <div className="grid gri-cols-3 gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <Button
                  key={num}
                  variant={bedrooms === num ? "default" : "outline"}
                  size="sm"
                  onClick={() => setBedrooms(bedrooms === num ? null : num)}
                  className="w-full"
                >
                  {num}+
                </Button>
              ))}
            </div>
          </div>

          {/* Bathrooms */}
          <div>
            <Label className="text-base font-medium mb-3 block">Bathrooms</Label>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4].map((num) => (
                <Button
                  key={num}
                  variant={bathrooms === num ? "default" : "outline"}
                  size="sm"
                  onClick={() => setBathrooms(bathrooms === num ? null : num)}
                  className="w-full"
                >
                  {num}+
                </Button>
              ))}
            </div>
          </div>

          {/* Property Type */}
          <div>
            <Label className="text-base font-medium mb-3 block">Property Type</Label>
            <div className="space-y-3">
              {["house", "apartment", "villa", "condo", "townhouse"].map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={type}
                    checked={propertyTypes.includes(type)}
                    onCheckedChange={(checked) => handlePropertyTypeChange(type, checked as boolean)}
                  />
                  <Label htmlFor={type} className="capitalize">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Apply Filters */}
          <Button
            onClick={handleFilterChange}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600"
          >
            Apply Filters
          </Button>

          {/* Clear Filters */}
          <Button
            variant="outline"
            onClick={() => {
              setPriceRange([0, 5000000])
              setBedrooms(null)
              setBathrooms(null)
              setPropertyTypes([])
              onFilterChange(properties)
            }}
            className="w-full"
          >
            Clear All
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
