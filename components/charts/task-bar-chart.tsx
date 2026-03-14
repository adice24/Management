"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { GlassCard } from "@/components/ui/glass-card"
import { ChartTooltip } from "./chart-tooltip"
import { SPRING_SNAPPY } from "@/lib/animation-config"

const data = [
  { department: "Eng", assigned: 120, completed: 108 },
  { department: "Design", assigned: 85, completed: 72 },
  { department: "Mktg", assigned: 65, completed: 60 },
  { department: "Finance", assigned: 45, completed: 42 },
  { department: "HR", assigned: 38, completed: 35 },
  { department: "Sales", assigned: 52, completed: 40 },
]

export function TaskBarChart() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ ...SPRING_SNAPPY, delay: 0.1 }}
    >
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold text-white mb-6 font-[family-name:var(--font-syne)]">
          Tasks by Department
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid
                stroke="rgba(255,255,255,0.04)"
                strokeDasharray="4 4"
                vertical={false}
              />
              <XAxis
                dataKey="department"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#555570", fontSize: 11, fontFamily: "var(--font-mono)" }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#555570", fontSize: 11, fontFamily: "var(--font-mono)" }}
                dx={-10}
              />
              <Tooltip
                content={({ active, payload, label }) => (
                  <ChartTooltip
                    active={active}
                    payload={payload?.map((p) => ({
                      value: p.value as number,
                      name: p.dataKey === "assigned" ? "Assigned" : "Completed",
                      color: p.dataKey === "assigned" ? "var(--indigo-400)" : "var(--emerald-400)",
                      dataKey: p.dataKey as string,
                    }))}
                    label={label}
                  />
                )}
              />
              <Legend
                wrapperStyle={{ paddingTop: 20 }}
                formatter={(value) => (
                  <span className="text-xs text-white/60 font-mono">
                    {value === "assigned" ? "Assigned" : "Completed"}
                  </span>
                )}
              />
              <Bar
                dataKey="assigned"
                fill="var(--indigo-400)"
                radius={[4, 4, 0, 0]}
                isAnimationActive={isInView}
                animationDuration={1000}
                animationEasing="ease-out"
              />
              <Bar
                dataKey="completed"
                fill="var(--emerald-400)"
                radius={[4, 4, 0, 0]}
                isAnimationActive={isInView}
                animationDuration={1000}
                animationEasing="ease-out"
                animationBegin={200}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </motion.div>
  )
}
