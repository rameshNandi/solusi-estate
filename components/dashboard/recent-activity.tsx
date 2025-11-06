"use client"

import { motion } from "framer-motion"
import { Building, Users, MessageSquare, DollarSign, Calendar, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const activities = [
  {
    id: 1,
    type: "property",
    title: "New property listed",
    description: "Luxury Waterfront Villa added to listings",
    time: "2 minutes ago",
    icon: Building,
    color: "text-palette-medium-blue",
    bgColor: "bg-palette-medium-blue/10",
  },
  {
    id: 2,
    type: "user",
    title: "New user registered",
    description: "John Smith created an account",
    time: "15 minutes ago",
    icon: Users,
    color: "text-palette-golden-yellow",
    bgColor: "bg-palette-golden-yellow/10",
  },
  {
    id: 3,
    type: "message",
    title: "New inquiry received",
    description: "Interest in Downtown Penthouse",
    time: "1 hour ago",
    icon: MessageSquare,
    color: "text-palette-dark-teal",
    bgColor: "bg-palette-dark-teal/10",
  },
  {
    id: 4,
    type: "sale",
    title: "Property sold",
    description: "Victorian Home - $1,850,000",
    time: "2 hours ago",
    icon: DollarSign,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    id: 5,
    type: "appointment",
    title: "Appointment scheduled",
    description: "Property viewing for tomorrow",
    time: "3 hours ago",
    icon: Calendar,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    id: 6,
    type: "review",
    title: "New testimonial",
    description: "5-star review from Sarah Johnson",
    time: "4 hours ago",
    icon: Star,
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
  },
]

export default function RecentActivity() {
  return (
    <Card className="border border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className={`p-2 rounded-full ${activity.bgColor}`}>
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{activity.title}</p>
                <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
              <Badge variant="outline" className="text-xs">
                {activity.type}
              </Badge>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
