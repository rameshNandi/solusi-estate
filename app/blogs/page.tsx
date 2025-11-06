"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { fadeIn, staggerContainer } from "@/lib/animations"
import { blogPosts } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import HeroSection from "@/components/hero-section"

export default function BlogsPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection
        title="Real Estate Insights"
        description="Stay updated with the latest trends, tips, and news from the world of real estate. Our expert insights will help you make informed decisions in your property journey."
        gradientFrom="from-palette-medium-blue"
        gradientTo="to-palette-light-blue"
        height="lg"
        textAlign="center"
        maxWidth="max-w-4xl"
      />

      {/* Search Section */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search articles..." className="pl-10 py-6 text-lg" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="grid md:grid-cols-2 gap-8 items-center"
          >
            <div className="relative h-[300px] md:h-[400px]">
              <Image
                src="/placeholder.svg?height=400&width=600&text=Featured Blog"
                alt="Featured Blog"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div>
              <span className="text-palette-medium-blue font-medium">Featured Article</span>
              <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-4 text-foreground">
                10 Tips for First-Time Home Buyers in 2023
              </h2>
              <p className="text-muted-foreground mb-6">
                Buying your first home can be both exciting and overwhelming. In this comprehensive guide, we share
                expert tips to help you navigate the process with confidence and make informed decisions.
              </p>
              <div className="flex items-center mb-6">
                <div className="relative h-10 w-10 rounded-full overflow-hidden mr-3">
                  <Image src="/placeholder.svg?height=40&width=40&text=A" alt="Author" fill className="object-cover" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Sarah Johnson</p>
                  <p className="text-sm text-muted-foreground">June 15, 2023 • 8 min read</p>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-palette-medium-blue to-palette-light-blue hover:from-palette-dark-teal hover:to-palette-medium-blue text-white">
                Read Article
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-3xl font-bold mb-12 text-center text-foreground"
          >
            Latest Articles
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="bg-card rounded-lg overflow-hidden shadow-md border border-border"
              >
                <div className="relative h-48">
                  <Image
                    src={`/placeholder.svg?height=200&width=400&text=Blog ${index + 1}`}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-palette-medium-blue text-sm font-medium">{post.category}</span>
                  <h3 className="text-xl font-bold mt-2 mb-3 text-foreground">{post.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="relative h-8 w-8 rounded-full overflow-hidden mr-2">
                        <Image
                          src="/placeholder.svg?height=32&width=32&text=A"
                          alt="Author"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">{post.author}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{post.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mt-12"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-palette-medium-blue text-palette-medium-blue hover:bg-palette-medium-blue hover:text-white bg-transparent"
            >
              Load More Articles
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-3xl font-bold mb-12 text-center text-foreground"
          >
            Browse by Category
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {["Buying", "Selling", "Investing", "Market Trends", "Home Improvement", "Financing"].map(
              (category, index) => (
                <motion.div key={index} variants={fadeIn}>
                  <Link
                    href="#"
                    className="block p-6 bg-card rounded-lg shadow-md text-center hover:shadow-lg transition-shadow border border-border hover:border-palette-medium-blue/50"
                  >
                    <h3 className="font-medium text-foreground">{category}</h3>
                    <p className="text-sm text-muted-foreground mt-1">12 Articles</p>
                  </Link>
                </motion.div>
              ),
            )}
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-r from-palette-medium-blue to-palette-light-blue">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold mb-4 text-white">Subscribe to Our Newsletter</h2>
            <p className="text-white/90 mb-8">
              Get the latest real estate insights, market trends, and exclusive content delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                placeholder="Enter your email"
                className="bg-white/10 text-white placeholder:text-white/60 border-white/20"
              />
              <Button
                variant="secondary"
                className="whitespace-nowrap bg-white text-palette-medium-blue hover:bg-white/90"
              >
                Subscribe Now
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
