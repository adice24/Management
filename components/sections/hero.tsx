"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Play, ChevronDown } from "lucide-react"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { WORD_REVEAL } from "@/lib/animation-config"
import { cn } from "@/lib/utils"
import Link from "next/link"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Parallax transforms
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -75])
  const subtextY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const decorativeOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const decorativeLeftY = useTransform(scrollYProgress, [0, 1], [0, -200])
  const decorativeRightY = useTransform(scrollYProgress, [0, 1], [0, -150])

  const headlineWords = [
    { text: "Manage", gradient: false, highlight: false },
    { text: "Interns.", gradient: false, highlight: true },
  ]
  
  const headline2Words = [
    { text: "Analyze", gradient: true },
    { text: "Results.", gradient: true },
  ]

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero"
    >
      {/* Decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large gradient orb */}
        <motion.div
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(240, 237, 229, 0.12) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(240, 237, 229, 0.08) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(240, 237, 229, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(240, 237, 229, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating decorative cards */}
      <motion.div
        className="absolute left-[5%] top-[30%] hidden lg:block"
        style={{ 
          y: decorativeLeftY, 
          opacity: decorativeOpacity,
          rotate: -8,
        }}
      >
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-2xl p-5 w-52 bg-sand/95 shadow-elevated border border-cyprus/10"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-cyprus" />
            <span className="text-xs font-mono text-cyprus/60">Live Stats</span>
          </div>
          <div className="text-3xl font-bold text-cyprus font-[family-name:var(--font-syne)]">47</div>
          <div className="text-sm text-cyprus/50">Active Interns</div>
          <div className="mt-3 h-1.5 w-full rounded-full bg-cyprus/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cyprus to-cyprus-light"
              initial={{ width: 0 }}
              animate={{ width: "78%" }}
              transition={{ duration: 2, delay: 1 }}
            />
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute right-[5%] top-[35%] hidden lg:block"
        style={{ 
          y: decorativeRightY, 
          opacity: decorativeOpacity,
          rotate: 6,
        }}
      >
        <motion.div
          animate={{ y: [8, -8, 8] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-2xl p-5 w-52 bg-sand/95 shadow-elevated border border-cyprus/10"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-terracotta" />
            <span className="text-xs font-mono text-cyprus/60">Performance</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-cyprus font-[family-name:var(--font-syne)]">+23%</span>
            <svg className="w-12 h-6" viewBox="0 0 48 24">
              <motion.path
                d="M0 20 Q12 8, 24 14 T48 4"
                fill="none"
                stroke="#004643"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1.5 }}
              />
            </svg>
          </div>
          <div className="text-sm text-cyprus/50">This Quarter</div>
        </motion.div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <div className="relative px-5 py-2.5 rounded-full bg-sand/20 border border-sand/30 backdrop-blur-sm">
            <span className="relative text-sm font-medium text-sand">
              Now in Beta — Built for Modern HR Teams
            </span>
          </div>
        </motion.div>

        {/* Headlines with split text reveal */}
        <motion.div style={{ y: headlineY }} className="mb-6">
          {/* Line 1 */}
          <div className="flex justify-center gap-4 overflow-hidden">
            {headlineWords.map((word, i) => (
              <div key={i} className="overflow-hidden">
                <motion.span
                  className={cn(
                    "inline-block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight font-[family-name:var(--font-syne)]",
                    word.highlight 
                      ? "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.3)]" 
                      : "text-sand/80"
                  )}
                  initial={WORD_REVEAL.initial}
                  animate={WORD_REVEAL.animate}
                  transition={{ ...WORD_REVEAL.animate.transition, delay: 0.4 + i * 0.04 }}
                >
                  {word.text}
                </motion.span>
              </div>
            ))}
          </div>
          
          {/* Line 2 - Gradient */}
          <div className="flex justify-center gap-4 overflow-hidden">
            {headline2Words.map((word, i) => (
              <div key={i} className="overflow-hidden">
                <motion.span
                  className={cn(
                    "inline-block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight font-[family-name:var(--font-syne)]",
                    "bg-gradient-to-r from-sand via-sand-400 to-terracotta bg-clip-text text-transparent"
                  )}
                  initial={WORD_REVEAL.initial}
                  animate={WORD_REVEAL.animate}
                  transition={{ ...WORD_REVEAL.animate.transition, delay: 0.5 + i * 0.04 }}
                >
                  {word.text}
                </motion.span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Subheading */}
        <motion.p
          style={{ y: subtextY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="max-w-xl mx-auto text-lg md:text-xl text-sand/70 leading-relaxed mb-10"
        >
          The all-in-one platform for tracking intern data, performance, and growth.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/dashboard">
            <ShimmerButton variant="primary" size="lg" className="group">
              Start Managing
              <motion.span
                className="inline-block"
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </ShimmerButton>
          </Link>
          
          <ShimmerButton variant="secondary" size="lg" className="group">
            <Play className="w-4 h-4" />
            Watch Demo
          </ShimmerButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-sand/40">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5 text-sand/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
