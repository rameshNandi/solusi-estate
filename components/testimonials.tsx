"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"
import { fadeIn } from "@/lib/animations"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "First-time Home Buyer",
    image: "/placeholder.svg?height=80&width=80&text=SJ",
    rating: 5,
    text: "Blue Estates made my dream of homeownership a reality. Their team was incredibly patient and knowledgeable, guiding me through every step of the process. I couldn't be happier with my new home!",
  },
  {
    name: "Michael Chen",
    role: "Property Investor",
    image: "/placeholder.svg?height=80&width=80&text=MC",
    rating: 5,
    text: "As a real estate investor, I've worked with many agencies, but Blue Estates stands out. Their market insights and professional service have helped me build a successful portfolio.",
  },
  {
    name: "Emily Rodriguez",
    role: "Home Seller",
    image: "/placeholder.svg?height=80&width=80&text=ER",
    rating: 5,
    text: "Selling our family home was emotional, but the Blue Estates team handled everything with care and professionalism. They got us the best price and made the process stress-free.",
  },
  {
    name: "David Thompson",
    role: "Luxury Home Buyer",
    image: "/placeholder.svg?height=80&width=80&text=DT",
    rating: 5,
    text: "The attention to detail and personalized service from Blue Estates exceeded our expectations. They understood exactly what we were looking for in our luxury home.",
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about their experience with
            Blue Estates.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl p-8 md:p-12 shadow-xl border border-border"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="h-20 w-20 md:h-24 md:w-24 rounded-full overflow-hidden border-4 border-muted">
                      <Image
                        src={testimonials[currentIndex].image || "/placeholder.svg"}
                        alt={testimonials[currentIndex].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-primary rounded-full p-2">
                      <Quote className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-primary fill-current" />
                    ))}
                  </div>

                  <p className="text-lg md:text-xl text-card-foreground mb-6 leading-relaxed">
                    "{testimonials[currentIndex].text}"
                  </p>

                  <div>
                    <h4 className="text-xl font-bold text-card-foreground">{testimonials[currentIndex].name}</h4>
                    <p className="text-primary font-medium">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="rounded-full w-12 h-12 p-0 bg-transparent"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="rounded-full w-12 h-12 p-0 bg-transparent"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
