"use client"

import { motion } from "framer-motion"
import { Users, UserCheck, UserMinus, TrendingUp, Plus } from "lucide-react"
import Link from "next/link"
import { StatCard } from "@/components/ui/stat-card"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { GlassCard } from "@/components/ui/glass-card"
import { DepartmentBadge, InternStatusBadge } from "@/components/ui/status-badge"
import { GradientAvatar, AvatarGroup } from "@/components/ui/gradient-avatar"
import { AnimatedProgress } from "@/components/ui/animated-progress"
import { SPRING_SNAPPY } from "@/lib/animation-config"

// Mock data
const stats = [
  { label: "Total Interns", value: 127, delta: 12, icon: Users, glowColor: "cyprus" as const },
  { label: "Active", value: 94, delta: 8, icon: UserCheck, glowColor: "sage" as const },
  { label: "Completed", value: 28, delta: 23, icon: UserMinus, glowColor: "gold" as const },
  { label: "Avg. Performance", value: 87, suffix: "%", delta: 5, icon: TrendingUp, glowColor: "terracotta" as const },
]

const recentInterns = [
  { name: "Sarah Chen", email: "sarah.chen@company.com", department: "Engineering", status: "active" as const, performance: 92 },
  { name: "Marcus Johnson", email: "marcus.j@company.com", department: "Design", status: "active" as const, performance: 88 },
  { name: "Emily Rodriguez", email: "emily.r@company.com", department: "Marketing", status: "completed" as const, performance: 95 },
  { name: "Alex Kim", email: "alex.kim@company.com", department: "Engineering", status: "active" as const, performance: 78 },
  { name: "Jordan Lee", email: "jordan.l@company.com", department: "Finance", status: "active" as const, performance: 85 },
]

const topPerformers = [
  { name: "Emily Rodriguez", department: "Marketing", score: 95 },
  { name: "Sarah Chen", department: "Engineering", score: 92 },
  { name: "David Park", department: "Design", score: 90 },
  { name: "Lisa Wang", department: "Engineering", score: 89 },
]

const activityFeed = [
  { action: "completed onboarding", user: "Sarah Chen", time: "2 hours ago" },
  { action: "submitted final report", user: "Marcus Johnson", time: "4 hours ago" },
  { action: "received performance review", user: "Emily Rodriguez", time: "Yesterday" },
  { action: "started new project", user: "Alex Kim", time: "Yesterday" },
]

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_SNAPPY}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold text-cyprus font-[family-name:var(--font-syne)]">
            Dashboard
          </h1>
          <p className="text-cyprus/60 mt-1">Welcome back, John. Here{"'"}s what{"'"}s happening.</p>
        </div>
        <Link href="/interns/new">
          <ShimmerButton variant="primary" size="md" className="bg-cyprus text-sand hover:bg-cyprus-light">
            <Plus className="w-4 h-4" />
            Add Intern
          </ShimmerButton>
        </Link>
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

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Interns Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING_SNAPPY, delay: 0.4 }}
          className="lg:col-span-2"
        >
          <GlassCard className="overflow-hidden">
            <div className="p-6 border-b border-cyprus/5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-cyprus font-[family-name:var(--font-syne)]">
                  Recent Interns
                </h2>
                <Link
                  href="/interns"
                  className="text-sm text-cyprus hover:underline"
                >
                  View all
                </Link>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-cyprus/5">
                    <th className="px-6 py-3 text-left text-xs font-medium text-cyprus/60 uppercase tracking-wider">
                      Intern
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-cyprus/60 uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-cyprus/60 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-cyprus/60 uppercase tracking-wider">
                      Performance
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyprus/5">
                  {recentInterns.map((intern, index) => (
                    <motion.tr
                      key={intern.email}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                      className="group hover:bg-cyprus/5 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <GradientAvatar name={intern.name} size="sm" />
                          <div>
                            <div className="font-medium text-cyprus">{intern.name}</div>
                            <div className="text-sm text-cyprus/50">{intern.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <DepartmentBadge department={intern.department} />
                      </td>
                      <td className="px-6 py-4">
                        <InternStatusBadge status={intern.status} />
                      </td>
                      <td className="px-6 py-4 w-40">
                        <AnimatedProgress value={intern.performance} size="sm" />
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </motion.div>

        {/* Sidebar content */}
        <div className="space-y-6">
          {/* Top Performers */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_SNAPPY, delay: 0.5 }}
          >
            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold text-cyprus mb-4 font-[family-name:var(--font-syne)]">
                Top Performers
              </h2>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <motion.div
                    key={performer.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <span className="w-6 text-center text-sm font-mono text-cyprus/40">
                      #{index + 1}
                    </span>
                    <GradientAvatar name={performer.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-cyprus truncate">
                        {performer.name}
                      </div>
                      <div className="text-xs text-cyprus/50">{performer.department}</div>
                    </div>
                    <span className="text-sm font-mono font-medium text-cyprus">
                      {performer.score}%
                    </span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_SNAPPY, delay: 0.6 }}
          >
            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold text-cyprus mb-4 font-[family-name:var(--font-syne)]">
                Recent Activity
              </h2>
              <div className="space-y-4">
                {activityFeed.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 mt-2 rounded-full bg-cyprus" />
                    <div className="flex-1">
                      <p className="text-sm text-cyprus/80">
                        <span className="font-medium text-cyprus">{activity.user}</span>{" "}
                        {activity.action}
                      </p>
                      <p className="text-xs text-cyprus/40 mt-0.5">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Team Overview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_SNAPPY, delay: 0.7 }}
          >
            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold text-cyprus mb-4 font-[family-name:var(--font-syne)]">
                Team Overview
              </h2>
              <AvatarGroup
                names={[
                  "Sarah Chen",
                  "Marcus Johnson",
                  "Emily Rodriguez",
                  "Alex Kim",
                  "Jordan Lee",
                  "David Park",
                  "Lisa Wang",
                ]}
                max={5}
                size="md"
              />
              <p className="mt-4 text-sm text-cyprus/50">
                94 active interns across 6 departments
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
