'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useChrome } from '@/components/site-chrome'

const EASE = [0.16, 1, 0.3, 1] as const
const DRAW_MS = 1600
const NAME_MS = 900

const BASELINE = 60
const beat = (c: number) =>
  [
    `L ${c - 46} ${BASELINE}`,
    `Q ${c - 38} ${BASELINE - 10} ${c - 30} ${BASELINE}`,
    `L ${c - 14} ${BASELINE}`,
    `L ${c - 10} ${BASELINE + 6}`,
    `L ${c - 4} 6`,
    `L ${c + 3} 88`,
    `L ${c + 9} ${BASELINE}`,
    `L ${c + 24} ${BASELINE}`,
    `Q ${c + 38} ${BASELINE - 14} ${c + 52} ${BASELINE}`,
  ].join(' ')
const ECG_PATH = `M 0 ${BASELINE} ${[170, 520, 850].map(beat).join(' ')} L 1000 ${BASELINE}`

const NAME_WORDS = ['Shaheryar', 'Afzaal']
const LETTER_OFFSET = [0, NAME_WORDS[0].length]

const letter: Variants = {
  hidden: { y: '110%' },
  shown: (i: number) => ({
    y: '0%',
    transition: { duration: 0.85, ease: EASE, delay: i * 0.028 },
  }),
}

const reducedLetter: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.3 } },
}

type Phase = 'draw' | 'name' | 'done'

// Client-only flag (only ever set inside an effect) so the intro plays on the
// first visit and returning to Home via the nav shows the finished hero.
let introPlayed = false

export function Hero() {
  const { setIntroPlaying } = useChrome()
  const reduce = useReducedMotion()
  const [skip] = useState(() => introPlayed)
  const [phase, setPhase] = useState<Phase>(skip ? 'done' : 'draw')
  const still = skip || reduce

  useEffect(() => {
    introPlayed = true
    if (still) {
      setPhase('done')
      return
    }
    setIntroPlaying(true)
    const toName = setTimeout(() => setPhase('name'), DRAW_MS)
    const toDone = setTimeout(() => {
      setPhase('done')
      setIntroPlaying(false)
    }, DRAW_MS + NAME_MS)
    return () => {
      clearTimeout(toName)
      clearTimeout(toDone)
      setIntroPlaying(false)
    }
  }, [still, setIntroPlaying])

  const showName = phase !== 'draw'
  const done = phase === 'done'

  const fadeIn = (delay = 0) => ({
    initial: skip ? false : { opacity: 0, y: 10 },
    animate: done ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    transition: { duration: 0.7, ease: EASE, delay },
  })

  return (
    <section className="flex min-h-dvh flex-col justify-end pb-10 pt-24 md:pb-12">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-16">
        <motion.div
          {...fadeIn(0)}
          className="flex items-center justify-between gap-6 text-sm text-muted-foreground"
        >
          <span>{'Biomedical × Software Engineer'}</span>
          <span className="flex items-center gap-2.5">
            <motion.span
              aria-hidden="true"
              className="inline-block size-2 rounded-full bg-foreground"
              animate={reduce ? undefined : { scale: [1, 1.45, 1, 1.3, 1] }}
              transition={{
                duration: 1.15,
                times: [0, 0.1, 0.22, 0.32, 1],
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
            <span className="hidden sm:inline">Open to co-op &amp; new-grad roles</span>
            <span className="sm:hidden">Open to roles</span>
          </span>
        </motion.div>

        <h1 className="mt-8 font-serif font-normal tracking-tight text-foreground">
          <span className="block text-[clamp(3.5rem,min(22vw,28vh),15rem)] leading-[0.88]">
            {NAME_WORDS.map((word, w) => (
              <span
                key={word}
                className="block overflow-hidden pb-[0.06em]"
              >
                {word.split('').map((char, c) => (
                  <motion.span
                    key={c}
                    className="inline-block"
                    custom={LETTER_OFFSET[w] + c}
                    variants={reduce ? reducedLetter : letter}
                    initial={still ? 'shown' : 'hidden'}
                    animate={showName ? 'shown' : 'hidden'}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </span>
        </h1>
      </div>

      {/* Clip-path reveal instead of pathLength: with a stretched viewBox and
          non-scaling-stroke, dash-based drawing stops short on wide windows. */}
      <motion.svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="mt-8 h-14 w-full text-foreground md:h-20"
        initial={still ? false : { clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: DRAW_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
      >
        <path
          d={ECG_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>

      <div className="mx-auto mt-8 flex w-full max-w-[1920px] flex-col gap-8 px-6 md:px-10 lg:px-16 md:flex-row md:items-end md:justify-between">
        <motion.p
          {...fadeIn(0.08)}
          className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground"
        >
          Waterloo Biomedical Engineering student building full-stack apps, AI systems, and
          automation for high-stakes, real-world problems.
        </motion.p>

        <motion.div {...fadeIn(0.16)} className="flex items-center gap-6">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
          >
            View projects
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#about"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
          >
            About me
            <ArrowDown className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
