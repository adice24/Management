"use client"

import { cn } from "@/lib/utils"

interface AuroraBackgroundProps {
  className?: string
}

export function AuroraBackground({ className }: AuroraBackgroundProps) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {/* Aurora blobs */}
      <div
        className="absolute w-[800px] h-[600px] rounded-full opacity-15 blur-[100px]"
        style={{
          background: "linear-gradient(180deg, var(--indigo-500), var(--violet-500))",
          left: "10%",
          top: "-20%",
          animation: "float-orb 15s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-[600px] h-[500px] rounded-full opacity-10 blur-[80px]"
        style={{
          background: "linear-gradient(180deg, var(--violet-500), var(--cyan-400))",
          right: "5%",
          top: "10%",
          animation: "float-orb 20s ease-in-out infinite reverse",
          animationDelay: "-5s",
        }}
      />
      <div
        className="absolute w-[500px] h-[400px] rounded-full opacity-10 blur-[90px]"
        style={{
          background: "linear-gradient(180deg, var(--cyan-400), var(--indigo-500))",
          left: "50%",
          bottom: "0%",
          transform: "translateX(-50%)",
          animation: "float-orb 18s ease-in-out infinite",
          animationDelay: "-8s",
        }}
      />
      
      {/* Dot grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, black, transparent)",
          animation: "grid-pulse 4s ease-in-out infinite",
        }}
      />
    </div>
  )
}
