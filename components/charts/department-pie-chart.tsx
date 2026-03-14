"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts"
import { GlassCard } from "@/components/ui/glass-card"
import { SPRING_SNAPPY } from "@/lib/animation-config"

const data = [
  { name: "Engineering", value: 42, color: "var(--indigo-400)" },
  { name: "Design", value: 18, color: "var(--violet-400)" },
  { name: "Marketing", value: 15, color: "var(--rose-400)" },
  { name: "Finance", value: 10, color: "var(--amber-400)" },
  { name: "HR", value: 8, color: "var(--emerald-400)" },
  { name: "Sales", value: 7, color: "var(--cyan-400)" },
]

const renderActiveShape = (props: any) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    payload,
    value,
  } = props

  return (
    <g>
      <text
        x={cx}
        y={cy - 10}
        textAnchor="middle"
        fill="#E8E8F5"
        className="text-lg font-bold"
        style={{ fontFamily: "var(--font-syne)" }}
      >
        {payload.name}
      </text>
      <text
        x={cx}
        y={cy + 15}
        textAnchor="middle"
        fill="#E8E8F5"
        className="text-2xl font-bold"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {value}%
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        style={{
          filter: "drop-shadow(0 0 12px rgba(99, 102, 241, 0.5))",
        }}
      />
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 4}
        outerRadius={innerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  )
}

export function DepartmentPieChart() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ ...SPRING_SNAPPY, delay: 0.2 }}
    >
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold text-white mb-6 font-[family-name:var(--font-syne)]">
          Interns by Department
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                onMouseEnter={(_, index) => setActiveIndex(index)}
                isAnimationActive={isInView}
                animationDuration={1000}
                animationEasing="ease-out"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {data.map((entry, index) => (
            <button
              key={entry.name}
              onClick={() => setActiveIndex(index)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all ${
                activeIndex === index
                  ? "bg-[var(--surface-2)]"
                  : "hover:bg-[var(--surface-2)]/50"
              }`}
            >
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-xs text-white/70">{entry.name}</span>
            </button>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  )
}
