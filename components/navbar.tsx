"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X, Home, Building, Key, DollarSign, BookOpen, Phone, Shield } from "lucide-react"
import ThemeToggle from "@/components/theme-toggle"

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: Building },
  { name: "Rent", href: "/rent", icon: Key },
  { name: "Sale", href: "/sale", icon: DollarSign },
  { name: "Blogs", href: "/blogs", icon: BookOpen },
  { name: "Contact", href: "/contact", icon: Phone },
  { name: "Admin Login", href: "/admin/login", icon: Shield },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isHomePage = pathname === "/"

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHomePage
          ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
              <div className="relative h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12">
                <Image src="/Home/SE-Logo.png" alt="SOLUSI ESTATE Logo" fill className="object-contain" />
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-lg sm:text-xl lg:text-2xl font-bold transition-colors duration-300 ${
                    scrolled || !isHomePage ? "text-foreground" : "text-white"
                  }`}
                >
                  SOLUSI ESTATE
                </span>
                <span
                  className={`text-xs -mt-1 hidden sm:block transition-colors duration-300 ${
                    scrolled || !isHomePage ? "text-muted-foreground" : "text-white/80"
                  }`}
                >
                  Dream To Reality
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.slice(0, 5).map((item) => (
              <motion.div key={item.name} whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
                <Link
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                    pathname === item.href
                      ? scrolled || !isHomePage
                        ? "text-foreground bg-muted"
                        : "text-white bg-white/20"
                      : scrolled || !isHomePage
                        ? "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.name}

                  {!scrolled && isHomePage ? (
                    <>
                      {pathname === item.href ? (
                        <motion.div
                          className="absolute bottom-0 left-1/2 h-0.5 bg-white transform -translate-x-1/2 w-8"
                          layoutId="activeUnderline"
                          transition={{ duration: 0.3 }}
                        />
                      ) : (
                        <motion.div
                          className="absolute bottom-0 left-1/2 h-0.5 bg-white/60 transform -translate-x-1/2 w-6 group-hover:w-8 group-hover:bg-white"
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </>
                  ) : (
                    <motion.div
                      className={`absolute bottom-0 left-1/2 h-0.5 bg-current transform -translate-x-1/2 ${
                        pathname === item.href ? "w-6" : "w-0 group-hover:w-6"
                      }`}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Contact Button, Theme Toggle & Admin Login */}
          <div className="hidden lg:flex items-center space-x-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                className={`transition-all duration-300 ${
                  scrolled || !isHomePage
                    ? "bg-background border-border text-foreground hover:bg-muted"
                    : "bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
                }`}
              >
                Contact Us
              </Button>
            </motion.div>

            {/* Theme Toggle */}
            <div className={scrolled || !isHomePage ? "" : "theme-toggle-hero"}>
              <ThemeToggle />
            </div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/admin/login">
                <Button
                  size="sm"
                  variant="ghost"
                  className={`transition-all duration-300 ${
                    scrolled || !isHomePage
                      ? "text-muted-foreground hover:text-foreground hover:bg-muted"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Shield className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.div whileTap={{ scale: 0.95 }}>
            <Button
              variant="ghost"
              size="sm"
              className={`lg:hidden transition-colors duration-300 ${
                scrolled || !isHomePage ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10"
              }`}
              onClick={() => setIsOpen(!isOpen)}
            >
              <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </motion.div>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background/95 backdrop-blur-md border-t border-border shadow-lg"
          >
            <div className="container mx-auto px-4 py-4">
              <motion.div
                initial="closed"
                animate="open"
                exit="closed"
                variants={{
                  open: {
                    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
                  },
                  closed: {
                    transition: { staggerChildren: 0.05, staggerDirection: -1 },
                  },
                }}
                className="flex flex-col space-y-2"
              >
                {navItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.name}
                      variants={{
                        open: { opacity: 1, x: 0 },
                        closed: { opacity: 0, x: -20 },
                      }}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          pathname === item.href
                            ? "bg-muted text-foreground shadow-sm"
                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{item.name}</span>
                      </Link>
                    </motion.div>
                  )
                })}

                {/* Mobile Theme Toggle and Contact Button */}
                <motion.div
                  variants={{
                    open: { opacity: 1, x: 0 },
                    closed: { opacity: 0, x: -20 },
                  }}
                  className="pt-4 border-t border-border space-y-3"
                >
                  <div className="flex items-center justify-between px-4">
                    <span className="text-sm font-medium text-foreground">Theme</span>
                    <ThemeToggle />
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Contact Us</Button>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
