"use client"

import { useInView, motion } from "framer-motion"
import { useRef } from "react"
import { cn } from "@/lib/utils"

interface AnimatedProgressProps {
  value: number
  max?: number
  className?: string
  showLabel?: boolean
  size?: "sm" | "md" | "lg"
  variant?: "default" | "gradient"
}

export function AnimatedProgress({
  value,
  max = 100,
  className,
  showLabel = true,
  size = "md",
  variant = "gradient",
}: AnimatedProgressProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  const sizes = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  }

  // Color based on percentage
  const getColor = () => {
    if (percentage >= 90) return "#004643" // cyprus
    if (percentage >= 70) return "#006B66" // cyprus-light
    if (percentage >= 50) return "#B8A07E" // gold
    return "#E07B67" // coral
  }

  return (
    <div ref={ref} className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-end mb-1">
          <span className="text-xs font-mono text-cyprus/70">{percentage.toFixed(0)}%</span>
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full overflow-hidden bg-cyprus/10",
          sizes[size]
        )}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: variant === "gradient" 
              ? `linear-gradient(90deg, #004643, ${getColor()})`
              : getColor(),
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
      </div>
    </div>
  )
}
