'use client'

import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import { AsciiCardFaces } from '@/components/ascii-card'

const RUNWAY_VIEWPORTS = 1.5

export function ScrollCard() {
  const cardRef = useRef<HTMLAnchorElement>(null)
  const hintRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const card = cardRef.current
    const hint = hintRef.current
    if (!card || !hint) return

    const root = document.documentElement
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const update = () => {
      frame = 0
      const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * RUNWAY_VIEWPORTS)))
      const themeProgress = reducedMotion.matches ? Number(progress >= 0.5) : progress * progress * (3 - 2 * progress)
      root.style.setProperty('--dark', String(themeProgress))

      const positionProgress = reducedMotion.matches ? Number(progress >= 0.5) : progress
      const translateX = 52 * (1 - positionProgress)
      const scale = reducedMotion.matches ? (positionProgress ? 1 : 0.25) : 0.25 + 0.75 * positionProgress
      const rotateY = reducedMotion.matches ? 0 : 60 * (1 - positionProgress)

      card.style.transform = `translate3d(calc(-50% + ${translateX}vw), -50%, 0) scale(${scale}) rotateY(${rotateY}deg)`
      card.style.opacity = reducedMotion.matches && !positionProgress ? '0.32' : '1'
      card.style.transition = reducedMotion.matches ? 'transform 200ms ease, opacity 200ms ease' : 'none'
      hint.style.opacity = String(Math.min(1, Math.max(0, (progress - 0.82) / 0.18)))
    }

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })
    window.addEventListener('pageshow', scheduleUpdate)
    window.addEventListener('popstate', scheduleUpdate)

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('pageshow', scheduleUpdate)
      window.removeEventListener('popstate', scheduleUpdate)
      if (frame) window.cancelAnimationFrame(frame)
      root.style.removeProperty('--dark')
    }
  }, [])

  return (
    <div className="pointer-events-none fixed left-1/2 top-1/2 z-20 [perspective:1400px]">
      <Link
        ref={cardRef}
        href="/off-screen"
        aria-label="Open the off-screen page"
        className="pointer-events-auto absolute left-0 top-0 block cursor-pointer rounded-[4%] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-foreground"
        style={{
          transform: 'translate3d(calc(-50% + 52vw), -50%, 0) scale(0.25) rotateY(60deg)',
          transformOrigin: 'center center',
          transformStyle: 'preserve-3d',
        }}
      >
        <AsciiCardFaces />
        <span
          ref={hintRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[calc(100%+1rem)] -translate-x-1/2 whitespace-nowrap font-mono text-xs text-muted-foreground opacity-0"
        >
          [the other side]
        </span>
      </Link>
    </div>
  )
}
