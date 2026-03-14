"use client"

import { useState, useRef, type InputHTMLAttributes } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { type LucideIcon } from "lucide-react"

interface AnimatedInputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: LucideIcon
  label: string
  error?: string
}

export function AnimatedInput({
  icon: Icon,
  label,
  error,
  className,
  ...props
}: AnimatedInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [hasValue, setHasValue] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFocus = () => setIsFocused(true)
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false)
    setHasValue(e.target.value.length > 0)
  }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasValue(e.target.value.length > 0)
    props.onChange?.(e)
  }

  const isFloating = isFocused || hasValue

  return (
    <div className="relative">
      <div className="relative">
        {/* Animated border */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2"
          initial={false}
          animate={{
            borderColor: error
              ? "rgb(210, 92, 76)"
              : isFocused
              ? "rgb(0, 70, 67)"
              : "rgba(0, 70, 67, 0.15)",
          }}
          transition={{ duration: 0.2 }}
        />

        {/* Glow effect on focus */}
        <AnimatePresence>
          {isFocused && !error && (
            <motion.div
              className="absolute inset-0 rounded-2xl bg-cyprus/5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </AnimatePresence>

        {/* Icon */}
        {Icon && (
          <motion.div
            className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            animate={{
              color: isFocused ? "rgb(0, 70, 67)" : "rgba(0, 70, 67, 0.4)",
              scale: isFocused ? 1.1 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            <Icon className="w-5 h-5" />
          </motion.div>
        )}

        {/* Floating label */}
        <motion.label
          className={cn(
            "absolute pointer-events-none text-cyprus/50 transition-colors",
            isFloating ? "text-xs font-medium" : "text-base"
          )}
          initial={false}
          animate={{
            x: Icon ? (isFloating ? 16 : 48) : 16,
            y: isFloating ? 8 : "50%",
            translateY: isFloating ? 0 : "-50%",
            color: error
              ? "rgb(210, 92, 76)"
              : isFocused
              ? "rgb(0, 70, 67)"
              : "rgba(0, 70, 67, 0.5)",
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
          }}
          onClick={() => inputRef.current?.focus()}
        >
          {label}
        </motion.label>

        {/* Input */}
        <input
          ref={inputRef}
          {...props}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={cn(
            "w-full h-16 px-4 pt-6 pb-2 rounded-2xl bg-white/80 backdrop-blur-sm",
            "text-cyprus placeholder:text-transparent",
            "focus:outline-none",
            "transition-shadow duration-200",
            Icon && "pl-12",
            error && "animate-[shake_0.5s_ease-in-out]",
            className
          )}
        />

        {/* Animated underline */}
        <motion.div
          className="absolute bottom-0 left-1/2 h-0.5 bg-cyprus rounded-full"
          initial={{ width: 0, x: "-50%" }}
          animate={{
            width: isFocused ? "calc(100% - 32px)" : 0,
            x: "-50%",
          }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="text-sm text-coral mt-2 ml-1"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
