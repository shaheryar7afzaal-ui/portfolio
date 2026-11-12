'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const START = 0.04
const END = 0.82
const TILT_DEG = 7
// Horizontal offset of the card's tilted edge between its centre and its top/bottom,
// so the wipe line follows the card's angle instead of a hard vertical cut.
const SLANT = `${(50 * Math.tan((TILT_DEG * Math.PI) / 180)).toFixed(2)}dvh`
const SPADE = '\u2660\uFE0E'

export function CardSwipe({ children, revealed }: { children: ReactNode; revealed: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  // The server can't know the user's motion preference, so the first client render must match
  // the server output. Reduced-motion styles only apply after mount; the DOM structure never changes.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const reduce = mounted && prefersReduced === true

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const edge = useTransform(scrollYProgress, [START, END], [-30, 130])
  const x = useTransform(edge, (e) => `${e}vw`)
  const clipPath = useTransform(
    edge,
    (e) =>
      `polygon(calc(${e}vw + ${SLANT}) 0, 100% 0, 100% 100%, calc(${e}vw - ${SLANT}) 100%)`,
  )
  const y = useTransform(scrollYProgress, [START, (START + END) / 2, END], ['3dvh', '-2dvh', '3dvh'])
  const rotate = useTransform(scrollYProgress, [START, END], [TILT_DEG - 3, TILT_DEG + 3])
  const fade = useTransform(scrollYProgress, [START, END], [1, 0])
  const fadePointer = useTransform(fade, (o) => (o < 0.05 ? 'none' : 'auto'))

  return (
    <>
      <div ref={ref} className="pointer-events-none relative z-10 h-[200dvh]">
        <div className="sticky top-0 h-dvh overflow-hidden">
          <motion.div
            style={
              reduce
                ? { opacity: fade, pointerEvents: fadePointer }
                : { clipPath }
            }
            className="pointer-events-auto h-full bg-background [&>section]:h-full [&>section]:min-h-0"
          >
            {children}
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ x, display: reduce ? 'none' : undefined }}
            className="pointer-events-none absolute left-0 top-1/2"
          >
            <motion.div
              style={{ y, rotate }}
              className="relative flex aspect-[5/7] h-[74dvh] -translate-x-1/2 -translate-y-1/2 flex-col justify-between rounded-2xl border border-border bg-foreground p-5 text-background shadow-2xl"
            >
              <span className="flex flex-col items-start font-medium leading-none">
                <span className="text-3xl">A</span>
                <span className="mt-1 text-2xl">{SPADE}</span>
              </span>
              <span className="self-center text-[18dvh] leading-none">{SPADE}</span>
              <span className="flex rotate-180 flex-col items-start font-medium leading-none">
                <span className="text-3xl">A</span>
                <span className="mt-1 text-2xl">{SPADE}</span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <div className="relative z-0 -mt-[100dvh]">{revealed}</div>
    </>
  )
}
