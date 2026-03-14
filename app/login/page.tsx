"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Mail, Lock, Eye, EyeOff, Check, Loader2, ArrowRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { SplitText } from "@/components/ui/split-text"
import { BlurText } from "@/components/ui/blur-text"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { AnimatedInput } from "@/components/ui/animated-input"

// Floating particle component
function FloatingParticle({ delay, duration, x, y }: { delay: number; duration: number; x: number; y: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-sand/40"
      initial={{ opacity: 0, x, y }}
      animate={{
        opacity: [0, 1, 1, 0],
        x: [x, x + Math.random() * 100 - 50],
        y: [y, y - 200],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 2,
        ease: "easeOut",
      }}
    />
  )
}

// Animated orb background
function AnimatedOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(0, 70, 67, 0.3) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(0, 100, 97, 0.4) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, -30, 0],
          y: [0, -50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}

// 3D Tilt card wrapper
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { stiffness: 300, damping: 30 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), springConfig)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), springConfig)

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Animated checkbox
function AnimatedCheckbox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onChange}
      className={cn(
        "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors",
        checked ? "bg-cyprus border-cyprus" : "bg-transparent border-cyprus/30 hover:border-cyprus/50"
      )}
      whileTap={{ scale: 0.9 }}
    >
      <AnimatePresence>
        {checked && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            <Check className="w-4 h-4 text-sand" strokeWidth={3} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

// Ripple effect button
function RippleButton({
  children,
  className,
  disabled,
  isLoading,
  isSuccess,
  type = "button",
}: {
  children: React.ReactNode
  className?: string
  disabled?: boolean
  isLoading?: boolean
  isSuccess?: boolean
  type?: "button" | "submit"
}) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setRipples((prev) => [...prev, { x, y, id: Date.now() }])
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={cn("relative overflow-hidden", className)}
    >
      {/* Ripple effects */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ width: 0, height: 0, opacity: 0.5 }}
            animate={{ width: 500, height: 500, opacity: 0 }}
            exit={{ opacity: 0 }}
            onAnimationComplete={() =>
              setRipples((prev) => prev.filter((r) => r.id !== ripple.id))
            }
            style={{
              position: "absolute",
              left: ripple.x,
              top: ripple.y,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              backgroundColor: "rgba(240, 237, 229, 0.3)",
              pointerEvents: "none",
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>

      {/* Shimmer effect */}
      <span className="absolute inset-0 overflow-hidden">
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-sand/20 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]" />
      </span>

      {/* Content */}
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="flex items-center justify-center gap-2 relative z-10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.1 }}
            >
              <Check className="w-5 h-5" />
            </motion.div>
            Welcome back!
          </motion.span>
        ) : isLoading ? (
          <motion.span
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center relative z-10"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 className="w-5 h-5" />
            </motion.div>
          </motion.span>
        ) : (
          <motion.span
            key="default"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative z-10"
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const formRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Spotlight effect following cursor
  const handleMouseMove = (e: React.MouseEvent) => {
    if (formRef.current) {
      const rect = formRef.current.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
  }

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {}
    if (!email) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email"
    }
    if (!password) {
      newErrors.password = "Password is required"
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setIsSuccess(true)

    setTimeout(() => {
      router.push("/dashboard")
    }, 1200)
  }

  // Generate particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 2,
    x: Math.random() * 100,
    y: 300 + Math.random() * 200,
  }))

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Visual/Brand Side */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-cyprus via-cyprus-light to-cyprus">
        <AnimatedOrbs />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(240, 237, 229, 1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(240, 237, 229, 1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Floating particles */}
        {mounted && particles.map((p) => (
          <FloatingParticle key={p.id} {...p} />
        ))}

        {/* Large rotating circle */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-sand/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-sand/10"
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 py-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-16"
          >
            <motion.div
              className="relative w-12 h-12"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg viewBox="0 0 32 32" className="w-full h-full">
                <motion.path
                  d="M16 2 L30 16 L16 30 L2 16 Z"
                  fill="none"
                  stroke="#F0EDE5"
                  strokeWidth="2"
                  initial={{ strokeDasharray: 100, strokeDashoffset: 100 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <motion.circle
                  cx="16"
                  cy="16"
                  r="4"
                  fill="#F0EDE5"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, duration: 0.3 }}
                />
              </svg>
            </motion.div>
            <span className="text-2xl font-bold text-sand font-[family-name:var(--font-syne)]">
              InternOS
            </span>
          </motion.div>

          {/* Main heading with split text animation */}
          <div className="mb-8">
            <SplitText
              text="Welcome"
              className="text-6xl font-bold text-sand font-[family-name:var(--font-syne)] justify-start"
              splitType="chars"
              delay={0.05}
              duration={0.5}
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <BlurText
                text="to your workspace"
                className="text-2xl text-sand/70 mt-4 justify-start"
                delay={0.05}
              />
            </motion.div>
          </div>

          {/* Feature highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="space-y-4 mb-16"
          >
            {[
              "Track intern progress in real-time",
              "Automated performance analytics",
              "Seamless team collaboration",
            ].map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 + i * 0.15 }}
                className="flex items-center gap-3 text-sand/80"
              >
                <motion.div
                  className="w-6 h-6 rounded-full bg-sand/10 flex items-center justify-center"
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(240, 237, 229, 0.2)" }}
                >
                  <Check className="w-3 h-3 text-sand" />
                </motion.div>
                <span className="text-sm">{feature}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats cards with tilt effect */}
          <div className="flex gap-4">
            <TiltCard>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 }}
                className="rounded-2xl p-5 bg-sand/10 backdrop-blur-sm border border-sand/10"
              >
                <div className="text-3xl font-bold text-sand font-[family-name:var(--font-syne)]">47</div>
                <div className="text-sm text-sand/60">Active interns</div>
              </motion.div>
            </TiltCard>
            <TiltCard>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 }}
                className="rounded-2xl p-5 bg-sand/10 backdrop-blur-sm border border-sand/10"
              >
                <div className="text-3xl font-bold text-sand font-[family-name:var(--font-syne)]">96%</div>
                <div className="text-sm text-sand/60">Satisfaction</div>
              </motion.div>
            </TiltCard>
          </div>

          {/* Trusted by */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
            className="mt-auto pt-16"
          >
            <p className="text-xs text-sand/40 uppercase tracking-wider mb-4">
              Trusted by forward-thinking teams
            </p>
            <div className="flex gap-8">
              {["Vercel", "Linear", "Stripe", "Figma"].map((company, i) => (
                <motion.span
                  key={company}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.6, y: 0 }}
                  transition={{ delay: 2.4 + i * 0.1 }}
                  whileHover={{ opacity: 1 }}
                  className="text-sm font-medium text-sand cursor-default"
                >
                  {company}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Panel - Form Side */}
      <div
        ref={formRef}
        onMouseMove={handleMouseMove}
        className="flex-1 flex items-center justify-center p-8 lg:p-16 bg-sand relative overflow-hidden"
      >
        {/* Spotlight effect */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 70, 67, 0.06), transparent 40%)`,
          }}
        />

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyprus/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyprus/5 to-transparent rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md"
        >
          {/* Mobile logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center mb-8 lg:hidden"
          >
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <svg viewBox="0 0 32 32" className="w-full h-full">
                  <path d="M16 2 L30 16 L16 30 L2 16 Z" fill="none" stroke="#004643" strokeWidth="2" />
                  <circle cx="16" cy="16" r="4" fill="#004643" />
                </svg>
              </div>
              <span className="text-xl font-bold text-cyprus font-[family-name:var(--font-syne)]">InternOS</span>
            </Link>
          </motion.div>

          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyprus/5 text-cyprus/70 text-sm mb-4"
            >
              <Sparkles className="w-4 h-4" />
              <span>Premium Dashboard Access</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl font-bold text-cyprus mb-3 font-[family-name:var(--font-syne)]"
            >
              Sign in
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-cyprus/60"
            >
              Enter your credentials to continue
            </motion.p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <AnimatedInput
                type="email"
                icon={Mail}
                label="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors({ ...errors, email: undefined })
                }}
                error={errors.email}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="relative"
            >
              <AnimatedInput
                type={showPassword ? "text" : "password"}
                icon={Lock}
                label="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (errors.password) setErrors({ ...errors, password: undefined })
                }}
                error={errors.password}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-5 text-cyprus/40 hover:text-cyprus/60 transition-colors z-10"
              >
                <motion.div
                  animate={{ rotate: showPassword ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </motion.div>
              </button>
            </motion.div>

            {/* Remember me & Forgot password */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-between"
            >
              <label className="flex items-center gap-3 cursor-pointer group">
                <AnimatedCheckbox checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} />
                <span className="text-sm text-cyprus/60 group-hover:text-cyprus transition-colors">
                  Remember me
                </span>
              </label>
              <MagneticButton className="text-sm text-cyprus hover:text-cyprus/80 transition-colors">
                Forgot password?
              </MagneticButton>
            </motion.div>

            {/* Submit button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <RippleButton
                type="submit"
                disabled={isLoading || isSuccess}
                isLoading={isLoading}
                isSuccess={isSuccess}
                className={cn(
                  "w-full h-14 rounded-2xl font-semibold text-sand",
                  "bg-gradient-to-r from-cyprus via-cyprus-light to-cyprus bg-[length:200%_100%]",
                  "hover:bg-right transition-all duration-500",
                  "focus:outline-none focus:ring-2 focus:ring-cyprus focus:ring-offset-2 focus:ring-offset-sand",
                  "disabled:opacity-70 disabled:cursor-not-allowed",
                  "flex items-center justify-center gap-2"
                )}
              >
                Sign in
                <ArrowRight className="w-4 h-4" />
              </RippleButton>
            </motion.div>
          </form>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="relative my-8"
          >
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cyprus/10" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 text-sm text-cyprus/40 bg-sand">or continue with</span>
            </div>
          </motion.div>

          {/* OAuth buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { name: "Google", icon: "G" },
              { name: "GitHub", icon: "GH" },
            ].map((provider, i) => (
              <MagneticButton
                key={provider.name}
                strength={0.2}
                className={cn(
                  "h-14 rounded-2xl bg-white/80 backdrop-blur-sm border border-cyprus/10",
                  "flex items-center justify-center gap-2",
                  "text-cyprus/70 hover:text-cyprus hover:border-cyprus/20 hover:bg-white transition-all"
                )}
              >
                <motion.span
                  className="font-bold text-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 + i * 0.1 }}
                >
                  {provider.icon}
                </motion.span>
                <span>{provider.name}</span>
              </MagneticButton>
            ))}
          </motion.div>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-10 text-center text-sm text-cyprus/50"
          >
            {"Don't have an account?"}{" "}
            <MagneticButton className="text-cyprus hover:underline font-medium">
              Contact admin
            </MagneticButton>
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}
