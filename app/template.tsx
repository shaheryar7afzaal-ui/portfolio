'use client'

import { motion, useReducedMotion } from 'framer-motion'

// Re-mounts on every navigation. Kept short and subtle so it reads as one
// clean settle rather than competing with each section's own reveal.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
