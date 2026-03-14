"use client"

import { cn } from "@/lib/utils"
import { useMemo } from "react"

interface MeteorShowerProps {
  count?: number
  className?: string
}

export function MeteorShower({ count = 20, className }: MeteorShowerProps) {
  const meteors = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 50}%`,
      animationDuration: `${0.8 + Math.random() * 0.6}s`,
      animationDelay: `${-Math.random() * 2}s`,
      width: `${80 + Math.random() * 60}px`,
    }))
  }, [count])

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {meteors.map((meteor) => (
        <div
          key={meteor.id}
          className="absolute"
          style={{
            left: meteor.left,
            top: meteor.top,
          }}
        >
          <div
            className="h-px bg-gradient-to-r from-white/60 to-transparent"
            style={{
              width: meteor.width,
              animation: `meteor ${meteor.animationDuration} linear infinite`,
              animationDelay: meteor.animationDelay,
            }}
          />
        </div>
      ))}
    </div>
  )
}
