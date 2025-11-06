"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Users, Building, MessageSquare, TrendingUp, DollarSign, Eye, Plus, Filter, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { fadeIn, staggerContainer } from "@/lib/animations"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import StatsCard from "@/components/dashboard/stats-card"
import RecentActivity from "@/components/dashboard/recent-activity"
import PropertyChart from "@/components/dashboard/property-chart"
import RevenueChart from "@/components/dashboard/revenue-chart"

const stats = [
  {
    title: "Total Properties",
    value: "1,247",
    change: "+12%",
    trend: "up",
    icon: Building,
    color: "from-palette-medium-blue to-palette-light-blue",
  },
  {
    title: "Active Users",
    value: "3,542",
    change: "+8%",
    trend: "up",
    icon: Users,
    color: "from-palette-light-yellow to-palette-golden-yellow",
  },
  {
    title: "Monthly Revenue",
    value: "$124,500",
    change: "+15%",
    trend: "up",
    icon: DollarSign,
    color: "from-palette-dark-teal to-palette-medium-blue",
  },
  {
    title: "Page Views",
    value: "45,231",
    change: "-3%",
    trend: "down",
    icon: Eye,
    color: "from-palette-medium-blue to-palette-light-blue",
  },
]

const recentProperties = [
  {
    id: 1,
    title: "Luxury Waterfront Villa",
    location: "Miami Beach, FL",
    price: "$2,450,000",
    status: "active",
    views: 234,
    inquiries: 12,
    image: "/placeholder.svg?height=60&width=80&text=Villa",
  },
  {
    id: 2,
    title: "Modern Downtown Penthouse",
    location: "Manhattan, NY",
    price: "$3,200,000",
    status: "pending",
    views: 189,
    inquiries: 8,
    image: "/placeholder.svg?height=60&width=80&text=Penthouse",
  },
  {
    id: 3,
    title: "Charming Victorian Home",
    location: "San Francisco, CA",
    price: "$1,850,000",
    status: "sold",
    views: 156,
    inquiries: 15,
    image: "/placeholder.svg?height=60&width=80&text=Victorian",
  },
  {
    id: 4,
    title: "Contemporary Beachfront Condo",
    location: "Malibu, CA",
    price: "$1,650,000",
    status: "active",
    views: 298,
    inquiries: 22,
    image: "/placeholder.svg?height=60&width=80&text=Condo",
  },
]

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState("7d")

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
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Dashboard Overview</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's what's happening with your real estate business.
            </p>
          </motion.div>

          <motion.div variants={fadeIn} className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-card border border-border rounded-lg p-1">
              {["7d", "30d", "90d"].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                    timeRange === range
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {range === "7d" ? "7 Days" : range === "30d" ? "30 Days" : "90 Days"}
                </button>
              ))}
            </div>
            <Button className="bg-gradient-to-r from-palette-medium-blue to-palette-light-blue hover:from-palette-dark-teal hover:to-palette-medium-blue text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Property
            </Button>
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={fadeIn}>
              <StatsCard {...stat} />
            </motion.div>
          ))}
        </motion.div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Property Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <PropertyChart />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Revenue Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <RevenueChart />
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Properties & Activity */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Properties */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="lg:col-span-2"
          >
            <Card className="border border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-foreground">Recent Properties</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentProperties.map((property) => (
                    <div
                      key={property.id}
                      className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="w-16 h-12 bg-muted rounded-lg overflow-hidden">
                        <img
                          src={property.image || "/placeholder.svg"}
                          alt={property.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-foreground truncate">{property.title}</h4>
                        <p className="text-sm text-muted-foreground">{property.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-foreground">{property.price}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{property.views} views</span>
                          <span>•</span>
                          <span>{property.inquiries} inquiries</span>
                        </div>
                      </div>
                      <Badge
                        variant={
                          property.status === "active"
                            ? "default"
                            : property.status === "pending"
                              ? "secondary"
                              : "outline"
                        }
                        className={
                          property.status === "active"
                            ? "bg-green-100 text-green-700 hover:bg-green-100"
                            : property.status === "pending"
                              ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-100"
                        }
                      >
                        {property.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <RecentActivity />
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
          <Card className="border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 hover:bg-palette-medium-blue/10 hover:border-palette-medium-blue/50 bg-transparent"
                >
                  <Building className="h-6 w-6 text-palette-medium-blue" />
                  <span className="text-sm">Add Property</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 hover:bg-palette-light-yellow/10 hover:border-palette-golden-yellow/50 bg-transparent"
                >
                  <Users className="h-6 w-6 text-palette-golden-yellow" />
                  <span className="text-sm">Manage Users</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 hover:bg-palette-dark-teal/10 hover:border-palette-dark-teal/50 bg-transparent"
                >
                  <MessageSquare className="h-6 w-6 text-palette-dark-teal" />
                  <span className="text-sm">View Messages</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 hover:bg-palette-medium-blue/10 hover:border-palette-medium-blue/50 bg-transparent"
                >
                  <TrendingUp className="h-6 w-6 text-palette-medium-blue" />
                  <span className="text-sm">Analytics</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
