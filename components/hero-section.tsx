"use client"

import { motion } from "framer-motion"
import { fadeIn, staggerContainer } from "@/lib/animations"

interface HeroSectionProps {
  title: string
  description: string
  backgroundImage?: string
  gradientFrom?: string
  gradientTo?: string
  titleClassName?: string
  descriptionClassName?: string
  containerClassName?: string
  showGradientOverlay?: boolean
  height?: "sm" | "md" | "lg" | "xl"
  textAlign?: "left" | "center" | "right"
  maxWidth?: string
}

export default function HeroSection({
  title,
  description,
  backgroundImage,
  gradientFrom = "from-palette-medium-blue",
  gradientTo = "to-palette-light-blue",
  titleClassName = "",
  descriptionClassName = "",
  containerClassName = "",
  showGradientOverlay = true,
  height = "lg",
  textAlign = "left",
  maxWidth = "max-w-4xl",
}: HeroSectionProps) {
  const heightClasses = {
    sm: "py-16 md:py-20",
    md: "py-20 md:py-24",
    lg: "py-20 md:py-28",
    xl: "py-24 md:py-32",
  }

  const textAlignClasses = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  }

  return (
    <section
      className={`relative bg-gradient-to-r ${gradientFrom} ${gradientTo} ${heightClasses[height]} overflow-hidden ${containerClassName}`}
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundBlendMode: "overlay",
            }
          : {}
      }
    >
      {/* Background Overlay */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-r from-palette-dark-teal/80 to-palette-medium-blue/80"></div>
      )}

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 right-1/4 w-4 h-4 bg-white/20 rounded-full"
        />
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, -5, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-white/30 rounded-full"
        />
        <motion.div
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, 0],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-2/3 right-1/3 w-2 h-2 bg-white/25 rounded-full"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className={`${maxWidth} ${textAlignClasses[textAlign]}`}
        >
          <motion.h1
            variants={fadeIn}
            className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight ${titleClassName}`}
          >
            {title}
          </motion.h1>
          <motion.p
            variants={fadeIn}
            className={`text-lg md:text-xl lg:text-2xl text-white/90 leading-relaxed ${descriptionClassName}`}
          >
            {description}
          </motion.p>
        </motion.div>
      </div>


    </section>
  )
}
