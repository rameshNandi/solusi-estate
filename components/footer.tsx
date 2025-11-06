"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { fadeIn, staggerContainer } from "@/lib/animations"
import ThemeToggle from "@/components/theme-toggle"

export default function Footer() {
  return (
    <footer className="bg-gradient-blue-cool dark:bg-background text-white dark:text-foreground">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* Company Info */}
          <motion.div variants={fadeIn} className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <div className="relative h-10 w-10">
                <Image src="/logo.png" alt="Blue Estates Logo" fill className="object-contain brightness-0 invert" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white dark:text-foreground">BLUE ESTATES</span>
                <span className="text-xs text-light-blue dark:text-muted-foreground -mt-1">Premium Real Estate</span>
              </div>
            </Link>
            <p className="text-light-blue dark:text-muted-foreground mb-6 leading-relaxed">
              Your trusted partner in finding the perfect property. We combine expertise with technology to deliver
              exceptional real estate experiences.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-white/10 hover:bg-accent hover:text-accent-foreground p-2 rounded-full transition-colors duration-300"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-accent hover:text-accent-foreground p-2 rounded-full transition-colors duration-300"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-accent hover:text-accent-foreground p-2 rounded-full transition-colors duration-300"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-accent hover:text-accent-foreground p-2 rounded-full transition-colors duration-300"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-6 text-white dark:text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/rent"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Properties for Rent
                </Link>
              </li>
              <li>
                <Link
                  href="/sale"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Properties for Sale
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-6 text-white dark:text-foreground">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Property Management
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Real Estate Investment
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Property Valuation
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Mortgage Services
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Legal Services
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Home Insurance
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-6 text-white dark:text-foreground">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent mt-1" />
                <div>
                  <p className="text-light-blue dark:text-muted-foreground">123 Real Estate Avenue</p>
                  <p className="text-light-blue dark:text-muted-foreground">New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent" />
                <p className="text-light-blue dark:text-muted-foreground">(555) 123-4567</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent" />
                <p className="text-light-blue dark:text-muted-foreground">info@blueestates.com</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 dark:border-border">
        <div className="container mx-auto px-4 py-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <p className="text-light-blue dark:text-muted-foreground text-sm">
              © {new Date().getFullYear()} Blue Estates. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Legal Links */}
              <div className="flex gap-6 text-sm">
                <Link
                  href="#"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="#"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Terms of Service
                </Link>
                <Link
                  href="#"
                  className="text-light-blue dark:text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
