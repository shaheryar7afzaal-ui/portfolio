'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

type Metric = {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
  sub: string
}

const METRICS: Metric[] = [
  { value: 0, label: 'Claims paid at $0', sub: 'FHO+ cap enforcement, Galt Health' },
  { value: 2, label: 'Physicians, daily use', sub: '3 production tools, 4+ months' },
  { value: 0.86, decimals: 2, suffix: ' vs 0.87', label: 'Federated vs centralized R²', sub: 'FIU EPSi Lab' },
  { value: 8.2, decimals: 1, suffix: ' pts', label: 'Cross-subject accuracy gain', sub: 'EEG decoding, WATOLINK' },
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
  const display = metric.decimals ? value.toFixed(metric.decimals) : Math.round(value)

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
