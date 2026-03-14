"use client"

import { motion, useInView } from "framer-motion"
import { cn } from "@/lib/utils"
import { useRef, useState } from "react"
import { NumberTicker } from "./number-ticker"
import { SPRING_SNAPPY } from "@/lib/animation-config"
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react"

interface StatCardProps {
  label: string
  value: number
  prefix?: string
  suffix?: string
  delta?: number
  deltaLabel?: string
  icon: LucideIcon
  glowColor?: "cyprus" | "terracotta" | "olive" | "gold" | "sage" | "coral"
  className?: string
  decimalPlaces?: number
}

export function StatCard({
  label,
  value,
  prefix = "",
  suffix = "",
  delta,
  deltaLabel = "this month",
  icon: Icon,
  glowColor = "cyprus",
  className,
  decimalPlaces = 0,
}: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const glowColors = {
    cyprus: {
      bg: "from-cyprus/15",
      text: "text-cyprus",
      iconBg: "bg-cyprus/10",
    },
    terracotta: {
      bg: "from-terracotta/15",
      text: "text-terracotta",
      iconBg: "bg-terracotta/10",
    },
    olive: {
      bg: "from-olive/15",
      text: "text-olive",
      iconBg: "bg-olive/10",
    },
    gold: {
      bg: "from-gold/15",
      text: "text-gold",
      iconBg: "bg-gold/10",
    },
    sage: {
      bg: "from-sage/15",
      text: "text-sage",
      iconBg: "bg-sage/10",
    },
    coral: {
      bg: "from-coral/15",
      text: "text-coral",
      iconBg: "bg-coral/10",
    },
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const isPositive = delta !== undefined && delta >= 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ ...SPRING_SNAPPY, delay: 0.1 }}
      whileHover={{ y: -4, scale: 1.01 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className={cn(
        "relative overflow-hidden rounded-2xl p-7",
        "bg-white border border-cyprus/10",
        "transition-all duration-300 shadow-card",
        isHovered && "shadow-elevated border-cyprus/20",
        className
      )}
    >
      {/* Background glow */}
      <div
        className={cn(
          "absolute -top-16 -right-16 w-32 h-32 rounded-full blur-3xl pointer-events-none transition-opacity duration-300",
          `bg-gradient-radial ${glowColors[glowColor].bg} to-transparent`,
          isHovered ? "opacity-30" : "opacity-15"
        )}
      />

      {/* Shine effect */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: isHovered
            ? `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0,70,67,0.04), transparent 40%)`
            : "none",
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className={cn("p-2 rounded-lg", glowColors[glowColor].iconBg, glowColors[glowColor].text)}>
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium tracking-wide uppercase text-cyprus/50">
            {label}
          </span>
        </div>

        {/* Value */}
        <div className="mb-3">
          <NumberTicker
            value={value}
            prefix={prefix}
            suffix={suffix}
            decimalPlaces={decimalPlaces}
            className="text-5xl font-bold tracking-tight font-[family-name:var(--font-syne)] text-cyprus"
          />
        </div>

        {/* Delta */}
        {delta !== undefined && (
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1 text-sm font-medium",
                isPositive ? "text-cyprus" : "text-coral"
              )}
            >
              {isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              {isPositive ? "+" : ""}
              {delta}%
            </span>
            <span className="text-xs text-cyprus/50">{deltaLabel}</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
