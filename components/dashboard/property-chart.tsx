"use client"

import { motion } from "framer-motion"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const data = [
  { month: "Jan", active: 45, sold: 12, pending: 8 },
  { month: "Feb", active: 52, sold: 15, pending: 10 },
  { month: "Mar", active: 48, sold: 18, pending: 12 },
  { month: "Apr", active: 61, sold: 22, pending: 9 },
  { month: "May", active: 55, sold: 25, pending: 14 },
  { month: "Jun", active: 67, sold: 28, pending: 11 },
]

export default function PropertyChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="h-80"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
          <Legend />
          <Bar dataKey="active" fill="hsl(var(--palette-medium-blue))" name="Active" radius={[2, 2, 0, 0]} />
          <Bar dataKey="sold" fill="hsl(var(--palette-dark-teal))" name="Sold" radius={[2, 2, 0, 0]} />
          <Bar dataKey="pending" fill="hsl(var(--palette-golden-yellow))" name="Pending" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
