"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Search, CalendarIcon, Users, MapPin, Minus, Plus } from "lucide-react"
import { format } from "date-fns"

interface SearchData {
  location: string
  checkIn: Date | undefined
  checkOut: Date | undefined
  guests: {
    adults: number
    children: number
  }
}

export default function HeroSearchbar() {
  const [searchData, setSearchData] = useState<SearchData>({
    location: "",
    checkIn: undefined,
    checkOut: undefined,
    guests: {
      adults: 1,
      children: 0,
    },
  })

  const [isGuestPopoverOpen, setIsGuestPopoverOpen] = useState(false)

  const handleSearch = () => {
    console.log("Search data:", searchData)
    // Implement search functionality here
    // You can navigate to search results page or filter properties
  }

  const updateGuests = (type: "adults" | "children", operation: "add" | "subtract") => {
    setSearchData((prev) => ({
      ...prev,
      guests: {
        ...prev.guests,
        [type]:
          operation === "add" ? prev.guests[type] + 1 : Math.max(type === "adults" ? 1 : 0, prev.guests[type] - 1),
      },
    }))
  }

  const totalGuests = searchData.guests.adults + searchData.guests.children

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
      className="w-full"
    >
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20 shadow-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Location */}
          <div className="space-y-1 lg:col-span-1">
            <label className="text-white/60 text-xs font-medium block">Where</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
              <Input
                placeholder="Search destinations"
                value={searchData.location}
                onChange={(e) => setSearchData((prev) => ({ ...prev, location: e.target.value }))}
                className="bg-transparent border-none text-white placeholder:text-white/40 pl-10 p-0 h-auto focus-visible:ring-0 text-sm"
              />
            </div>
          </div>

          {/* Check In */}
          <div className="space-y-1">
            <label className="text-white/60 text-xs font-medium block">Check in</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-start p-0 h-auto text-left font-normal bg-transparent hover:bg-transparent"
                >
                  <CalendarIcon className="h-4 w-4 mr-2 text-white/40" />
                  <span className="text-sm text-white/40">
                    {searchData.checkIn ? format(searchData.checkIn, "MMM dd") : "Add dates"}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={searchData.checkIn}
                  onSelect={(date) => setSearchData((prev) => ({ ...prev, checkIn: date }))}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Check Out */}
          <div className="space-y-1">
            <label className="text-white/60 text-xs font-medium block">Check out</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-start p-0 h-auto text-left font-normal bg-transparent hover:bg-transparent"
                >
                  <CalendarIcon className="h-4 w-4 mr-2 text-white/40" />
                  <span className="text-sm text-white/40">
                    {searchData.checkOut ? format(searchData.checkOut, "MMM dd") : "Add dates"}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={searchData.checkOut}
                  onSelect={(date) => setSearchData((prev) => ({ ...prev, checkOut: date }))}
                  disabled={(date) => date < new Date() || (searchData.checkIn && date <= searchData.checkIn)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Guests */}
          <div className="space-y-1">
            <label className="text-white/60 text-xs font-medium block">Who</label>
            <Popover open={isGuestPopoverOpen} onOpenChange={setIsGuestPopoverOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-start p-0 h-auto text-left font-normal bg-transparent hover:bg-transparent"
                >
                  <Users className="h-4 w-4 mr-2 text-white/40" />
                  <span className="text-sm text-white/40">
                    {totalGuests > 0 ? `${totalGuests} guest${totalGuests > 1 ? "s" : ""}` : "Add guests"}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80" align="start">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Adults</div>
                      <div className="text-sm text-gray-500">Ages 13 or above</div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 rounded-full p-0"
                        onClick={() => updateGuests("adults", "subtract")}
                        disabled={searchData.guests.adults <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center">{searchData.guests.adults}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 rounded-full p-0"
                        onClick={() => updateGuests("adults", "add")}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Children</div>
                      <div className="text-sm text-gray-500">Ages 2-12</div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 rounded-full p-0"
                        onClick={() => updateGuests("children", "subtract")}
                        disabled={searchData.guests.children <= 0}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center">{searchData.guests.children}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 rounded-full p-0"
                        onClick={() => updateGuests("children", "add")}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Search Button */}
          <div className="flex items-end sm:col-span-2 lg:col-span-1">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
              <Button
                onClick={handleSearch}
                className="bg-amber-600 hover:bg-amber-700 text-white w-full rounded-xl h-12 font-medium transition-all duration-200"
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
