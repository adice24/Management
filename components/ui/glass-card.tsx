"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { forwardRef, type HTMLAttributes, useState } from "react"
import { CARD_HOVER } from "@/lib/animation-config"

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  enableHover?: boolean
  enableShine?: boolean
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, children, enableHover = true, enableShine = true, ...props }, ref) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isHovered, setIsHovered] = useState(false)

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!enableShine) return
      const rect = e.currentTarget.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    return (
      <motion.div
        ref={ref}
        initial="rest"
        whileHover={enableHover ? "hover" : undefined}
        variants={enableHover ? CARD_HOVER : undefined}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "relative overflow-hidden rounded-2xl",
          "bg-white border border-cyprus/10",
          "transition-all duration-300 shadow-card",
          "hover:border-cyprus/20 hover:shadow-elevated",
          className
        )}
        {...props}
      >
        {/* Background glow decoration */}
        <div 
          className={cn(
            "absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl pointer-events-none transition-opacity duration-300",
            "bg-gradient-radial from-cyprus/10 to-transparent",
            isHovered ? "opacity-30" : "opacity-15"
          )} 
        />
        
        {/* Mouse-following shine effect */}
        {enableShine && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0,
              background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 70, 67, 0.04), transparent 40%)`,
            }}
          />
        )}
        
        {/* Content */}
        <div className="relative z-10">{children}</div>
      </motion.div>
    )
  }
)

GlassCard.displayName = "GlassCard"

export { GlassCard }
