"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { CommandPalette } from "@/components/ui/command-palette"
import { CustomCursor } from "@/components/ui/custom-cursor"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { StatCard } from "@/components/ui/stat-card"
import { GlassCard } from "@/components/ui/glass-card"
import { GradientAvatar } from "@/components/ui/gradient-avatar"
import { PerformanceAreaChart } from "@/components/charts/performance-area-chart"
import { TaskBarChart } from "@/components/charts/task-bar-chart"
import { DepartmentPieChart } from "@/components/charts/department-pie-chart"
import { SPRING_SNAPPY } from "@/lib/animation-config"
import { TrendingUp, Users, Target, Award } from "lucide-react"

const stats = [
  { label: "Avg Performance", value: 87, suffix: "%", delta: 5, icon: TrendingUp, glowColor: "cyprus" as const },
  { label: "Task Completion", value: 89, suffix: "%", delta: 8, icon: Target, glowColor: "sage" as const },
  { label: "Active Interns", value: 94, delta: 12, icon: Users, glowColor: "terracotta" as const },
  { label: "Top Performers", value: 23, delta: 4, icon: Award, glowColor: "gold" as const },
]

const topPerformers = [
  { name: "Emily Rodriguez", department: "Marketing", score: 95, change: +3 },
  { name: "Sarah Chen", department: "Engineering", score: 92, change: +1 },
  { name: "Taylor Swift", department: "HR", score: 90, change: +5 },
  { name: "Natalie Portman", department: "Engineering", score: 89, change: -1 },
  { name: "Marcus Johnson", department: "Design", score: 88, change: +2 },
]

const recentActivity = [
  { intern: "Alex Kim", action: "Completed milestone", points: "+15", time: "1h ago" },
  { intern: "Jordan Lee", action: "Submitted report", points: "+10", time: "2h ago" },
  { intern: "Tom Holland", action: "Received feedback", points: "+5", time: "3h ago" },
  { intern: "Emma Stone", action: "Project approved", points: "+20", time: "4h ago" },
  { intern: "Chris Evans", action: "Training completed", points: "+8", time: "5h ago" },
]

export default function AnalyticsPage() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false)

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Navbar onCommandPaletteOpen={() => setIsCommandPaletteOpen(true)} />
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />

      <main className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_SNAPPY}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white font-[family-name:var(--font-syne)]">
              Analytics
            </h1>
            <p className="text-white/50 mt-1">
              Performance metrics and insights for your intern program.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_SNAPPY, delay: index * 0.1 }}
              >
                <StatCard
                  label={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  delta={stat.delta}
                  icon={stat.icon}
                  glowColor={stat.glowColor}
                />
              </motion.div>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <PerformanceAreaChart />
            <TaskBarChart />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pie Chart */}
            <DepartmentPieChart />

            {/* Top Performers */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SNAPPY, delay: 0.3 }}
            >
              <GlassCard className="p-6 h-full">
                <h3 className="text-lg font-semibold text-white mb-6 font-[family-name:var(--font-syne)]">
                  Top Performers
                </h3>
                <div className="space-y-4">
                  {topPerformers.map((performer, index) => (
                    <motion.div
                      key={performer.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <span className="w-6 text-center text-sm font-mono text-white/40">
                        #{index + 1}
                      </span>
                      <GradientAvatar name={performer.name} size="sm" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white truncate">
                          {performer.name}
                        </div>
                        <div className="text-xs text-white/50">{performer.department}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-mono font-medium text-[var(--emerald-400)]">
                          {performer.score}%
                        </div>
                        <div
                          className={`text-xs font-mono ${
                            performer.change >= 0
                              ? "text-[var(--emerald-400)]"
                              : "text-[var(--rose-400)]"
                          }`}
                        >
                          {performer.change >= 0 ? "+" : ""}
                          {performer.change}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SNAPPY, delay: 0.4 }}
            >
              <GlassCard className="p-6 h-full">
                <h3 className="text-lg font-semibold text-white mb-6 font-[family-name:var(--font-syne)]">
                  Recent Activity
                </h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <GradientAvatar name={activity.intern} size="sm" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-white">
                          <span className="font-medium">{activity.intern}</span>{" "}
                          <span className="text-white/50">{activity.action}</span>
                        </div>
                        <div className="text-xs text-white/40">{activity.time}</div>
                      </div>
                      <span className="text-sm font-mono text-[var(--emerald-400)]">
                        {activity.points}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  )
}
