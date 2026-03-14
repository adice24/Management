"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { GlassCard } from "@/components/ui/glass-card"
import { ChartTooltip } from "./chart-tooltip"
import { SPRING_SNAPPY } from "@/lib/animation-config"

const data = [
  { month: "Jan", performance: 65 },
  { month: "Feb", performance: 72 },
  { month: "Mar", performance: 68 },
  { month: "Apr", performance: 78 },
  { month: "May", performance: 82 },
  { month: "Jun", performance: 85 },
  { month: "Jul", performance: 88 },
  { month: "Aug", performance: 84 },
  { month: "Sep", performance: 90 },
  { month: "Oct", performance: 87 },
  { month: "Nov", performance: 92 },
  { month: "Dec", performance: 95 },
]

export function PerformanceAreaChart() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={SPRING_SNAPPY}
    >
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold text-white mb-6 font-[family-name:var(--font-syne)]">
          Performance Trend
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="performanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--indigo-400)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="var(--indigo-400)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke="rgba(255,255,255,0.04)"
                strokeDasharray="4 4"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#555570", fontSize: 11, fontFamily: "var(--font-mono)" }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#555570", fontSize: 11, fontFamily: "var(--font-mono)" }}
                domain={[0, 100]}
                dx={-10}
              />
              <Tooltip
                content={({ active, payload, label }) => (
                  <ChartTooltip
                    active={active}
                    payload={payload?.map((p) => ({
                      value: p.value as number,
                      name: "Performance",
                      color: "var(--indigo-400)",
                      dataKey: p.dataKey as string,
                    }))}
                    label={label}
                    valueFormatter={(v) => `${v}%`}
                  />
                )}
              />
              <Area
                type="monotone"
                dataKey="performance"
                stroke="var(--indigo-400)"
                strokeWidth={2.5}
                fill="url(#performanceGradient)"
                isAnimationActive={isInView}
                animationDuration={1500}
                animationEasing="ease-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </motion.div>
  )
}
