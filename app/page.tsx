"use client"

import { motion } from "framer-motion"
import Hero from "@/components/hero"
import FeaturedProperties from "@/components/featured-properties"
import TrustedAdvisors from "@/components/trusted-advisors"
import Testimonials from "@/components/testimonials"
import FAQSection from "@/components/faq-section"
import LatestBlogs from "@/components/latest-blogs"
import ContactSection from "@/components/contact-section"
import SearchBar from "@/components/search-bar"
import { fadeIn } from "@/lib/animations"

export default function Home() {
  return (
    <div className="overflow-hidden bg-background">
      <Hero />
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <TrustedAdvisors />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <FeaturedProperties />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <Testimonials />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <FAQSection />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <LatestBlogs />
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
        <ContactSection />
      </motion.div>
    </div>
  )
}

