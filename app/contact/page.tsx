"use client"

import { motion } from "framer-motion"
import { fadeIn, staggerContainer } from "@/lib/animations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import HeroSection from "@/components/hero-section"

export default function ContactPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection
        title="Get in Touch"
        description="Have questions about buying, selling, or renting? Our team is here to help you every step of the way. Contact us today and let's start your real estate journey together."
        gradientFrom="from-palette-dark-teal"
        gradientTo="to-palette-medium-blue"
        height="lg"
        textAlign="center"
        maxWidth="max-w-4xl"
      />

      {/* Contact Form & Info */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="bg-card p-8 rounded-lg shadow-lg border border-border"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">Send Us a Message</h2>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium text-foreground">
                      First Name
                    </label>
                    <Input id="firstName" placeholder="Enter your first name" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium text-foreground">
                      Last Name
                    </label>
                    <Input id="lastName" placeholder="Enter your last name" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <Input id="email" type="email" placeholder="Enter your email" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    Phone
                  </label>
                  <Input id="phone" placeholder="Enter your phone number" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-foreground">
                    Subject
                  </label>
                  <Input id="subject" placeholder="What is this regarding?" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Message
                  </label>
                  <Textarea id="message" placeholder="How can we help you?" rows={5} />
                </div>

                <Button className="w-full bg-gradient-to-r from-palette-medium-blue to-palette-light-blue hover:from-palette-dark-teal hover:to-palette-medium-blue text-white">
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground">Contact Information</h2>

              <div className="space-y-8">
                <motion.div variants={fadeIn} className="flex items-start">
                  <div className="bg-palette-light-blue/20 p-3 rounded-full mr-4">
                    <MapPin className="h-6 w-6 text-palette-medium-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-foreground">Our Office</h3>
                    <p className="text-muted-foreground">
                      123 Real Estate Avenue
                      <br />
                      New York, NY 10001
                      <br />
                      United States
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={fadeIn} className="flex items-start">
                  <div className="bg-palette-light-blue/20 p-3 rounded-full mr-4">
                    <Phone className="h-6 w-6 text-palette-medium-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-foreground">Phone</h3>
                    <p className="text-muted-foreground">
                      Main: (555) 123-4567
                      <br />
                      Sales: (555) 123-4568
                      <br />
                      Support: (555) 123-4569
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={fadeIn} className="flex items-start">
                  <div className="bg-palette-light-blue/20 p-3 rounded-full mr-4">
                    <Mail className="h-6 w-6 text-palette-medium-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-foreground">Email</h3>
                    <p className="text-muted-foreground">
                      info@blueskyestates.com
                      <br />
                      sales@blueskyestates.com
                      <br />
                      support@blueskyestates.com
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={fadeIn} className="flex items-start">
                  <div className="bg-palette-light-blue/20 p-3 rounded-full mr-4">
                    <Clock className="h-6 w-6 text-palette-medium-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-foreground">Business Hours</h3>
                    <p className="text-muted-foreground">
                      Monday - Friday: 9:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 4:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </motion.div>
              </div>

              <motion.div variants={fadeIn} className="mt-12">
                <h3 className="font-bold text-lg mb-4 text-foreground">Connect With Us</h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="bg-palette-light-blue/20 p-3 rounded-full hover:bg-palette-light-blue/30 transition-colors"
                  >
                    <Facebook className="h-5 w-5 text-palette-medium-blue" />
                  </a>
                  <a
                    href="#"
                    className="bg-palette-light-blue/20 p-3 rounded-full hover:bg-palette-light-blue/30 transition-colors"
                  >
                    <Twitter className="h-5 w-5 text-palette-medium-blue" />
                  </a>
                  <a
                    href="#"
                    className="bg-palette-light-blue/20 p-3 rounded-full hover:bg-palette-light-blue/30 transition-colors"
                  >
                    <Instagram className="h-5 w-5 text-palette-medium-blue" />
                  </a>
                  <a
                    href="#"
                    className="bg-palette-light-blue/20 p-3 rounded-full hover:bg-palette-light-blue/30 transition-colors"
                  >
                    <Linkedin className="h-5 w-5 text-palette-medium-blue" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-2xl md:text-3xl font-bold mb-8 text-center text-foreground"
          >
            Find Us Here
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="h-[400px] bg-muted rounded-lg overflow-hidden border border-border"
          >
            {/* Map placeholder - In a real project, you would integrate Google Maps or another map provider */}
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <p className="text-muted-foreground font-medium">Interactive Map Would Be Displayed Here</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Find answers to common questions about our services and processes.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto divide-y divide-border"
          >
            {[
              {
                question: "How do I schedule a property viewing?",
                answer:
                  "You can schedule a property viewing by contacting our office directly, using the form on this page, or clicking the 'Schedule Viewing' button on any property listing on our website.",
              },
              {
                question: "What documents do I need to rent a property?",
                answer:
                  "Typically, you'll need proof of identity, proof of income (such as pay stubs or tax returns), employment verification, and references from previous landlords.",
              },
              {
                question: "How long does the buying process take?",
                answer:
                  "The home buying process typically takes 30-45 days from offer acceptance to closing, but this can vary based on financing, inspections, and other factors.",
              },
              {
                question: "Do you handle commercial properties?",
                answer:
                  "Yes, we have a dedicated commercial real estate division that handles office spaces, retail locations, industrial properties, and more.",
              },
              {
                question: "What areas do you serve?",
                answer:
                  "We primarily serve the greater New York metropolitan area, including all five boroughs, Long Island, Westchester, and parts of New Jersey and Connecticut.",
              },
            ].map((faq, index) => (
              <motion.div key={index} variants={fadeIn} className="py-6">
                <h3 className="text-lg font-bold mb-2 text-foreground">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-palette-medium-blue to-palette-light-blue">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-6 text-white">Ready to Find Your Dream Home?</h2>
            <p className="text-white/90 mb-8 text-lg">
              Let our team of experts guide you through the process. We're here to help you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" variant="secondary" className="bg-white text-palette-medium-blue hover:bg-white/90">
                Browse Properties
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/10">
                Contact an Agent
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
