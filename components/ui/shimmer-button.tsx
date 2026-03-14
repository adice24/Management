"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { forwardRef, type ButtonHTMLAttributes } from "react"
import { Spinner } from "@/components/ui/spinner"

interface ShimmerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost"
  size?: "sm" | "md" | "lg"
  isLoading?: boolean
  children: React.ReactNode
}

const ShimmerButton = forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const baseStyles = "relative inline-flex items-center justify-center font-medium overflow-hidden rounded-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyprus focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
    
    const variants = {
      primary: "bg-sand text-cyprus hover:shadow-elevated hover:bg-sand-light",
      secondary: "bg-cyprus-light/20 text-sand border border-sand/30 hover:bg-cyprus-light/30 hover:border-sand/50",
      ghost: "bg-transparent text-cyprus hover:bg-cyprus/5",
    }
    
    const sizes = {
      sm: "h-9 px-4 text-sm gap-2",
      md: "h-11 px-6 text-sm gap-2",
      lg: "h-14 px-8 text-base gap-3",
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {/* Shimmer effect for primary variant */}
        {variant === "primary" && !isLoading && (
          <span className="absolute inset-0 overflow-hidden rounded-xl">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-cyprus/10 to-transparent -translate-x-full animate-[shimmer_3s_infinite]" />
          </span>
        )}
        
        {/* Content */}
        <span className={cn("relative z-10 flex items-center gap-2", isLoading && "opacity-0")}>
          {children}
        </span>
        
        {/* Loading spinner */}
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner className="h-5 w-5" />
          </span>
        )}
      </motion.button>
    )
  }
)

ShimmerButton.displayName = "ShimmerButton"

export { ShimmerButton }
