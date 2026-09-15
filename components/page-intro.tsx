'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { IntroOverlay } from './intro-overlay'
import { useChrome } from './site-chrome'

/**
 * Wraps each route (via app/template.tsx, which re-mounts on every navigation)
 * so the ECG -> signature intro replays on load and on every page change, then
 * reveals the page underneath. Skipped entirely for reduced-motion users.
 */
export function PageIntro({ children }: { children: React.ReactNode }) {
  const { setIntroPlaying } = useChrome()
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setPlaying(false)
      setIntroPlaying(false)
      return
    }
    setPlaying(true)
    setIntroPlaying(true)
  }, [setIntroPlaying])

  const handleComplete = () => {
    setPlaying(false)
    setIntroPlaying(false)
  }

  return (
    <>
      <AnimatePresence>
        {playing && <IntroOverlay onComplete={handleComplete} />}
      </AnimatePresence>
      {children}
    </>
  )
}
