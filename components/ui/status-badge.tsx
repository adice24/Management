"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

type BadgeVariant = "cyprus" | "terracotta" | "olive" | "gold" | "sage" | "coral" | "default"

interface StatusBadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  pulse?: boolean
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  cyprus: "bg-cyprus/10 text-cyprus border-cyprus/20",
  terracotta: "bg-terracotta/10 text-terracotta border-terracotta/20",
  olive: "bg-olive/10 text-olive border-olive/20",
  gold: "bg-gold/10 text-gold border-gold/20",
  sage: "bg-sage/10 text-sage border-sage/20",
  coral: "bg-coral/10 text-coral border-coral/20",
  default: "bg-cyprus/5 text-cyprus/70 border-cyprus/10",
}

export function StatusBadge({ children, variant = "default", pulse = false, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium font-mono border",
        variantStyles[variant],
        className
      )}
    >
      {pulse && (
        <motion.span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: "currentColor" }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [1, 0.7, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
      {children}
    </span>
  )
}

// Department-specific badges
const departmentVariants: Record<string, BadgeVariant> = {
  Engineering: "cyprus",
  Design: "terracotta",
  Marketing: "coral",
  Finance: "gold",
  HR: "sage",
  Sales: "olive",
}

interface DepartmentBadgeProps {
  department: string
  className?: string
}

export function DepartmentBadge({ department, className }: DepartmentBadgeProps) {
  const variant = departmentVariants[department] || "default"
  return (
    <StatusBadge variant={variant} className={className}>
      {department}
    </StatusBadge>
  )
}

// Status badges with icons
interface InternStatusBadgeProps {
  status: "active" | "completed" | "terminated"
  className?: string
}

export function InternStatusBadge({ status, className }: InternStatusBadgeProps) {
  const config = {
    active: { variant: "sage" as BadgeVariant, label: "Active", pulse: true },
    completed: { variant: "gold" as BadgeVariant, label: "Completed", pulse: false },
    terminated: { variant: "coral" as BadgeVariant, label: "Terminated", pulse: false },
  }

  const { variant, label, pulse } = config[status]

  return (
    <StatusBadge variant={variant} pulse={pulse} className={className}>
      {label}
    </StatusBadge>
  )
}
