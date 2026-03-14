"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Search, 
  ChevronUp, 
  ChevronDown, 
  Eye, 
  Edit2, 
  Trash2,
  ChevronLeft,
  ChevronRight,
  Filter,
  X,
  Command
} from "lucide-react"
import { cn } from "@/lib/utils"
import { GradientAvatar } from "@/components/ui/gradient-avatar"
import { DepartmentBadge, InternStatusBadge } from "@/components/ui/status-badge"
import { AnimatedProgress } from "@/components/ui/animated-progress"
import { GlassCard } from "@/components/ui/glass-card"
import { InternDrawer, type Intern } from "./intern-drawer"
import { SPRING_SNAPPY } from "@/lib/animation-config"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const ITEMS_PER_PAGE = 10

const departments = ["All", "Engineering", "Design", "Marketing", "Finance", "HR", "Sales"]
const statuses = ["All", "Active", "Completed", "Terminated"]

interface InternTableProps {
  interns: Intern[]
  onEdit?: (intern: Intern) => void
  onDelete?: (intern: Intern) => void
}

type SortField = "name" | "department" | "status" | "performanceScore"
type SortDirection = "asc" | "desc"

export function InternTable({ interns, onEdit, onDelete }: InternTableProps) {
  const [search, setSearch] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [sortField, setSortField] = useState<SortField>("name")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedIntern, setSelectedIntern] = useState<Intern | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  // Filter and sort interns
  const filteredInterns = useMemo(() => {
    let result = [...interns]

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (intern) =>
          intern.name.toLowerCase().includes(searchLower) ||
          intern.email.toLowerCase().includes(searchLower) ||
          intern.department.toLowerCase().includes(searchLower)
      )
    }

    // Department filter
    if (departmentFilter !== "All") {
      result = result.filter((intern) => intern.department === departmentFilter)
    }

    // Status filter
    if (statusFilter !== "All") {
      result = result.filter(
        (intern) => intern.status.toLowerCase() === statusFilter.toLowerCase()
      )
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0
      switch (sortField) {
        case "name":
          comparison = a.name.localeCompare(b.name)
          break
        case "department":
          comparison = a.department.localeCompare(b.department)
          break
        case "status":
          comparison = a.status.localeCompare(b.status)
          break
        case "performanceScore":
          comparison = a.performanceScore - b.performanceScore
          break
      }
      return sortDirection === "asc" ? comparison : -comparison
    })

    return result
  }, [interns, search, departmentFilter, statusFilter, sortField, sortDirection])

  // Pagination
  const totalPages = Math.ceil(filteredInterns.length / ITEMS_PER_PAGE)
  const paginatedInterns = filteredInterns.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const handleViewIntern = (intern: Intern) => {
    setSelectedIntern(intern)
    setIsDrawerOpen(true)
  }

  const updateActiveFilters = (department: string, status: string) => {
    const filters: string[] = []
    if (department !== "All") filters.push(department)
    if (status !== "All") filters.push(status)
    setActiveFilters(filters)
  }

  const clearFilter = (filter: string) => {
    if (departments.includes(filter)) {
      setDepartmentFilter("All")
    }
    if (statuses.map(s => s.toLowerCase()).includes(filter.toLowerCase())) {
      setStatusFilter("All")
    }
    setActiveFilters(activeFilters.filter((f) => f !== filter))
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null
    return sortDirection === "asc" ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    )
  }

  return (
    <TooltipProvider>
      <div className="space-y-4">
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search interns..."
              className={cn(
                "w-full h-11 pl-12 pr-20 rounded-xl",
                "bg-[var(--surface-1)] border border-[var(--border-default)]",
                "text-white placeholder:text-white/40",
                "focus:outline-none focus:ring-2 focus:ring-[var(--indigo-500)] focus:border-transparent",
                "transition-all"
              )}
            />
            <kbd className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 px-2 py-1 rounded bg-[var(--surface-2)] text-xs font-mono text-white/40">
              <Command className="w-3 h-3" />K
            </kbd>
          </div>

          {/* Department filter */}
          <select
            value={departmentFilter}
            onChange={(e) => {
              setDepartmentFilter(e.target.value)
              updateActiveFilters(e.target.value, statusFilter)
              setCurrentPage(1)
            }}
            className={cn(
              "h-11 px-4 rounded-xl appearance-none",
              "bg-[var(--surface-1)] border border-[var(--border-default)]",
              "text-white",
              "focus:outline-none focus:ring-2 focus:ring-[var(--indigo-500)]"
            )}
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept === "All" ? "All Departments" : dept}
              </option>
            ))}
          </select>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value)
              updateActiveFilters(departmentFilter, e.target.value)
              setCurrentPage(1)
            }}
            className={cn(
              "h-11 px-4 rounded-xl appearance-none",
              "bg-[var(--surface-1)] border border-[var(--border-default)]",
              "text-white",
              "focus:outline-none focus:ring-2 focus:ring-[var(--indigo-500)]"
            )}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === "All" ? "All Status" : status}
              </option>
            ))}
          </select>
        </div>

        {/* Active filters */}
        <AnimatePresence>
          {activeFilters.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-2"
            >
              {activeFilters.map((filter) => (
                <motion.span
                  key={filter}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--indigo-500)]/20 text-sm text-[var(--indigo-400)]"
                >
                  {filter}
                  <button
                    onClick={() => clearFilter(filter)}
                    className="hover:text-white transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table */}
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[var(--surface-2)]">
                  <th
                    onClick={() => handleSort("name")}
                    className="px-6 py-4 text-left text-xs font-medium text-white/50 uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      Intern
                      <SortIcon field="name" />
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort("department")}
                    className="px-6 py-4 text-left text-xs font-medium text-white/50 uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      Department
                      <SortIcon field="department" />
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort("status")}
                    className="px-6 py-4 text-left text-xs font-medium text-white/50 uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      Status
                      <SortIcon field="status" />
                    </span>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-white/50 uppercase tracking-wider">
                    Task Completion
                  </th>
                  <th
                    onClick={() => handleSort("performanceScore")}
                    className="px-6 py-4 text-left text-xs font-medium text-white/50 uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      Performance
                      <SortIcon field="performanceScore" />
                    </span>
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-white/50 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                <AnimatePresence mode="popLayout">
                  {paginatedInterns.map((intern, index) => (
                    <motion.tr
                      key={intern.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: index * 0.03 }}
                      className="group relative hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
                      onClick={() => handleViewIntern(intern)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <GradientAvatar name={intern.name} size="sm" />
                          <div>
                            <div className="font-medium text-white">{intern.name}</div>
                            <div className="text-sm text-white/50">{intern.email}</div>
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
                        <AnimatedProgress
                          value={intern.tasksCompleted}
                          max={intern.tasksAssigned}
                          size="sm"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={cn(
                            "text-lg font-bold font-[family-name:var(--font-syne)]",
                            intern.performanceScore >= 90 ? "text-[var(--emerald-400)]" :
                            intern.performanceScore >= 70 ? "text-[var(--indigo-400)]" :
                            intern.performanceScore >= 50 ? "text-[var(--amber-400)]" :
                            "text-[var(--rose-400)]"
                          )}
                        >
                          {intern.performanceScore}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleViewIntern(intern)
                                }}
                                className="p-2 rounded-lg hover:bg-[var(--surface-3)] transition-colors"
                              >
                                <Eye className="w-4 h-4 text-white/60" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent>View</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onEdit?.(intern)
                                }}
                                className="p-2 rounded-lg hover:bg-[var(--surface-3)] transition-colors"
                              >
                                <Edit2 className="w-4 h-4 text-white/60" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent>Edit</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onDelete?.(intern)
                                }}
                                className="p-2 rounded-lg hover:bg-[var(--rose-400)]/10 transition-colors"
                              >
                                <Trash2 className="w-4 h-4 text-[var(--rose-400)]" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent>Delete</TooltipContent>
                          </Tooltip>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--border-subtle)]">
            <span className="text-sm text-white/50">
              Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
              {Math.min(currentPage * ITEMS_PER_PAGE, filteredInterns.length)} of{" "}
              {filteredInterns.length} interns
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-[var(--surface-2)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-white/60" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum
                if (totalPages <= 5) {
                  pageNum = i + 1
                } else if (currentPage <= 3) {
                  pageNum = i + 1
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i
                } else {
                  pageNum = currentPage - 2 + i
                }
                return (
                  <motion.button
                    key={pageNum}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage(pageNum)}
                    className={cn(
                      "w-10 h-10 rounded-lg font-medium transition-all",
                      currentPage === pageNum
                        ? "bg-[var(--indigo-500)] text-white shadow-lg"
                        : "text-white/60 hover:bg-[var(--surface-2)]"
                    )}
                  >
                    {pageNum}
                  </motion.button>
                )
              })}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg hover:bg-[var(--surface-2)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-white/60" />
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Drawer */}
        <InternDrawer
          intern={selectedIntern}
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    </TooltipProvider>
  )
}
