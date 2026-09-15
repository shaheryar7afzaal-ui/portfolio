'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useShell } from '@/components/site-shell'
import { SignatureMark } from '@/components/signature-mark'

const EASE = [0.16, 1, 0.3, 1] as const

const item = {
  hide: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export function Hero() {
  const { heroSignatureVisible, sidebar } = useShell()

  // Squeeze the name away from whichever edge sidebar is open: slide across and
  // compress horizontally (scaleX) while staying large. GPU transforms only.
  const squeeze =
    sidebar === 'left'
      ? { x: 140, scaleX: 0.82 }
      : sidebar === 'right'
        ? { x: -140, scaleX: 0.82 }
        : { x: 0, scaleX: 1 }

  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col items-center justify-center gap-8 px-6 text-center"
    >
      <motion.p
        variants={item}
        initial="hide"
        animate={heroSignatureVisible ? 'show' : 'hide'}
        transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
        className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground"
      >
        Biomedical &times; Software Engineer
      </motion.p>

      {heroSignatureVisible && (
        <motion.div
          layoutId="signature"
          transition={{ layout: { duration: 0.8, ease: EASE } }}
          className="flex items-center justify-center"
        >
          <motion.div
            animate={squeeze}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            style={{ transformOrigin: 'center', willChange: 'transform' }}
          >
            <SignatureMark className="block text-6xl text-foreground sm:text-7xl md:text-8xl lg:text-[8.5rem]" />
          </motion.div>
        </motion.div>
      )}

      <motion.p
        variants={item}
        initial="hide"
        animate={heroSignatureVisible ? 'show' : 'hide'}
        transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
        className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
      >
        A Waterloo Biomedical Engineering student building full-stack apps, AI systems, and
        automation for high-stakes, real-world problems.
      </motion.p>

      <motion.div
        variants={item}
        initial="hide"
        animate={heroSignatureVisible ? 'show' : 'hide'}
        transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
        className="flex items-center gap-6"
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

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: heroSignatureVisible ? 1 : 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-muted-foreground/60 to-transparent" aria-hidden="true" />
      </motion.div>
    </section>
  )
}
