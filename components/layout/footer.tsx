"use client"

import Link from "next/link"
import { motion } from "framer-motion"

const footerLinks = {
  Product: [
    { label: "Features", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Integrations", href: "#" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press Kit", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Status", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Cookies", href: "#" },
    { label: "Licenses", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="relative border-t border-cyprus/10 bg-cyprus">
      {/* Gradient border effect */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sand/30 to-transparent" />
      
      {/* Grid pattern background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(240, 237, 229, 0.15) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          maskImage: "linear-gradient(to bottom, transparent, black 30%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top section */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
          {/* Logo & tagline */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-8 h-8">
                <svg viewBox="0 0 32 32" className="w-full h-full">
                  <path
                    d="M16 2 L30 16 L16 30 L2 16 Z"
                    fill="none"
                    stroke="#F0EDE5"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight text-sand font-[family-name:var(--font-syne)]">
                InternOS
              </span>
            </Link>
            <p className="text-sm text-sand/60 max-w-xs leading-relaxed">
              The all-in-one platform for tracking intern data, performance, and growth. Built for modern HR teams.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-sand/90 mb-4 uppercase tracking-wider">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                      <Link
                        href={link.href}
                        className="text-sm text-sand/50 hover:text-sand transition-colors"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom strip */}
        <div className="pt-8 border-t border-sand/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-sand/50">
            2026 InternOS. Crafted with precision.
          </p>
          <p className="text-xs font-mono text-sand/30">
            v1.0.0
          </p>
        </div>
      </div>
    </footer>
  )
}
