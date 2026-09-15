'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SignatureMark } from './signature-mark'

const EASE = [0.16, 1, 0.3, 1] as const

// Classic heart-monitor trace: flat baseline, small P bump, sharp QRS spike, T wave.
const ECG_PATH =
  'M0 60 H150 L166 60 L178 50 L192 60 L214 60 L226 60 L236 24 L248 96 L260 38 L272 60 L360 60 L384 50 L408 60 H600'

type Step = 'ecg' | 'signature'

/**
 * Plays black screen -> ECG trace -> signature write-on, then calls onComplete.
 * Rendered fresh on every navigation (via app/template.tsx) so it replays each
 * time. Clicking anywhere skips straight to the end.
 */
export function IntroOverlay({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<Step>('ecg')
  const done = useRef(false)

  const finish = () => {
    if (done.current) return
    done.current = true
    onComplete()
  }

  useEffect(() => {
    const timers = [
      // brief black hold, then the ECG draws in
      window.setTimeout(() => setStep('signature'), 1500),
      window.setTimeout(finish, 3200),
    ]
    return () => timers.forEach((t) => window.clearTimeout(t))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      role="presentation"
      onClick={finish}
      className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-background px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: EASE } }}
    >
      <div className="relative flex h-48 w-full max-w-3xl items-center justify-center">
        <AnimatePresence>
          {step === 'ecg' && (
            <motion.svg
              key="ecg"
              className="absolute w-full max-w-2xl"
              viewBox="0 0 600 120"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              aria-hidden="true"
            >
              <motion.path
                d={ECG_PATH}
                stroke="var(--foreground)"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, delay: 0.35, ease: 'easeInOut' }}
              />
            </motion.svg>
          )}
        </AnimatePresence>

        {step === 'signature' && (
          <motion.div
            layoutId="signature"
            className="flex items-center justify-center"
            transition={{ layout: { duration: 0.8, ease: EASE } }}
          >
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <SignatureMark className="block text-6xl text-foreground md:text-8xl lg:text-9xl" />
            </motion.div>
          </motion.div>
        )}
      </div>

      <span className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
        Click to skip
      </span>
      <span className="sr-only">Loading portfolio of Shaheryar Afzaal</span>
    </motion.div>
  )
}
