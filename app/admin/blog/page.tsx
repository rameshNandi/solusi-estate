"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye, Calendar, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { fadeIn, staggerContainer } from "@/lib/animations"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import { blogPosts } from "@/lib/data"
import Link from "next/link"

const blogPostsWithStatus = blogPosts.map((post, index) => ({
  id: index + 1,
  ...post,
  status: index % 3 === 0 ? "published" : index % 3 === 1 ? "draft" : "scheduled",
  views: Math.floor(Math.random() * 5000) + 500,
  comments: Math.floor(Math.random() * 50) + 5,
  image: `/placeholder.svg?height=200&width=300&text=Blog+${index + 1}`,
  readTime: `${Math.floor(Math.random() * 10) + 3} min read`,
}))

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const filteredPosts = blogPostsWithStatus.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || post.status === statusFilter
    const matchesCategory =
      categoryFilter === "all" || post.category.toLowerCase().includes(categoryFilter.toLowerCase())

    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-700 hover:bg-green-100"
      case "draft":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
      case "scheduled":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100"
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
        >
          <motion.div variants={fadeIn}>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Blog Posts</h1>
            <p className="text-muted-foreground">Create and manage your blog content to engage with your audience.</p>
          </motion.div>

          <motion.div variants={fadeIn} className="flex items-center gap-3">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Link href="/admin/blog/new">
              <Button className="bg-gradient-to-r from-palette-medium-blue to-palette-light-blue hover:from-palette-dark-teal hover:to-palette-medium-blue text-white">
                <Plus className="h-4 w-4 mr-2" />
                New Post
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between"
        >
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search blog posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="buying">Buying Guide</SelectItem>
                <SelectItem value="market">Market Analysis</SelectItem>
                <SelectItem value="selling">Selling Tips</SelectItem>
                <SelectItem value="investment">Investment</SelectItem>
                <SelectItem value="financing">Financing</SelectItem>
                <SelectItem value="location">Location Guide</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPosts.map((post, index) => (
            <motion.div key={post.id} variants={fadeIn}>
              <Card className="border border-border hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-48 object-cover" />
                  <Badge className={`absolute top-3 left-3 ${getStatusBadgeColor(post.status)}`}>{post.status}</Badge>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="sm" className="absolute top-3 right-3 bg-white/80 hover:bg-white">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-40" align="end">
                      <div className="space-y-1">
                        <Button variant="ghost" size="sm" className="w-full justify-start">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Link href={`/admin/blog/edit/${post.id}`}>
                          <Button variant="ghost" size="sm" className="w-full justify-start">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start text-red-600 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Tag className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{post.category}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.excerpt}</p>

                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-6 w-6">
                      <AvatarImage
                        src={`/placeholder.svg?height=24&width=24&text=${post.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}`}
                      />
                      <AvatarFallback className="text-xs bg-gradient-to-r from-palette-medium-blue to-palette-light-blue text-white">
                        {post.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-foreground">{post.author}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{post.views} views</span>
                    </div>
                    <span>{post.comments} comments</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Pagination */}
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredPosts.length} of {blogPostsWithStatus.length} posts
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              3
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
