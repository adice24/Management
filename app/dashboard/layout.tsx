"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/navbar"
import { CommandPalette } from "@/components/ui/command-palette"
import { CustomCursor } from "@/components/ui/custom-cursor"
import { ScrollProgress } from "@/components/ui/scroll-progress"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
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
      <main className="pt-16 min-h-screen">{children}</main>
    </>
  )
}
