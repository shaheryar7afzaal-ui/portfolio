'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

type Metric = {
  value: number
  prefix?: string
  suffix?: string
  label: string
  sub: string
}

const METRICS: Metric[] = [
  { value: 3, suffix: 'B', label: 'Sensors targeted', sub: 'Federated learning scale-up for NextEra / FPL' },
  { value: 30, suffix: '%+', label: 'Less documentation time', sub: 'AI SOAP-note automation for physicians' },
  { value: 3, prefix: '~', suffix: ' hrs', label: 'Saved per physician, daily', sub: 'Automated OHIP billing entry' },
  { value: 15, prefix: '$', suffix: 'K+', label: 'Raised for research', sub: 'Relay for Life cancer fundraising' },
]

function useCountUp(target: number, active: boolean, duration = 1600) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!active) return
    if (reduce) {
      setValue(target)
      return
    }
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(target * eased)
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, active, duration, reduce])

  return value
}

function MetricCard({ metric, active }: { metric: Metric; active: boolean }) {
  const value = useCountUp(metric.value, active)
  const display = metric.value % 1 === 0 ? Math.round(value) : value.toFixed(1)

  return (
    <div className="flex flex-col gap-3">
      <div className="text-5xl font-medium tabular-nums tracking-tight md:text-6xl">
        {metric.prefix}
        {display}
        {metric.suffix}
      </div>
      <div className="text-base font-medium text-foreground">{metric.label}</div>
      <div className="max-w-[24ch] text-sm leading-relaxed text-muted-foreground">{metric.sub}</div>
    </div>
  )
}

export function ImpactMetrics() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="bg-background py-24 md:py-36">
      <div ref={ref} className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-16">
        <p className="mb-16 text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">
          Measured impact
        </p>
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
            >
              <MetricCard metric={m} active={active} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
