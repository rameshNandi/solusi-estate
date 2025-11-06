"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, MessageSquare } from "lucide-react"

export default function PropertyContactForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-blue-600" />
          Contact Agent
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input placeholder="First Name" />
          <Input placeholder="Last Name" />
        </div>
        <Input type="email" placeholder="Email Address" />
        <Input placeholder="Phone Number" />
        <Textarea placeholder="I'm interested in this property. Please contact me with more information." rows={4} />
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="w-full">
            <Phone className="h-4 w-4 mr-2" />
            Call
          </Button>
          <Button variant="outline" className="w-full">
            <Mail className="h-4 w-4 mr-2" />
            Email
          </Button>
        </div>
        <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600">
          Send Message
        </Button>
      </CardContent>
    </Card>
  )
}
