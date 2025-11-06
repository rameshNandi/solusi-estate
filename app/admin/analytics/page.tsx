"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { TrendingUp, Users, Building, DollarSign, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { fadeIn, staggerContainer } from "@/lib/animations"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import StatsCard from "@/components/dashboard/stats-card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const trafficData = [
  { month: "Jan", visitors: 12400, pageViews: 45600, inquiries: 234 },
  { month: "Feb", visitors: 13200, pageViews: 48900, inquiries: 267 },
  { month: "Mar", visitors: 11800, pageViews: 42300, inquiries: 198 },
  { month: "Apr", visitors: 15600, pageViews: 56700, inquiries: 312 },
  { month: "May", visitors: 16800, pageViews: 61200, inquiries: 345 },
  { month: "Jun", visitors: 18200, pageViews: 67800, inquiries: 389 },
]

const propertyTypeData = [
  { name: "Villa", value: 35, color: "hsl(var(--palette-medium-blue))" },
  { name: "Penthouse", value: 25, color: "hsl(var(--palette-dark-teal))" },
  { name: "House", value: 20, color: "hsl(var(--palette-golden-yellow))" },
  { name: "Condo", value: 15, color: "hsl(var(--palette-light-blue))" },
  { name: "Other", value: 5, color: "hsl(var(--muted-foreground))" },
]

const locationData = [
  { location: "Miami, FL", properties: 45, revenue: 125000 },
  { location: "New York, NY", properties: 38, revenue: 198000 },
  { location: "Los Angeles, CA", properties: 32, revenue: 156000 },
  { location: "San Francisco, CA", properties: 28, revenue: 187000 },
  { location: "Chicago, IL", properties: 22, revenue: 98000 },
]

const stats = [
  {
    title: "Total Revenue",
    value: "$2,847,500",
    change: "+18%",
    trend: "up" as const,
    icon: DollarSign,
    color: "from-palette-medium-blue to-palette-light-blue",
  },
  {
    title: "Website Visitors",
    value: "87,234",
    change: "+12%",
    trend: "up" as const,
    icon: Users,
    color: "from-palette-light-yellow to-palette-golden-yellow",
  },
  {
    title: "Properties Sold",
    value: "156",
    change: "+8%",
    trend: "up" as const,
    icon: Building,
    color: "from-palette-dark-teal to-palette-medium-blue",
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    change: "-0.5%",
    trend: "down" as const,
    icon: TrendingUp,
    color: "from-palette-medium-blue to-palette-light-blue",
  },
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6m")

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
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Analytics</h1>
            <p className="text-muted-foreground">
              Track your business performance and gain insights into your real estate operations.
            </p>
          </motion.div>

          <motion.div variants={fadeIn}>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="3m">Last 3 months</SelectItem>
                <SelectItem value="6m">Last 6 months</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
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
          {/* Traffic Overview */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Website Traffic</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trafficData}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="month" className="text-muted-foreground" fontSize={12} />
                      <YAxis className="text-muted-foreground" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          color: "hsl(var(--foreground))",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="visitors"
                        stroke="hsl(var(--palette-medium-blue))"
                        strokeWidth={3}
                        dot={{ fill: "hsl(var(--palette-medium-blue))", strokeWidth: 2, r: 4 }}
                        name="Visitors"
                      />
                      <Line
                        type="monotone"
                        dataKey="pageViews"
                        stroke="hsl(var(--palette-dark-teal))"
                        strokeWidth={3}
                        dot={{ fill: "hsl(var(--palette-dark-teal))", strokeWidth: 2, r: 4 }}
                        name="Page Views"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Property Types */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Property Types</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={propertyTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {propertyTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          color: "hsl(var(--foreground))",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-4 mt-4">
                  {propertyTypeData.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-muted-foreground">
                        {item.name} ({item.value}%)
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Location Performance */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
          <Card className="border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Top Performing Locations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {locationData.map((location, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-palette-medium-blue to-palette-light-blue rounded-full flex items-center justify-center">
                        <MapPin className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{location.location}</h4>
                        <p className="text-sm text-muted-foreground">{location.properties} properties</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">${location.revenue.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Revenue</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Inquiry Trends */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
          <Card className="border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Inquiry Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trafficData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" className="text-muted-foreground" fontSize={12} />
                    <YAxis className="text-muted-foreground" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        color: "hsl(var(--foreground))",
                      }}
                    />
                    <Bar
                      dataKey="inquiries"
                      fill="hsl(var(--palette-golden-yellow))"
                      radius={[4, 4, 0, 0]}
                      name="Inquiries"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
