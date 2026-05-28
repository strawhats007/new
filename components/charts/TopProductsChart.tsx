"use client"

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts"

interface TopProductsChartProps {
  data: { name: string; total_sold: number; revenue: number }[]
}

export function TopProductsChart({ data }: TopProductsChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px] text-text-muted text-sm">
        No product sales data yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis type="number" tick={{ fontSize: 12 }} stroke="#999" />
        <YAxis
          dataKey="name"
          type="category"
          tick={{ fontSize: 11 }}
          stroke="#999"
          width={160}
        />
        <Tooltip
          contentStyle={{
            borderRadius: "12px",
            border: "1px solid #e0e0e0",
          }}
        />
        <Bar dataKey="total_sold" fill="#d8532e" radius={[0, 4, 4, 0]} name="Sold" />
      </BarChart>
    </ResponsiveContainer>
  )
}
