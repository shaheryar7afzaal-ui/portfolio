'use client'

import { useRef, useState } from 'react'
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
  const trackRef = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)

  const scrollToPointer = (clientY: number) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const fraction = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height))
    const max = document.documentElement.scrollHeight - window.innerHeight
    window.scrollTo({ top: fraction * max, behavior: 'instant' })
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    scrollToPointer(e.clientY)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) scrollToPointer(e.clientY)
  }

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setDragging(false)
  }

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={`group fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 touch-none select-none flex-col items-end gap-2.5 py-3 pl-6 pr-2 transition-opacity duration-700 md:flex lg:pr-5 ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${hidden ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      {Array.from({ length: COUNT }, (_, i) => (
        <Tick key={i} index={i} progress={progress} active={dragging} />
      ))}
    </div>
  )
}

function Tick({
  index,
  progress,
  active,
}: {
  index: number
  progress: MotionValue<number>
  active: boolean
}) {
  const width = useTransform(progress, (p) => 6 + 22 * closeness(p, index))
  const opacity = useTransform(progress, (p) => 0.22 + 0.78 * closeness(p, index))
  return (
    <motion.span
      className={`block h-px origin-right bg-foreground transition-transform duration-300 group-hover:scale-x-125 ${
        active ? 'scale-x-125' : ''
      }`}
      style={{ width, opacity }}
    />
  )
}
