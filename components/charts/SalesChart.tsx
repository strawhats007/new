"use client"

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts"

interface SalesChartProps {
  data: { date: string; revenue: number; orders: number }[]
}

export function SalesChart({ data }: SalesChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px] text-text-muted text-sm">
        No sales data yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#999" />
        <YAxis tick={{ fontSize: 12 }} stroke="#999" />
        <Tooltip
          contentStyle={{
            borderRadius: "12px",
            border: "1px solid #e0e0e0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
        />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="#d8532e"
          strokeWidth={2}
          dot={{ fill: "#d8532e", r: 3 }}
          name="Revenue (৳)"
        />
        <Line
          type="monotone"
          dataKey="orders"
          stroke="#6366f1"
          strokeWidth={2}
          dot={{ fill: "#6366f1", r: 3 }}
          name="Orders"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
