'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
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
const EASE_IN = [0.7, 0, 0.84, 0] as const

const letter: Variants = {
  hidden: { y: '110%', opacity: 1, filter: 'blur(0px)' },
  shown: (i: number) => ({
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: EASE, delay: i * 0.028 },
  }),
  gone: (i: number) => ({
    y: '-70%',
    opacity: 0,
    filter: 'blur(10px)',
    transition: { duration: 0.45, ease: EASE_IN, delay: i * 0.018 },
  }),
}

const reducedLetter: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.3 } },
  gone: { opacity: 0, transition: { duration: 0.3 } },
}

const urdu: Variants = {
  hidden: {
    clipPath: 'inset(-30% 0% -30% 100%)',
    opacity: 0,
    filter: 'blur(8px)',
    transition: { duration: 0.45, ease: EASE_IN },
  },
  shown: {
    clipPath: 'inset(-30% 0% -30% 0%)',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 1, ease: EASE, delay: 0.38 },
  },
}

const reducedUrdu: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.3 } },
  shown: { opacity: 1, transition: { duration: 0.3, delay: 0.3 } },
}

type Phase = 'draw' | 'name' | 'done'

export function Hero() {
  const { setIntroPlaying } = useChrome()
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('draw')
  const [lang, setLang] = useState<'en' | 'ur'>('en')
  const lastTap = useRef(0)

  useEffect(() => {
    if (reduce) {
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
  }, [reduce, setIntroPlaying])

  const showName = phase !== 'draw'
  const done = phase === 'done'

  const toggleLang = () => {
    if (!done) return
    setLang((l) => (l === 'en' ? 'ur' : 'en'))
  }
  const handleTouchEnd = () => {
    const now = Date.now()
    if (now - lastTap.current < 300) toggleLang()
    lastTap.current = now
  }

  const fadeIn = (delay = 0) => ({
    initial: { opacity: 0, y: 10 },
    animate: done ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    transition: { duration: 0.7, ease: EASE, delay },
  })

  return (
    <section className="flex min-h-dvh flex-col justify-end pb-10 pt-28 md:pb-14">
      <div className="mx-auto w-full max-w-6xl px-6">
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

        <h1
          onDoubleClick={toggleLang}
          onTouchEnd={handleTouchEnd}
          className="mt-8 grid cursor-default select-none font-medium tracking-tighter text-foreground"
        >
          <span
            aria-hidden={lang !== 'en'}
            className="block text-[clamp(3.5rem,13.5vw,11.5rem)] leading-[0.88] [grid-area:1/1]"
          >
            {NAME_WORDS.map((word, w) => (
              <span key={word} className="block overflow-hidden pb-[0.06em]">
                {word.split('').map((char, c) => (
                  <motion.span
                    key={c}
                    className="inline-block"
                    custom={LETTER_OFFSET[w] + c}
                    variants={reduce ? reducedLetter : letter}
                    initial={reduce ? 'shown' : 'hidden'}
                    animate={!showName ? 'hidden' : lang === 'en' ? 'shown' : 'gone'}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </span>

          <motion.span
            lang="ur"
            dir="rtl"
            aria-hidden={lang !== 'ur'}
            className="block self-center whitespace-nowrap text-right text-[clamp(3rem,11vw,9rem)] leading-[1.35] tracking-normal [grid-area:1/1]"
            style={{ fontFamily: 'var(--font-urdu), serif' }}
            initial={false}
            animate={lang === 'ur' ? 'shown' : 'hidden'}
            variants={reduce ? reducedUrdu : urdu}
          >
            شاہریار افضال
          </motion.span>
        </h1>
      </div>

      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="mt-10 h-16 w-full text-foreground md:h-24"
      >
        <motion.path
          d={ECG_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: DRAW_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>

      <div className="mx-auto mt-10 flex w-full max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between">
        <motion.p
          {...fadeIn(0.08)}
          className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground"
        >
          Waterloo Biomedical Engineering student building full-stack apps, AI systems, and
          automation for high-stakes, real-world problems.
        </motion.p>

        <motion.div {...fadeIn(0.16)} className="flex items-center gap-6">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
          >
            View selected work
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
          >
            Get in touch
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
