'use client'

import { useEffect, useRef, useState } from 'react'

type Metric = {
  value: number
  prefix?: string
  suffix?: string
  label: string
  sub: string
}

const METRICS: Metric[] = [
  { value: 3, suffix: 'B', label: 'Sensors targeted', sub: 'Federated learning scale-up (NextEra/FPL)' },
  { value: 30, suffix: '%+', label: 'Less doc time', sub: 'AI SOAP-note automation for physicians' },
  { value: 3, prefix: '~', suffix: ' hrs/day', label: 'Billing time saved', sub: 'Per physician, automated OHIP coding' },
  { value: 15, prefix: '$', suffix: 'K+', label: 'Raised for research', sub: 'Relay for Life cancer fundraising' },
]

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return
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
  }, [target, active, duration])

  return value
}

function MetricCard({ metric, active }: { metric: Metric; active: boolean }) {
  const value = useCountUp(metric.value, active)
  const display = metric.value % 1 === 0 ? Math.round(value) : value.toFixed(1)

  return (
    <div className="group relative flex flex-col gap-2 border-t border-border py-6 md:border-l md:border-t-0 md:px-8 md:first:pl-0">
      <div className="font-mono text-4xl font-semibold tabular-nums tracking-tight text-primary md:text-5xl">
        {metric.prefix}
        {display}
        {metric.suffix}
      </div>
      <div className="text-sm font-medium text-foreground">{metric.label}</div>
      <div className="text-xs leading-relaxed text-muted-foreground">{metric.sub}</div>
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
    <section className="border-y border-border bg-card/40">
      <div ref={ref} className="mx-auto max-w-6xl px-6 py-4">
        <p className="py-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          // Measured impact
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {METRICS.map((m) => (
            <MetricCard key={m.label} metric={m} active={active} />
          ))}
        </div>
      </div>
    </section>
  )
}
