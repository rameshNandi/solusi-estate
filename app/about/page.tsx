"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { fadeIn, staggerContainer } from "@/lib/animations"
import { Button } from "@/components/ui/button"
import { Award, Building, Clock, Users } from "lucide-react"
import HeroSection from "@/components/hero-section"

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection
        title="About BlueSky Estates"
        description="We're on a mission to help everyone find their perfect place to call home. With years of experience and a passion for real estate, we're your trusted partner in property."
        gradientFrom="from-palette-medium-blue"
        gradientTo="to-palette-light-blue"
        height="lg"
        textAlign="left"
        maxWidth="max-w-4xl"
      />

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeIn} className="relative h-[400px] md:h-[500px]">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Our Story"
                fill
                className="object-cover rounded-lg shadow-xl"
              />
            </motion.div>
            <motion.div variants={fadeIn}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Our Story</h2>
              <p className="text-muted-foreground mb-6">
                Founded in 2010, BlueSky Estates began with a simple idea: real estate should be accessible,
                transparent, and stress-free. What started as a small team of three passionate realtors has grown into a
                nationwide network of property experts.
              </p>
              <p className="text-muted-foreground mb-6">
                Over the years, we've helped thousands of families find their dream homes, investors secure profitable
                properties, and sellers get the best value for their real estate assets.
              </p>
              <p className="text-muted-foreground mb-8">
                Today, we combine our deep industry knowledge with cutting-edge technology to provide an unmatched real
                estate experience. Our commitment to excellence and customer satisfaction remains at the heart of
                everything we do.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-palette-medium-blue to-palette-light-blue hover:from-palette-dark-teal hover:to-palette-medium-blue text-white"
              >
                Meet Our Team
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <motion.div variants={fadeIn} className="text-center">
              <div className="bg-card p-6 rounded-lg shadow-md h-full border border-border">
                <Building className="h-10 w-10 text-palette-medium-blue mx-auto mb-4" />
                <h3 className="text-4xl font-bold text-foreground mb-2">1,200+</h3>
                <p className="text-muted-foreground">Properties Sold</p>
              </div>
            </motion.div>
            <motion.div variants={fadeIn} className="text-center">
              <div className="bg-card p-6 rounded-lg shadow-md h-full border border-border">
                <Users className="h-10 w-10 text-palette-medium-blue mx-auto mb-4" />
                <h3 className="text-4xl font-bold text-foreground mb-2">3,500+</h3>
                <p className="text-muted-foreground">Happy Clients</p>
              </div>
            </motion.div>
            <motion.div variants={fadeIn} className="text-center">
              <div className="bg-card p-6 rounded-lg shadow-md h-full border border-border">
                <Award className="h-10 w-10 text-palette-medium-blue mx-auto mb-4" />
                <h3 className="text-4xl font-bold text-foreground mb-2">15+</h3>
                <p className="text-muted-foreground">Industry Awards</p>
              </div>
            </motion.div>
            <motion.div variants={fadeIn} className="text-center">
              <div className="bg-card p-6 rounded-lg shadow-md h-full border border-border">
                <Clock className="h-10 w-10 text-palette-medium-blue mx-auto mb-4" />
                <h3 className="text-4xl font-bold text-foreground mb-2">13</h3>
                <p className="text-muted-foreground">Years of Experience</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Our Values</h2>
            <p className="text-muted-foreground">
              At BlueSky Estates, our values guide everything we do. We believe in integrity, excellence, and putting
              our clients first in every transaction.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeIn} className="bg-card p-8 rounded-lg shadow-md border border-border">
              <div className="h-12 w-12 bg-palette-light-blue/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-palette-medium-blue text-xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-foreground">Integrity</h3>
              <p className="text-muted-foreground">
                We believe in honest communication and transparent dealings. Our clients trust us because we always put
                their interests first.
              </p>
            </motion.div>

            <motion.div variants={fadeIn} className="bg-card p-8 rounded-lg shadow-md border border-border">
              <div className="h-12 w-12 bg-palette-light-blue/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-palette-medium-blue text-xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-foreground">Excellence</h3>
              <p className="text-muted-foreground">
                We strive for excellence in every aspect of our service. From property listings to closing deals, we
                maintain the highest standards.
              </p>
            </motion.div>

            <motion.div variants={fadeIn} className="bg-card p-8 rounded-lg shadow-md border border-border">
              <div className="h-12 w-12 bg-palette-light-blue/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-palette-medium-blue text-xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-foreground">Innovation</h3>
              <p className="text-muted-foreground">
                We embrace technology and innovative solutions to make the real estate process smoother, faster, and
                more efficient for our clients.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Meet Our Team</h2>
            <p className="text-muted-foreground">
              Our team of experienced professionals is dedicated to helping you achieve your real estate goals.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[1, 2, 3, 4].map((item) => (
              <motion.div
                key={item}
                variants={fadeIn}
                className="bg-card rounded-lg overflow-hidden shadow-md border border-border"
              >
                <div className="relative h-64">
                  <Image
                    src={`/placeholder.svg?height=300&width=300&text=Team Member ${item}`}
                    alt={`Team Member ${item}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1 text-foreground">John Doe</h3>
                  <p className="text-palette-medium-blue mb-4">Senior Real Estate Agent</p>
                  <p className="text-muted-foreground text-sm">
                    With over 10 years of experience in luxury real estate, John has helped hundreds of clients find
                    their dream homes.
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-palette-medium-blue to-palette-light-blue">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Find Your Dream Home?</h2>
            <p className="text-white/90 mb-8 text-lg">
              Let our team of experts guide you through the process. We're here to help you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-palette-medium-blue hover:bg-white/90">
                Browse Properties
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/10">
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
