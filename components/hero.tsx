'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.04])

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-16 text-center"
    >
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground"
      >
        Biomedical &times; Software Engineer
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
        className="mt-6 max-w-4xl text-balance text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl lg:text-8xl"
      >
        Software where engineering meets{' '}
        <span className="text-muted-foreground">the human body.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.16 }}
        className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
      >
        {
          "I'm Shaheryar Afzaal, a Waterloo Biomedical Engineering student who ships full-stack apps, AI systems, and automation for high-stakes, real-world problems."
        }
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.24 }}
        className="mt-9 flex items-center gap-6"
      >
        <a
          href="#work"
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:scale-[1.03]"
        >
          View selected work
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
        <a
          href="#contact"
          className="text-sm font-medium text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Get in touch
        </a>
      </motion.div>

      {/* Floating visual anchor */}
      <motion.div
        style={{ y, scale }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.3 }}
        className="mt-16 w-full max-w-4xl"
      >
        <div className="relative overflow-hidden rounded-2xl border border-border shadow-2xl shadow-black/40">
          <div className="flex items-center gap-1.5 border-b border-border bg-card px-4 py-3">
            <span className="size-2.5 rounded-full bg-muted-foreground/30" aria-hidden="true" />
            <span className="size-2.5 rounded-full bg-muted-foreground/30" aria-hidden="true" />
            <span className="size-2.5 rounded-full bg-muted-foreground/30" aria-hidden="true" />
          </div>
          <Image
            src="/projects/trading.png"
            alt="A dark-mode stock trading dashboard interface with a portfolio value chart and live ticker prices"
            width={1600}
            height={1000}
            priority
            className="h-auto w-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
