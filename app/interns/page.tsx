"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Plus } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/layout/navbar"
import { CommandPalette } from "@/components/ui/command-palette"
import { CustomCursor } from "@/components/ui/custom-cursor"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { InternTable } from "@/components/interns/intern-table"
import { type Intern } from "@/components/interns/intern-drawer"
import { SPRING_SNAPPY } from "@/lib/animation-config"

// Mock data
const mockInterns: Intern[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@company.com",
    phone: "+1 (555) 123-4567",
    department: "Engineering",
    role: "Software Engineer Intern",
    status: "active",
    college: "MIT",
    startDate: "2025-01-15",
    endDate: "2025-06-15",
    tasksAssigned: 24,
    tasksCompleted: 22,
    performanceScore: 92,
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    mentor: "John Smith",
  },
  {
    id: "2",
    name: "Marcus Johnson",
    email: "marcus.j@company.com",
    phone: "+1 (555) 234-5678",
    department: "Design",
    role: "UI/UX Design Intern",
    status: "active",
    college: "RISD",
    startDate: "2025-02-01",
    endDate: "2025-07-01",
    tasksAssigned: 18,
    tasksCompleted: 15,
    performanceScore: 88,
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
    mentor: "Lisa Wang",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily.r@company.com",
    phone: "+1 (555) 345-6789",
    department: "Marketing",
    role: "Marketing Intern",
    status: "completed",
    college: "NYU",
    startDate: "2024-09-01",
    endDate: "2025-02-28",
    tasksAssigned: 30,
    tasksCompleted: 29,
    performanceScore: 95,
    skills: ["Content Strategy", "Social Media", "Analytics", "SEO"],
    mentor: "Michael Brown",
  },
  {
    id: "4",
    name: "Alex Kim",
    email: "alex.kim@company.com",
    phone: "+1 (555) 456-7890",
    department: "Engineering",
    role: "Data Science Intern",
    status: "active",
    college: "Stanford",
    startDate: "2025-01-20",
    endDate: "2025-06-20",
    tasksAssigned: 20,
    tasksCompleted: 14,
    performanceScore: 78,
    skills: ["Python", "Machine Learning", "SQL", "TensorFlow"],
    mentor: "David Park",
  },
  {
    id: "5",
    name: "Jordan Lee",
    email: "jordan.l@company.com",
    phone: "+1 (555) 567-8901",
    department: "Finance",
    role: "Financial Analyst Intern",
    status: "active",
    college: "Wharton",
    startDate: "2025-02-10",
    endDate: "2025-07-10",
    tasksAssigned: 16,
    tasksCompleted: 14,
    performanceScore: 85,
    skills: ["Financial Modeling", "Excel", "Valuation", "Bloomberg"],
    mentor: "Jennifer Taylor",
  },
  {
    id: "6",
    name: "Taylor Swift",
    email: "taylor.s@company.com",
    phone: "+1 (555) 678-9012",
    department: "HR",
    role: "HR Intern",
    status: "active",
    college: "UCLA",
    startDate: "2025-01-05",
    endDate: "2025-05-05",
    tasksAssigned: 22,
    tasksCompleted: 20,
    performanceScore: 90,
    skills: ["Recruiting", "Onboarding", "HRIS", "Employee Relations"],
    mentor: "Amanda Green",
  },
  {
    id: "7",
    name: "Chris Evans",
    email: "chris.e@company.com",
    phone: "+1 (555) 789-0123",
    department: "Sales",
    role: "Sales Development Intern",
    status: "active",
    college: "USC",
    startDate: "2025-02-15",
    endDate: "2025-07-15",
    tasksAssigned: 25,
    tasksCompleted: 18,
    performanceScore: 72,
    skills: ["Salesforce", "Cold Calling", "Lead Generation", "CRM"],
    mentor: "Robert Wilson",
  },
  {
    id: "8",
    name: "Natalie Portman",
    email: "natalie.p@company.com",
    phone: "+1 (555) 890-1234",
    department: "Engineering",
    role: "DevOps Intern",
    status: "active",
    college: "Harvard",
    startDate: "2025-01-25",
    endDate: "2025-06-25",
    tasksAssigned: 19,
    tasksCompleted: 17,
    performanceScore: 89,
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    mentor: "James Wilson",
  },
  {
    id: "9",
    name: "Ryan Gosling",
    email: "ryan.g@company.com",
    phone: "+1 (555) 901-2345",
    department: "Design",
    role: "Product Design Intern",
    status: "terminated",
    college: "Parsons",
    startDate: "2024-10-01",
    endDate: "2025-01-15",
    tasksAssigned: 12,
    tasksCompleted: 5,
    performanceScore: 42,
    skills: ["Sketch", "InVision", "Design Systems"],
    mentor: "Sarah Miller",
  },
  {
    id: "10",
    name: "Emma Stone",
    email: "emma.s@company.com",
    phone: "+1 (555) 012-3456",
    department: "Marketing",
    role: "Brand Marketing Intern",
    status: "active",
    college: "Northwestern",
    startDate: "2025-02-05",
    endDate: "2025-07-05",
    tasksAssigned: 21,
    tasksCompleted: 19,
    performanceScore: 91,
    skills: ["Brand Strategy", "Copywriting", "Adobe Creative Suite", "Market Research"],
    mentor: "Karen Davis",
  },
  {
    id: "11",
    name: "Tom Holland",
    email: "tom.h@company.com",
    phone: "+1 (555) 111-2222",
    department: "Engineering",
    role: "Mobile Dev Intern",
    status: "active",
    college: "Georgia Tech",
    startDate: "2025-01-10",
    endDate: "2025-06-10",
    tasksAssigned: 23,
    tasksCompleted: 21,
    performanceScore: 87,
    skills: ["React Native", "iOS", "Android", "Flutter"],
    mentor: "Mark Johnson",
  },
  {
    id: "12",
    name: "Zendaya Coleman",
    email: "zendaya.c@company.com",
    phone: "+1 (555) 222-3333",
    department: "Design",
    role: "Motion Design Intern",
    status: "completed",
    college: "CalArts",
    startDate: "2024-08-15",
    endDate: "2025-02-15",
    tasksAssigned: 28,
    tasksCompleted: 27,
    performanceScore: 94,
    skills: ["After Effects", "Cinema 4D", "Animation", "Lottie"],
    mentor: "Chris Anderson",
  },
]

export default function InternsPage() {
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
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-white font-[family-name:var(--font-syne)]">
                Interns
              </h1>
              <p className="text-white/50 mt-1">
                Manage and track all intern profiles and performance.
              </p>
            </div>
            <Link href="/interns/new">
              <ShimmerButton variant="primary" size="md">
                <Plus className="w-4 h-4" />
                Add Intern
              </ShimmerButton>
            </Link>
          </motion.div>

          {/* Table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_SNAPPY, delay: 0.1 }}
          >
            <InternTable interns={mockInterns} />
          </motion.div>
        </div>
      </main>
    </>
  )
}
