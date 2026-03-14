"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  
  const springConfig = { stiffness: 500, damping: 28 }
  const ringSpringConfig = { stiffness: 150, damping: 15 }

  const dotX = useSpring(cursorX, springConfig)
  const dotY = useSpring(cursorY, springConfig)
  const ringX = useSpring(cursorX, ringSpringConfig)
  const ringY = useSpring(cursorY, ringSpringConfig)

  useEffect(() => {
    // Detect touch device
    const checkTouchDevice = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0)
    }
    checkTouchDevice()

    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) {
      setIsTouchDevice(true)
      return
    }

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)
    }

    const handleMouseEnter = () => setIsVisible(true)
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    // Track hoverable elements
    const handleElementHover = (e: Event) => {
      const target = e.target as HTMLElement
      const isHoverable = target.closest('button, a, input, textarea, select, [role="button"], [data-cursor-hover]')
      setIsHovering(!!isHoverable)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseover', handleElementHover)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseover', handleElementHover)
    }
  }, [cursorX, cursorY])

  // Don't render on touch devices
  if (isTouchDevice) return null

  return (
    <>
      {/* Hide default cursor */}
      <style jsx global>{`
        @media (pointer: fine) {
          * {
            cursor: none !important;
          }
        }
      `}</style>
      
      {/* Cursor dot (center) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
        }}
        animate={{
          scale: isClicking ? 1.5 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        <div 
          className="w-2 h-2 -ml-1 -mt-1 rounded-full bg-white"
          style={{
            boxShadow: "0 0 10px rgba(99, 102, 241, 0.5)"
          }}
        />
      </motion.div>

      {/* Cursor ring (outer) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          scale: isHovering ? 1.8 : isClicking ? 0.8 : 1,
          opacity: isVisible ? (isHovering ? 0.6 : 0.4) : 0,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <div 
          className="w-8 h-8 -ml-4 -mt-4 rounded-full border border-white/50"
          style={{
            background: isHovering 
              ? "radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%)" 
              : "transparent",
          }}
        />
      </motion.div>
    </>
  )
}
