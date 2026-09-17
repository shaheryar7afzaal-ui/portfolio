'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ParticleName } from '@/components/particle-name'
import { useChrome } from '@/components/site-chrome'

const EASE = [0.16, 1, 0.3, 1] as const

export function ParticleHero() {
  const { setIntroPlaying } = useChrome()
  const [mounted, setMounted] = useState(false)
  const [formed, setFormed] = useState(false)
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduce(reduced)
    setMounted(true)
    // Hide the chrome/nav while the field assembles the name.
    setIntroPlaying(!reduced)
    if (reduced) setFormed(true)
  }, [setIntroPlaying])

  const handleFormed = () => {
    setFormed(true)
    setIntroPlaying(false)
  }

  return (
    <section className="relative min-h-dvh w-full overflow-hidden">
      {/* WebGL particle field that flies in and spells the name */}
      <div className="absolute inset-0">
        {mounted && (
          <Canvas
            camera={{ position: [0, 0, 10], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            dpr={[1, 2]}
          >
            <ParticleName reducedMotion={reduce} onFormed={handleFormed} />
          </Canvas>
        )}
      </div>

      {/* Eyebrow, top-center */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: formed ? 1 : 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="pointer-events-none absolute inset-x-0 top-[18vh] text-center text-xs font-medium uppercase tracking-[0.42em] text-muted-foreground"
      >
        Biomedical &times; Software Engineer
      </motion.p>

      {/* Tagline + calls to action, bottom-center */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[12vh] flex flex-col items-center gap-7 px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={formed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="max-w-md text-pretty text-center text-sm leading-relaxed text-muted-foreground"
        >
          Waterloo Biomedical Engineering student building full-stack apps, AI systems, and
          automation for high-stakes, real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={formed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.24 }}
          className="pointer-events-auto flex items-center gap-6"
        >
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:scale-[1.03]"
          >
            View selected work
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Get in touch
          </Link>
        </motion.div>
      </div>

      <span className="sr-only">Shaheryar Afzaal, Biomedical and Software Engineer</span>
    </section>
  )
}
