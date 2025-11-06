"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { fadeIn, staggerContainer } from "@/lib/animations"

interface FAQItem {
  id: number
  question: string
  answer: string
  image: string
  title: string
}

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "How can I contact customer support?",
    answer:
      "You can reach our customer support team 24/7 through multiple channels including phone, email, live chat, or by visiting our office. Our dedicated team is always ready to assist you with any inquiries or concerns.",
    image: "/placeholder.svg?height=300&width=400&text=Customer Support",
    title: "Customer Support",
  },
  {
    id: 2,
    question: "What payment methods do you accept?",
    answer:
      "We accept all major payment methods including credit cards (Visa, MasterCard, American Express), bank transfers, PayPal, and cryptocurrency. We also offer flexible financing options for qualified buyers.",
    image: "/placeholder.svg?height=300&width=400&text=Payment Methods",
    title: "Payment Methods",
  },
  {
    id: 3,
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for most items. Items must be unused and in their original packaging to be eligible for a refund. Please see our Returns & Refunds page for more details.",
    image: "/placeholder.svg?height=300&width=400&text=Modern Dining Room",
    title: "What is your return policy?",
  },
  {
    id: 4,
    question: "Can I cancel my order after it's been placed?",
    answer:
      "Yes, you can cancel your order within 24 hours of placement without any charges. After 24 hours, cancellation may be subject to fees depending on the processing stage of your order.",
    image: "/placeholder.svg?height=300&width=400&text=Order Cancellation",
    title: "Order Cancellation",
  },
  {
    id: 5,
        
    question: "Do you offer gift wrapping services?",
    answer:
      "We offer premium gift wrapping services for a small additional fee. Choose from various wrapping options and include a personalized message card with your gift.",
    image: "/placeholder.svg?height=300&width=400&text=Gift Wrapping",
    title: "Gift Wrapping Services",
  },
]
11000000000  
export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(2) // Default to index 2 (03)

  const activeFAQ = faqData[activeIndex]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-12 items-start"
        >
          {/* Left Content */}
          <motion.div variants={fadeIn} className="space-y-8">
            {/* Header */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                YOUR QUESTIONS
                <br />
                OUR ANSWERS
              </h2>
            </div>

            {/* Dynamic Number */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="text-[120px] md:text-[150px] lg:text-[180px] font-bold text-muted leading-none"
                >
                  {String(activeFAQ.id).padStart(2, "0")}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dynamic Image */}
            {/* <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl"
              >
                <Image
                  src={activeFAQ.image || "/placeholder.svg"}
                  alt={activeFAQ.title}
                  fill
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence> */}

            {/* Dynamic Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="space-y-4"
              >
                <h3 className="text-xl md:text-2xl font-bold text-foreground">{activeFAQ.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{activeFAQ.answer}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Content */}
          <motion.div variants={fadeIn} className="space-y-8">
            {/* Description */}
            <p className="text-muted-foreground text-lg leading-relaxed">
              Whether you're seeking expert advice, exploring our FAQs, or looking for solutions tailored to your needs,
              we're here to help. Our goal is to ensure you receive insightful guidance and clarity on any topic you're
              curious about.
            </p>

            {/* FAQ List */}
            <div className="space-y-3">
              {faqData.map((faq, index) => (
                <motion.button
                  key={faq.id}
                  variants={fadeIn}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left p-4 md:p-6 rounded-2xl transition-all duration-300 group ${
                    activeIndex === index
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-card text-card-foreground hover:bg-muted/50 shadow-sm border border-border"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span
                        className={`text-sm font-medium ${
                          activeIndex === index ? "text-primary-foreground/80" : "text-primary"
                        }`}
                      >
                        /{String(faq.id).padStart(2, "0")}
                      </span>
                      <span className="font-medium text-base md:text-lg">{faq.question}</span>
                    </div>
                    <motion.div
                      animate={{ rotate: activeIndex === index ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        activeIndex === index
                          ? "bg-primary-foreground/20"
                          : "bg-muted group-hover:bg-muted-foreground/20"
                      }`}
                    >
                      <ArrowUpRight
                        className={`h-4 w-4 ${activeIndex === index ? "text-primary-foreground" : "text-muted-foreground"}`}
                      />
                    </motion.div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
