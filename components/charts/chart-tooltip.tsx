"use client"

import { cn } from "@/lib/utils"

interface ChartTooltipProps {
  active?: boolean
  payload?: Array<{
    value: number
    name: string
    color: string
    dataKey: string
  }>
  label?: string
  labelFormatter?: (label: string) => string
  valueFormatter?: (value: number) => string
}

export function ChartTooltip({
  active,
  payload,
  label,
  labelFormatter,
  valueFormatter = (v) => v.toString(),
}: ChartTooltipProps) {
  if (!active || !payload?.length) return null

  return (
    <div
      className={cn(
        "px-4 py-3 rounded-xl",
        "bg-[rgba(13,13,26,0.95)] backdrop-blur-xl",
        "border border-[rgba(99,102,241,0.3)]",
        "shadow-[0_0_40px_rgba(99,102,241,0.35),0_0_80px_rgba(99,102,241,0.15)]"
      )}
    >
      {label && (
        <p className="text-xs font-medium text-white/50 mb-2">
          {labelFormatter ? labelFormatter(label) : label}
        </p>
      )}
      <div className="space-y-1">
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-white/70">{entry.name}:</span>
            <span className="text-sm font-semibold text-white font-mono">
              {valueFormatter(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
