"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface GradientAvatarProps {
  name: string
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
  showRing?: boolean
}

// Generate a consistent gradient based on name
function getGradientFromName(name: string) {
  const gradients = [
    "from-cyprus to-cyprus-light",
    "from-terracotta to-gold",
    "from-olive to-sage",
    "from-cyprus-light to-sage",
    "from-gold to-terracotta",
    "from-sage to-olive",
  ]
  
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  
  return gradients[Math.abs(hash) % gradients.length]
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

const sizes = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-20 h-20 text-xl",
}

export function GradientAvatar({ name, size = "md", className, showRing = false }: GradientAvatarProps) {
  const gradient = getGradientFromName(name)
  const initials = getInitials(name)

  return (
    <motion.div
      whileHover={showRing ? { scale: 1.1 } : undefined}
      className={cn(
        "relative rounded-full flex items-center justify-center",
        showRing && "p-0.5 bg-gradient-to-br " + gradient,
        className
      )}
    >
      <div
        className={cn(
          "rounded-full flex items-center justify-center font-medium text-sand",
          showRing ? "bg-white" : `bg-gradient-to-br ${gradient}`,
          sizes[size]
        )}
      >
        {showRing ? (
          <span className={`bg-gradient-to-br ${gradient} bg-clip-text text-transparent`}>
            {initials}
          </span>
        ) : (
          initials
        )}
      </div>
    </motion.div>
  )
}

// Avatar group for stacked avatars
interface AvatarGroupProps {
  names: string[]
  max?: number
  size?: "sm" | "md" | "lg"
}

export function AvatarGroup({ names, max = 4, size = "sm" }: AvatarGroupProps) {
  const visibleNames = names.slice(0, max)
  const remaining = names.length - max

  return (
    <div className="flex -space-x-2">
      {visibleNames.map((name, index) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ scale: 1.1, zIndex: 10 }}
          className="relative ring-2 ring-white rounded-full"
        >
          <GradientAvatar name={name} size={size} />
        </motion.div>
      ))}
      {remaining > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: max * 0.05 }}
          className={cn(
            "relative rounded-full flex items-center justify-center",
            "bg-cyprus/10 ring-2 ring-white",
            "text-xs font-medium text-cyprus",
            sizes[size]
          )}
        >
          +{remaining}
        </motion.div>
      )}
    </div>
  )
}
