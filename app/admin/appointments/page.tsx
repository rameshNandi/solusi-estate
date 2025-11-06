"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Search, MoreVertical, Edit, Trash2, Eye, Calendar, Clock, MapPin, User, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { fadeIn, staggerContainer } from "@/lib/animations"
import DashboardLayout from "@/components/dashboard/dashboard-layout"

const appointments = [
  {
    id: 1,
    clientName: "Sarah Johnson",
    clientEmail: "sarah.johnson@email.com",
    clientPhone: "+1 (555) 123-4567",
    property: "Luxury Waterfront Villa",
    propertyAddress: "123 Ocean Drive, Miami Beach, FL",
    date: "2024-03-20",
    time: "10:00 AM",
    type: "viewing",
    status: "confirmed",
    agent: "Michael Chen",
    notes: "First-time buyer, interested in waterfront properties",
    avatar: "/placeholder.svg?height=40&width=40&text=SJ",
  },
  {
    id: 2,
    clientName: "David Thompson",
    clientEmail: "david.thompson@email.com",
    clientPhone: "+1 (555) 234-5678",
    property: "Modern Downtown Penthouse",
    propertyAddress: "456 Park Avenue, Manhattan, NY",
    date: "2024-03-21",
    time: "2:30 PM",
    type: "consultation",
    status: "pending",
    agent: "Emily Rodriguez",
    notes: "Looking to sell current property and upgrade",
    avatar: "/placeholder.svg?height=40&width=40&text=DT",
  },
  {
    id: 3,
    clientName: "Lisa Wang",
    clientEmail: "lisa.wang@email.com",
    clientPhone: "+1 (555) 345-6789",
    property: "Charming Victorian Home",
    propertyAddress: "789 Victorian Street, San Francisco, CA",
    date: "2024-03-22",
    time: "11:15 AM",
    type: "viewing",
    status: "confirmed",
    agent: "James Miller",
    notes: "Interested in historic properties with character",
    avatar: "/placeholder.svg?height=40&width=40&text=LW",
  },
  {
    id: 4,
    clientName: "Robert Brown",
    clientEmail: "robert.brown@email.com",
    clientPhone: "+1 (555) 456-7890",
    property: "Contemporary Beachfront Condo",
    propertyAddress: "321 Beach Road, Malibu, CA",
    date: "2024-03-23",
    time: "9:00 AM",
    type: "viewing",
    status: "cancelled",
    agent: "Sarah Johnson",
    notes: "Cancelled due to scheduling conflict",
    avatar: "/placeholder.svg?height=40&width=40&text=RB",
  },
  {
    id: 5,
    clientName: "Jennifer Davis",
    clientEmail: "jennifer.davis@email.com",
    clientPhone: "+1 (555) 567-8901",
    property: "Elegant Suburban Estate",
    propertyAddress: "654 Estate Lane, Beverly Hills, CA",
    date: "2024-03-24",
    time: "3:00 PM",
    type: "consultation",
    status: "confirmed",
    agent: "Michael Chen",
    notes: "Investment property consultation",
    avatar: "/placeholder.svg?height=40&width=40&text=JD",
  },
  {
    id: 6,
    clientName: "Mark Wilson",
    clientEmail: "mark.wilson@email.com",
    clientPhone: "+1 (555) 678-9012",
    property: "Urban Loft Apartment",
    propertyAddress: "987 Loft Street, Brooklyn, NY",
    date: "2024-03-25",
    time: "1:45 PM",
    type: "viewing",
    status: "pending",
    agent: "Emily Rodriguez",
    notes: "Young professional looking for urban living",
    avatar: "/placeholder.svg?height=40&width=40&text=MW",
  },
]

export default function AppointmentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.agent.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || appointment.status === statusFilter
    const matchesType = typeFilter === "all" || appointment.type === typeFilter

    let matchesDate = true
    if (dateFilter === "today") {
      const today = new Date().toISOString().split("T")[0]
      matchesDate = appointment.date === today
    } else if (dateFilter === "week") {
      const today = new Date()
      const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
      const appointmentDate = new Date(appointment.date)
      matchesDate = appointmentDate >= today && appointmentDate <= weekFromNow
    }

    return matchesSearch && matchesStatus && matchesType && matchesDate
  })

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700 hover:bg-green-100"
      case "pending":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
      case "cancelled":
        return "bg-red-100 text-red-700 hover:bg-red-100"
      case "completed":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100"
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100"
    }
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "viewing":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100"
      case "consultation":
        return "bg-purple-100 text-purple-700 hover:bg-purple-100"
      case "signing":
        return "bg-green-100 text-green-700 hover:bg-green-100"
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
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Appointments</h1>
            <p className="text-muted-foreground">Manage property viewings, consultations, and client meetings.</p>
          </motion.div>

          <motion.div variants={fadeIn}>
            <Button className="bg-gradient-to-r from-palette-medium-blue to-palette-light-blue hover:from-palette-dark-teal hover:to-palette-medium-blue text-white">
              <Plus className="h-4 w-4 mr-2" />
              Schedule Appointment
            </Button>
          </motion.div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <motion.div variants={fadeIn}>
            <Card className="border border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Today</p>
                    <p className="text-2xl font-bold text-foreground">3</p>
                  </div>
                  <Calendar className="h-8 w-8 text-palette-medium-blue" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div variants={fadeIn}>
            <Card className="border border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">This Week</p>
                    <p className="text-2xl font-bold text-foreground">12</p>
                  </div>
                  <Clock className="h-8 w-8 text-palette-golden-yellow" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div variants={fadeIn}>
            <Card className="border border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Confirmed</p>
                    <p className="text-2xl font-bold text-foreground">8</p>
                  </div>
                  <User className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div variants={fadeIn}>
            <Card className="border border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending</p>
                    <p className="text-2xl font-bold text-foreground">4</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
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
                placeholder="Search appointments..."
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
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="viewing">Viewing</SelectItem>
                <SelectItem value="consultation">Consultation</SelectItem>
                <SelectItem value="signing">Signing</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Dates</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Appointments List */}
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-4">
          {filteredAppointments.map((appointment, index) => (
            <motion.div key={appointment.id} variants={fadeIn}>
              <Card className="border border-border hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.clientName} />
                        <AvatarFallback className="bg-gradient-to-r from-palette-medium-blue to-palette-light-blue text-white">
                          {appointment.clientName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground">{appointment.clientName}</h3>
                          <Badge className={getStatusBadgeColor(appointment.status)}>{appointment.status}</Badge>
                          <Badge className={getTypeBadgeColor(appointment.type)}>{appointment.type}</Badge>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Mail className="h-4 w-4" />
                              <span>{appointment.clientEmail}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Phone className="h-4 w-4" />
                              <span>{appointment.clientPhone}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <User className="h-4 w-4" />
                              <span>Agent: {appointment.agent}</span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              <span>{new Date(appointment.date).toLocaleDateString()}</span>
                              <Clock className="h-4 w-4 ml-2" />
                              <span>{appointment.time}</span>
                            </div>
                            <div className="flex items-start gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4 mt-0.5" />
                              <div>
                                <p className="font-medium text-foreground">{appointment.property}</p>
                                <p>{appointment.propertyAddress}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {appointment.notes && (
                          <div className="mt-3 p-3 bg-muted/30 rounded-lg">
                            <p className="text-sm text-muted-foreground">
                              <strong>Notes:</strong> {appointment.notes}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-40" align="end">
                        <div className="space-y-1">
                          <Button variant="ghost" size="sm" className="w-full justify-start">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button variant="ghost" size="sm" className="w-full justify-start">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start text-red-600 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Cancel
                          </Button>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Pagination */}
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredAppointments.length} of {appointments.length} appointments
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
              Next
            </Button>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
