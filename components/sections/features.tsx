"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Users, BarChart3, Zap, Shield, Clock, Globe } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"
import { SPRING_SNAPPY, STAGGER_CHILDREN } from "@/lib/animation-config"

const features = [
  {
    icon: Users,
    title: "Intern Management",
    description: "Track intern progress, assignments, and milestones with an intuitive dashboard.",
    color: "cyprus",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Real-time insights and metrics to measure intern performance and team productivity.",
    color: "terracotta",
  },
  {
    icon: Zap,
    title: "Automated Workflows",
    description: "Streamline onboarding, evaluations, and reporting with smart automation.",
    color: "olive",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption and compliance standards to protect sensitive data.",
    color: "gold",
  },
  {
    icon: Clock,
    title: "Time Tracking",
    description: "Monitor work hours, project allocation, and deadline adherence effortlessly.",
    color: "sage",
  },
  {
    icon: Globe,
    title: "Global Teams",
    description: "Support for distributed teams with timezone management and localization.",
    color: "cyprus",
  },
]

export function Features() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="relative py-32 overflow-hidden bg-sand">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[120px] opacity-5"
          style={{
            background: "linear-gradient(180deg, #004643, #006B66)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={SPRING_SNAPPY}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-sm font-medium text-cyprus uppercase tracking-wider mb-4"
          >
            Features
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-cyprus mb-6 font-[family-name:var(--font-syne)] text-balance">
            Everything you need to
            <br />
            <span className="bg-gradient-to-r from-cyprus to-terracotta bg-clip-text text-transparent">manage your interns</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-cyprus/60 leading-relaxed">
            A comprehensive suite of tools designed for modern HR teams and engineering managers.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={STAGGER_CHILDREN}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ ...SPRING_SNAPPY, delay: index * 0.1 }}
              >
                <GlassCard
                  className="h-full p-8 group cursor-default"
                >
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="inline-flex p-3 rounded-xl bg-cyprus/5 mb-6"
                  >
                    <Icon className="w-6 h-6 text-cyprus" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-cyprus mb-3 font-[family-name:var(--font-syne)]">
                    {feature.title}
                  </h3>
                  <p className="text-cyprus/60 leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
