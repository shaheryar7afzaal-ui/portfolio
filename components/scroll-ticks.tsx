'use client'

import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'

const COUNT = 34
const REACH = 6

function closeness(progress: number, index: number) {
  const distance = Math.abs(progress * (COUNT - 1) - index)
  const t = Math.max(0, 1 - distance / REACH)
  return t * t
}

export function ScrollTicks({ hidden }: { hidden: boolean }) {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 28, mass: 0.4 })

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed right-2 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 transition-opacity duration-700 md:flex lg:right-5 ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {Array.from({ length: COUNT }, (_, i) => (
        <Tick key={i} index={i} progress={progress} />
      ))}
    </div>
  )
}

function Tick({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const width = useTransform(progress, (p) => 6 + 22 * closeness(p, index))
  const opacity = useTransform(progress, (p) => 0.22 + 0.78 * closeness(p, index))
  return <motion.span className="block h-px bg-foreground" style={{ width, opacity }} />
}
