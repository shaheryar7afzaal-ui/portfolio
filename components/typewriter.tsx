'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

type TypewriterProps = {
  text: string
  className?: string
  speed?: number
  startDelay?: number
}

export function Typewriter({ text, className, speed = 70, startDelay = 250 }: TypewriterProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      setCount(text.length)
      return
    }
    let i = 0
    let interval: ReturnType<typeof setInterval> | undefined
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1
        setCount(i)
        if (i >= text.length && interval) clearInterval(interval)
      }, speed)
    }, startDelay)
    return () => {
      clearTimeout(start)
      if (interval) clearInterval(interval)
    }
  }, [inView, reduceMotion, text, speed, startDelay])

  const done = count >= text.length

  return (
    <h2 ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {/* Invisible full text reserves the final size so the layout never shifts while typing. */}
      <span aria-hidden="true" className="relative inline-block">
        <span className="invisible">{text}</span>
        <span className="absolute inset-0 whitespace-nowrap">
          {text.slice(0, count)}
          <span
            className={`ml-0.5 inline-block h-[0.9em] w-[0.08em] translate-y-[0.1em] bg-foreground ${
              done ? 'animate-pulse' : ''
            }`}
          />
        </span>
      </span>
    </h2>
  )
}
