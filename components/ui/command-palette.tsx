"use client"

import { useEffect, useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import { 
  Search, 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  FileText, 
  UserPlus,
  Settings,
  ArrowRight,
  Command
} from "lucide-react"
import { cn } from "@/lib/utils"
import { MODAL_VARIANTS, OVERLAY_VARIANTS } from "@/lib/animation-config"

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

interface CommandItem {
  id: string
  label: string
  description?: string
  icon: React.ElementType
  shortcut?: string
  action: () => void
  category: "navigation" | "actions" | "interns"
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const router = useRouter()

  const commands: CommandItem[] = useMemo(() => [
    {
      id: "dashboard",
      label: "Go to Dashboard",
      description: "View dashboard overview",
      icon: LayoutDashboard,
      shortcut: "G D",
      category: "navigation",
      action: () => router.push("/dashboard"),
    },
    {
      id: "interns",
      label: "View Interns",
      description: "Browse all interns",
      icon: Users,
      shortcut: "G I",
      category: "navigation",
      action: () => router.push("/interns"),
    },
    {
      id: "analytics",
      label: "View Analytics",
      description: "Performance metrics and charts",
      icon: BarChart3,
      shortcut: "G A",
      category: "navigation",
      action: () => router.push("/analytics"),
    },
    {
      id: "reports",
      label: "View Reports",
      description: "Generate and view reports",
      icon: FileText,
      shortcut: "G R",
      category: "navigation",
      action: () => router.push("/reports"),
    },
    {
      id: "add-intern",
      label: "Add New Intern",
      description: "Create a new intern profile",
      icon: UserPlus,
      shortcut: "N",
      category: "actions",
      action: () => router.push("/interns/new"),
    },
    {
      id: "settings",
      label: "Settings",
      description: "Manage your preferences",
      icon: Settings,
      category: "actions",
      action: () => router.push("/settings"),
    },
  ], [router])

  const filteredCommands = useMemo(() => {
    if (!query) return commands
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(query.toLowerCase()) ||
        cmd.description?.toLowerCase().includes(query.toLowerCase())
    )
  }, [commands, query])

  const groupedCommands = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {
      navigation: [],
      actions: [],
      interns: [],
    }
    filteredCommands.forEach((cmd) => {
      groups[cmd.category].push(cmd)
    })
    return groups
  }, [filteredCommands])

  // Reset state when opening/closing
  useEffect(() => {
    if (isOpen) {
      setQuery("")
      setSelectedIndex(0)
    }
  }, [isOpen])

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault()
          setSelectedIndex((prev) => 
            prev < filteredCommands.length - 1 ? prev + 1 : 0
          )
          break
        case "ArrowUp":
          e.preventDefault()
          setSelectedIndex((prev) => 
            prev > 0 ? prev - 1 : filteredCommands.length - 1
          )
          break
        case "Enter":
          e.preventDefault()
          if (filteredCommands[selectedIndex]) {
            filteredCommands[selectedIndex].action()
            onClose()
          }
          break
        case "Escape":
          e.preventDefault()
          onClose()
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, selectedIndex, filteredCommands, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-start justify-center pt-[20vh]">
          {/* Backdrop */}
          <motion.div
            {...OVERLAY_VARIANTS}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            {...MODAL_VARIANTS}
            className={cn(
              "relative w-full max-w-xl mx-4 rounded-2xl overflow-hidden",
              "bg-[var(--overlay)] border border-[var(--border-default)]",
              "shadow-[0_50px_100px_rgba(0,0,0,0.5)]"
            )}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-[var(--border-subtle)]">
              <Search className="w-5 h-5 text-white/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
                placeholder="Search interns, analytics..."
                className={cn(
                  "flex-1 bg-transparent text-lg text-white placeholder:text-white/40",
                  "focus:outline-none"
                )}
                autoFocus
              />
              <kbd className="flex items-center gap-0.5 px-2 py-1 rounded bg-[var(--surface-2)] text-xs font-mono text-white/40">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[400px] overflow-y-auto p-2">
              {Object.entries(groupedCommands).map(([category, items]) => {
                if (items.length === 0) return null
                return (
                  <div key={category} className="mb-4 last:mb-0">
                    <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white/40">
                      {category}
                    </div>
                    {items.map((item, index) => {
                      const globalIndex = filteredCommands.indexOf(item)
                      const isSelected = globalIndex === selectedIndex
                      const Icon = item.icon
                      return (
                        <motion.button
                          key={item.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.03 }}
                          onClick={() => {
                            item.action()
                            onClose()
                          }}
                          onMouseEnter={() => setSelectedIndex(globalIndex)}
                          className={cn(
                            "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors",
                            isSelected
                              ? "bg-[var(--indigo-500)]/20 text-white"
                              : "text-white/70 hover:text-white"
                          )}
                        >
                          <div className={cn(
                            "p-2 rounded-lg transition-colors",
                            isSelected ? "bg-[var(--indigo-500)]/30" : "bg-[var(--surface-2)]"
                          )}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 text-left">
                            <div className="font-medium">{item.label}</div>
                            {item.description && (
                              <div className="text-sm text-white/50">{item.description}</div>
                            )}
                          </div>
                          {item.shortcut && (
                            <kbd className="px-2 py-1 rounded bg-[var(--surface-2)] text-xs font-mono text-white/40">
                              {item.shortcut}
                            </kbd>
                          )}
                          {isSelected && (
                            <ArrowRight className="w-4 h-4 text-[var(--indigo-400)]" />
                          )}
                        </motion.button>
                      )
                    })}
                  </div>
                )
              })}

              {filteredCommands.length === 0 && (
                <div className="py-12 text-center text-white/40">
                  <p>No results found for "{query}"</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center gap-4 px-4 py-3 border-t border-[var(--border-subtle)] text-xs text-white/40">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-2)] font-mono">↑↓</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-2)] font-mono">↵</kbd>
                Select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-2)] font-mono">ESC</kbd>
                Close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
