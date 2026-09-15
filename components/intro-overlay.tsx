'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SignatureMark } from './signature-mark'

const EASE = [0.16, 1, 0.3, 1] as const

// Classic heart-monitor trace: flat baseline, small P bump, sharp QRS spike, T wave.
const ECG_PATH =
  'M0 60 H150 L166 60 L178 50 L192 60 L214 60 L226 60 L236 24 L248 96 L260 38 L272 60 L360 60 L384 50 L408 60 H600'

type Step = 'pulse' | 'ecg' | 'signature'

export function IntroOverlay({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<Step>('pulse')

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStep('ecg'), 1150),
      window.setTimeout(() => setStep('signature'), 2450),
      window.setTimeout(() => onComplete(), 4300),
    ]
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="relative flex h-48 w-full max-w-3xl items-center justify-center">
        <AnimatePresence>
          {step === 'pulse' && (
            <motion.div
              key="pulse"
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span className="relative flex items-center justify-center">
                <motion.span
                  className="absolute size-16 rounded-full border border-foreground/30"
                  animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
                  aria-hidden="true"
                />
                <motion.span
                  className="size-4 rounded-full bg-foreground"
                  animate={{ scale: [1, 1.35, 1, 1.5, 1] }}
                  transition={{
                    duration: 1.1,
                    repeat: Infinity,
                    times: [0, 0.12, 0.24, 0.4, 0.62],
                    ease: 'easeInOut',
                  }}
                  aria-hidden="true"
                />
              </span>
            </motion.div>
          )}

          {step === 'ecg' && (
            <motion.svg
              key="ecg"
              className="absolute w-full max-w-2xl"
              viewBox="0 0 600 120"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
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
                transition={{ duration: 1.15, ease: 'easeInOut' }}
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

      <span className="sr-only">Loading portfolio of Shaheryar Afzaal</span>
    </motion.div>
  )
}
