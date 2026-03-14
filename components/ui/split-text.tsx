"use client"

import { useEffect, useRef } from "react"
import { motion, useInView, useAnimation, type Variants } from "framer-motion"
import { cn } from "@/lib/utils"

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  duration?: number
  splitType?: "chars" | "words"
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span"
  animateOnce?: boolean
}

export function SplitText({
  text,
  className,
  delay = 0.03,
  duration = 0.5,
  splitType = "chars",
  tag: Tag = "p",
  animateOnce = true,
}: SplitTextProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: animateOnce, margin: "-50px" })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [isInView, controls])

  const items = splitType === "chars" ? text.split("") : text.split(" ")

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: delay,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
      rotateX: -90,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      className={cn("flex flex-wrap justify-center", className)}
      style={{ perspective: "1000px" }}
    >
      {items.map((item, index) => (
        <motion.span
          key={index}
          variants={itemVariants}
          className="inline-block origin-top"
          style={{ transformStyle: "preserve-3d" }}
        >
          <Tag className="inline-block">
            {item === " " ? "\u00A0" : item}
            {splitType === "words" && index < items.length - 1 && "\u00A0"}
          </Tag>
        </motion.span>
      ))}
    </motion.div>
  )
}
