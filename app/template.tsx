'use client'

import { motion } from 'framer-motion'

// Re-mounts on every navigation, giving each route a calm fade-in. The home
// route runs its own particle-name assembly on top of this.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
