"use client"

import { motion } from "framer-motion"
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"

const data = [
  { month: "Jan", revenue: 85000, target: 90000 },
  { month: "Feb", revenue: 92000, target: 95000 },
  { month: "Mar", revenue: 78000, target: 85000 },
  { month: "Apr", revenue: 108000, target: 100000 },
  { month: "May", revenue: 124500, target: 110000 },
  { month: "Jun", revenue: 135000, target: 125000 },
]

export default function RevenueChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="h-80"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--palette-medium-blue))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--palette-medium-blue))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="targetGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--palette-dark-teal))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--palette-dark-teal))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis dataKey="month" className="text-muted-foreground" fontSize={12} />
          <YAxis className="text-muted-foreground" fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              color: "hsl(var(--foreground))",
            }}
            formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="hsl(var(--palette-medium-blue))"
            fillOpacity={1}
            fill="url(#revenueGradient)"
            strokeWidth={3}
            name="Revenue"
          />
          <Line
            type="monotone"
            dataKey="target"
            stroke="hsl(var(--palette-dark-teal))"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: "hsl(var(--palette-dark-teal))", strokeWidth: 2, r: 4 }}
            name="Target"
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
