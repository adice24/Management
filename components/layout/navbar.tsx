"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { 
  Search, 
  Bell, 
  Menu, 
  X, 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  FileText,
  Settings,
  LogOut,
  User,
  Command
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Interns", href: "/interns", icon: Users },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Reports", href: "/reports", icon: FileText },
]

interface NavbarProps {
  onCommandPaletteOpen?: () => void
  variant?: "light" | "dark"
}

export function Navbar({ onCommandPaletteOpen, variant = "light" }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isLanding = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Keyboard shortcut for command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        onCommandPaletteOpen?.()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onCommandPaletteOpen])

  // Determine if we're on a dark background (landing hero)
  const isDarkBg = isLanding && !isScrolled

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-[1000] transition-all duration-400",
          isScrolled
            ? "bg-sand/95 backdrop-blur-xl border-b border-cyprus/10 shadow-sm"
            : isDarkBg
            ? "bg-transparent"
            : "bg-sand/80 backdrop-blur-lg"
        )}
        style={{
          transitionTimingFunction: "var(--spring)",
        }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              className="relative w-8 h-8"
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
            >
              <svg viewBox="0 0 32 32" className="w-full h-full">
                <motion.path
                  d="M16 2 L30 16 L16 30 L2 16 Z"
                  fill="none"
                  stroke={isDarkBg ? "#F0EDE5" : "#004643"}
                  strokeWidth="2"
                  initial={{ strokeDasharray: 100, strokeDashoffset: 100 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </svg>
            </motion.div>
            <span className={cn(
              "text-lg font-bold tracking-tight font-[family-name:var(--font-syne)]",
              isDarkBg ? "text-sand" : "text-cyprus"
            )}>
              InternOS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors rounded-lg",
                    isActive
                      ? isDarkBg ? "text-sand" : "text-cyprus"
                      : isDarkBg 
                        ? "text-sand/70 hover:text-sand" 
                        : "text-cyprus/60 hover:text-cyprus"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className={cn(
                        "absolute inset-0 rounded-lg",
                        isDarkBg ? "bg-sand/10" : "bg-cyprus/5"
                      )}
                      style={{ zIndex: -1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Right section */}
          <div className="flex items-center gap-3">
            {/* Search trigger */}
            <button
              onClick={onCommandPaletteOpen}
              className={cn(
                "hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors",
                isDarkBg
                  ? "bg-sand/10 border border-sand/20 text-sand/70 hover:text-sand hover:bg-sand/15"
                  : "bg-cyprus/5 border border-cyprus/10 text-cyprus/60 hover:text-cyprus hover:bg-cyprus/10"
              )}
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline text-sm">Search...</span>
              <kbd className={cn(
                "hidden lg:flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-mono",
                isDarkBg ? "bg-sand/10" : "bg-cyprus/5"
              )}>
                <Command className="w-3 h-3" />K
              </kbd>
            </button>

            {/* Notifications */}
            <button className={cn(
              "relative p-2 rounded-lg transition-colors",
              isDarkBg ? "hover:bg-sand/10" : "hover:bg-cyprus/5"
            )}>
              <Bell className={cn(
                "w-5 h-5",
                isDarkBg ? "text-sand/70 hover:text-sand" : "text-cyprus/60 hover:text-cyprus"
              )} />
              <motion.span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-terracotta"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </button>

            {/* Avatar dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative w-9 h-9 rounded-full bg-gradient-to-br from-cyprus to-cyprus-light p-0.5">
                  <div className="w-full h-full rounded-full bg-sand flex items-center justify-center">
                    <span className="text-sm font-medium text-cyprus">JD</span>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 mt-2 bg-white border-cyprus/10 shadow-elevated"
                sideOffset={8}
              >
                <div className="px-3 py-2 border-b border-cyprus/5">
                  <p className="text-sm font-medium text-cyprus">John Doe</p>
                  <p className="text-xs text-cyprus/50">admin@internos.app</p>
                </div>
                <DropdownMenuItem className="flex items-center gap-2 text-cyprus/70 hover:text-cyprus focus:text-cyprus cursor-pointer">
                  <User className="w-4 h-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-2 text-cyprus/70 hover:text-cyprus focus:text-cyprus cursor-pointer">
                  <Settings className="w-4 h-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-cyprus/5" />
                <DropdownMenuItem className="flex items-center gap-2 text-coral focus:text-coral cursor-pointer">
                  <LogOut className="w-4 h-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile menu toggle */}
            <button
              className={cn(
                "md:hidden p-2 rounded-lg transition-colors",
                isDarkBg ? "hover:bg-sand/10" : "hover:bg-cyprus/5"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className={cn("w-5 h-5", isDarkBg ? "text-sand" : "text-cyprus")} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className={cn("w-5 h-5", isDarkBg ? "text-sand" : "text-cyprus")} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[999] pt-16 md:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-sand/98 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <nav className="relative p-6">
              {navItems.map((item, index) => {
                const isActive = pathname === item.href
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-4 px-4 py-4 rounded-xl transition-colors",
                        isActive
                          ? "bg-cyprus/5 text-cyprus"
                          : "text-cyprus/60 hover:text-cyprus hover:bg-cyprus/5"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-lg font-medium">{item.label}</span>
                    </Link>
                  </motion.div>
                )
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
