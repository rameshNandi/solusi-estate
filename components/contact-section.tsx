"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { fadeIn, staggerContainer } from "@/lib/animations"

export default function ContactSection() {
  return (
    <section className="py-16 md:py-24 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          <motion.div variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-background mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-background/90 max-w-2xl mx-auto">
              Contact our team of experts today and let us help you find your perfect property or get the best value for
              your current one.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <motion.div
              variants={fadeIn}
              className="bg-background/10 backdrop-blur-md rounded-2xl p-8 border border-background/20"
            >
              <h3 className="text-2xl font-bold text-background mb-6">Send Us a Message</h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    placeholder="First Name"
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
                  />
                  <Input
                    placeholder="Last Name"
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
                  />
                </div>
                <Input
                  type="email"
                  placeholder="Email Address"
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
                />
                <Input
                  placeholder="Phone Number"
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
                />
                <Textarea
                  placeholder="How can we help you?"
                  rows={4}
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
                />
                <Button size="lg" variant="secondary" className="w-full">
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={staggerContainer} className="space-y-8">
              <motion.div variants={fadeIn} className="flex items-start gap-4">
                <div className="bg-background/20 p-3 rounded-full">
                  <Phone className="h-6 w-6 text-background" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-background mb-2">Call Us</h4>
                  <p className="text-background/90">Main: (555) 123-4567</p>
                  <p className="text-background/90">Sales: (555) 123-4568</p>
                </div>
              </motion.div>

              <motion.div variants={fadeIn} className="flex items-start gap-4">
                <div className="bg-background/20 p-3 rounded-full">
                  <Mail className="h-6 w-6 text-background" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-background mb-2">Email Us</h4>
                  <p className="text-background/90">info@blueestates.com</p>
                  <p className="text-background/90">sales@blueestates.com</p>
                </div>
              </motion.div>

              <motion.div variants={fadeIn} className="flex items-start gap-4">
                <div className="bg-background/20 p-3 rounded-full">
                  <MapPin className="h-6 w-6 text-background" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-background mb-2">Visit Us</h4>
                  <p className="text-background/90">123 Real Estate Avenue</p>
                  <p className="text-background/90">New York, NY 10001</p>
                </div>
              </motion.div>

              <motion.div variants={fadeIn} className="flex items-start gap-4">
                <div className="bg-background/20 p-3 rounded-full">
                  <Clock className="h-6 w-6 text-background" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-background mb-2">Office Hours</h4>
                  <p className="text-background/90">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-background/90">Sat: 10:00 AM - 4:00 PM</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
