"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Mail, Phone, Building, Calendar, Star, Edit2, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { GradientAvatar } from "@/components/ui/gradient-avatar"
import { DepartmentBadge, InternStatusBadge } from "@/components/ui/status-badge"
import { AnimatedProgress } from "@/components/ui/animated-progress"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { SLIDE_IN_RIGHT, OVERLAY_VARIANTS, SPRING_SNAPPY } from "@/lib/animation-config"

export interface Intern {
  id: string
  name: string
  email: string
  phone: string
  department: string
  role: string
  status: "active" | "completed" | "terminated"
  college: string
  startDate: string
  endDate: string
  tasksAssigned: number
  tasksCompleted: number
  performanceScore: number
  skills: string[]
  mentor: string
}

interface InternDrawerProps {
  intern: Intern | null
  isOpen: boolean
  onClose: () => void
  onEdit?: (intern: Intern) => void
  onDelete?: (intern: Intern) => void
}

export function InternDrawer({ intern, isOpen, onClose, onEdit, onDelete }: InternDrawerProps) {
  if (!intern) return null

  const completionRate = intern.tasksAssigned > 0 
    ? Math.round((intern.tasksCompleted / intern.tasksAssigned) * 100)
    : 0

  const startDate = new Date(intern.startDate)
  const endDate = new Date(intern.endDate)
  const today = new Date()
  const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
  const daysElapsed = Math.ceil((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
  const progress = Math.min(Math.max((daysElapsed / totalDays) * 100, 0), 100)
  const daysRemaining = Math.max(Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)), 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            {...OVERLAY_VARIANTS}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={cn(
              "fixed top-0 right-0 z-[101] h-full w-full sm:w-[480px]",
              "bg-[var(--surface-1)] border-l border-[var(--border-default)]",
              "flex flex-col"
            )}
          >
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-4">
                <GradientAvatar name={intern.name} size="xl" showRing />
                <div>
                  <h2 className="text-2xl font-bold text-white font-[family-name:var(--font-syne)]">
                    {intern.name}
                  </h2>
                  <p className="text-white/50">{intern.role}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <DepartmentBadge department={intern.department} />
                    <InternStatusBadge status={intern.status} />
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-[var(--surface-2)] transition-colors"
              >
                <X className="w-5 h-5 text-white/60" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Contact Info */}
              <Section title="Contact Information">
                <InfoRow icon={Mail} label="Email" value={intern.email} />
                <InfoRow icon={Phone} label="Phone" value={intern.phone} />
                <InfoRow icon={Building} label="College" value={intern.college} />
              </Section>

              {/* Timeline */}
              <Section title="Timeline">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">
                      {new Date(intern.startDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </span>
                    <span className="text-white/50">
                      {new Date(intern.endDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </span>
                  </div>
                  <div className="relative h-3 rounded-full bg-[var(--surface-2)] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[var(--indigo-500)] to-[var(--violet-500)]"
                    />
                    {/* Today marker */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-[var(--indigo-500)]"
                      style={{ left: `calc(${progress}% - 6px)` }}
                    >
                      <motion.div
                        className="absolute inset-0 rounded-full bg-[var(--indigo-500)]"
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                  </div>
                  <p className="text-sm text-white/50 text-center">
                    {daysRemaining > 0 ? `${daysRemaining} days remaining` : "Internship completed"}
                  </p>
                </div>
              </Section>

              {/* Performance */}
              <Section title="Performance">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="p-4 rounded-xl bg-[var(--surface-2)]">
                    <div className="text-2xl font-bold text-white font-[family-name:var(--font-syne)]">
                      {intern.tasksAssigned}
                    </div>
                    <div className="text-xs text-white/50">Tasks Assigned</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--surface-2)]">
                    <div className="text-2xl font-bold text-[var(--emerald-400)] font-[family-name:var(--font-syne)]">
                      {intern.tasksCompleted}
                    </div>
                    <div className="text-xs text-white/50">Tasks Completed</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Completion Rate</span>
                    <span className="font-mono text-white">{completionRate}%</span>
                  </div>
                  <AnimatedProgress value={completionRate} showLabel={false} />
                </div>
                <div className="mt-4 p-4 rounded-xl bg-[var(--surface-2)] flex items-center justify-between">
                  <div>
                    <div className="text-sm text-white/50">Performance Score</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Star className="w-5 h-5 text-[var(--amber-400)]" />
                      <span className={cn(
                        "text-3xl font-bold font-[family-name:var(--font-syne)]",
                        intern.performanceScore >= 90 ? "text-[var(--emerald-400)]" :
                        intern.performanceScore >= 70 ? "text-[var(--indigo-400)]" :
                        intern.performanceScore >= 50 ? "text-[var(--amber-400)]" :
                        "text-[var(--rose-400)]"
                      )}>
                        {intern.performanceScore}
                      </span>
                    </div>
                  </div>
                  {/* Mini gauge */}
                  <div className="relative w-16 h-16">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="16"
                        fill="none"
                        stroke="var(--surface-3)"
                        strokeWidth="3"
                      />
                      <motion.circle
                        cx="18"
                        cy="18"
                        r="16"
                        fill="none"
                        stroke={
                          intern.performanceScore >= 90 ? "var(--emerald-400)" :
                          intern.performanceScore >= 70 ? "var(--indigo-400)" :
                          intern.performanceScore >= 50 ? "var(--amber-400)" :
                          "var(--rose-400)"
                        }
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={100}
                        initial={{ strokeDashoffset: 100 }}
                        animate={{ strokeDashoffset: 100 - intern.performanceScore }}
                        transition={{ duration: 1, delay: 0.3 }}
                      />
                    </svg>
                  </div>
                </div>
              </Section>

              {/* Skills */}
              <Section title="Skills">
                <div className="flex flex-wrap gap-2">
                  {intern.skills.map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      className="px-3 py-1.5 rounded-lg bg-[var(--surface-2)] text-sm text-white/70 border border-[var(--border-subtle)]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </Section>

              {/* Mentor */}
              <Section title="Mentor">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--surface-2)]">
                  <GradientAvatar name={intern.mentor} size="sm" />
                  <span className="text-white">{intern.mentor}</span>
                </div>
              </Section>
            </div>

            {/* Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="p-6 border-t border-[var(--border-subtle)] flex gap-3"
            >
              <ShimmerButton
                variant="primary"
                size="md"
                className="flex-1"
                onClick={() => onEdit?.(intern)}
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </ShimmerButton>
              <ShimmerButton
                variant="ghost"
                size="md"
                className="text-[var(--rose-400)] hover:bg-[var(--rose-400)]/10"
                onClick={() => onDelete?.(intern)}
              >
                <Trash2 className="w-4 h-4" />
              </ShimmerButton>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider mb-3">
        {title}
      </h3>
      {children}
    </div>
  )
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Icon className="w-4 h-4 text-white/40" />
      <div className="flex-1">
        <div className="text-xs text-white/40">{label}</div>
        <div className="text-sm text-white">{value}</div>
      </div>
    </div>
  )
}
