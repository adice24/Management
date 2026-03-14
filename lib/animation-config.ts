// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRAMER MOTION ANIMATION CONSTANTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Spring configurations
export const SPRING_GENTLE = { type: "spring" as const, stiffness: 120, damping: 20 }
export const SPRING_SNAPPY = { type: "spring" as const, stiffness: 300, damping: 30 }
export const SPRING_BOUNCY = { type: "spring" as const, stiffness: 400, damping: 17 }

// Fade animations
export const FADE_UP = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

export const FADE_IN = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export const FADE_SCALE = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
}

// Stagger configurations
export const STAGGER_CHILDREN = {
  animate: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
}

export const STAGGER_FAST = {
  animate: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.05,
    },
  },
}

// Page transition variants
export const PAGE_VARIANTS = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  },
  exit: { 
    opacity: 0, 
    y: -10,
    transition: { duration: 0.2 }
  },
}

// Card hover effects
export const CARD_HOVER = {
  rest: { y: 0, scale: 1, boxShadow: "0 0 0 rgba(99, 102, 241, 0)" },
  hover: { 
    y: -8, 
    scale: 1.02,
    boxShadow: "0 0 40px rgba(99, 102, 241, 0.35), 0 0 80px rgba(99, 102, 241, 0.15)",
    transition: SPRING_SNAPPY
  },
}

// Button animations
export const BUTTON_TAP = { scale: 0.97 }
export const BUTTON_HOVER = { scale: 1.04 }

// Slide animations
export const SLIDE_IN_RIGHT = {
  initial: { x: "100%", opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: "100%", opacity: 0 },
}

export const SLIDE_IN_LEFT = {
  initial: { x: -50, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -50, opacity: 0 },
}

export const SLIDE_DOWN = {
  initial: { y: -20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -20, opacity: 0 },
}

// Modal/overlay animations
export const OVERLAY_VARIANTS = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export const MODAL_VARIANTS = {
  initial: { opacity: 0, scale: 0.94, y: 20 },
  animate: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 }
  },
  exit: { 
    opacity: 0, 
    scale: 0.94,
    transition: { duration: 0.15 }
  },
}

// List item stagger
export const LIST_ITEM = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

// Table row animations
export const TABLE_ROW = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

// Split text word reveal
export const WORD_REVEAL = {
  initial: { y: "110%", opacity: 0 },
  animate: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  },
}

// Number counter easing
export const easeOutExpo = (t: number): number => {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}
