'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const START = 0.04
const END = 0.82

const W = 24
const H = 48

type Px = '.' | '#' | 'x' | 'o' | '*'

function buildHand(): Px[][] {
  const g: Px[][] = Array.from({ length: H }, () => Array<Px>(W).fill('.'))
  const fill = (x: number, y: number, w: number, h: number, c: Px = 'o') => {
    for (let yy = y; yy < y + h; yy++)
      for (let xx = x; xx < x + w; xx++) if (g[yy]?.[xx] !== undefined) g[yy][xx] = c
  }

  const fingers = [
    { x: 1, top: 10 },
    { x: 5, top: 4 },
    { x: 9, top: 2 },
    { x: 13, top: 5 },
  ]
  for (const f of fingers) fill(f.x, f.top, 3, 20 - f.top)
  fill(1, 20, 15, 13)
  fill(16, 23, 3, 8)
  fill(18, 18, 3, 7)
  fill(19, 14, 3, 5)
  fill(4, 33, 9, 3, 'x')
  fill(2, 36, 13, H - 36)

  for (const f of fingers) {
    const len = 20 - f.top
    for (const k of [1, 2]) fill(f.x, f.top + Math.round((len * k) / 3), 3, 1, 'x')
    for (let y = f.top; y < 20; y++) if (g[y][f.x] === 'o') g[y][f.x] = '*'
  }
  fill(1, 20, 15, 1, 'x')
  fill(16, 25, 3, 1, 'x')
  fill(18, 19, 3, 1, 'x')
  fill(6, 24, 5, 5, 'x')
  fill(7, 25, 3, 3, '*')
  g[26][8] = '#'
  for (const [x, y] of [[2, 22], [14, 22], [2, 31], [14, 31]]) g[y][x] = 'x'
  for (let y = 38; y < H; y += 4) fill(2, y, 13, 1, 'x')
  fill(3, 36, 1, H - 36, '*')
  fill(8, 36, 1, H - 36, 'x')

  const out = g.map((row) => [...row])
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      if (g[y][x] !== '.') continue
      const near = [g[y - 1]?.[x], g[y + 1]?.[x], g[y]?.[x - 1], g[y]?.[x + 1]]
      if (near.some((c) => c !== undefined && c !== '.')) out[y][x] = '#'
    }
  return out
}

type Tone = Exclude<Px, '.'>

const TONE: Record<Tone, string> = {
  '#': 'text-foreground',
  x: 'text-muted-foreground',
  o: 'text-chart-4',
  '*': 'text-muted-foreground/50',
}

const GLYPHS: Record<Tone, string> = {
  '#': '%%%#%',
  x: 'xx%xt',
  o: 'ttxtt%',
  '*': 'iii:t',
}

// Monospace cells are ~0.6x as wide as they are tall, so sample the pixel grid more densely across.
const ROWS = 80
const CHAR_ASPECT = 0.6
const ROW_STEP = H / ROWS
const COLS = Math.round(W / (ROW_STEP * CHAR_ASPECT))

const LINES = (() => {
  const grid = buildHand()
  return Array.from({ length: ROWS }, (_, r) => {
    const runs: { tone: Tone | null; text: string }[] = []
    for (let c = 0; c < COLS; c++) {
      const px = grid[Math.floor(r * ROW_STEP)]?.[Math.floor(c * ROW_STEP * CHAR_ASPECT)] ?? '.'
      const tone = px === '.' ? null : px
      const set = tone ? GLYPHS[tone] : ' '
      const ch = set[(r * 31 + c * 17 + ((r * c) % 7)) % set.length]
      const last = runs[runs.length - 1]
      if (last && last.tone === tone) last.text += ch
      else runs.push({ tone, text: ch })
    }
    return runs
  })
})()

const FONT_DVH = 110 / ROWS

function PixelHand() {
  return (
    <pre
      className="select-none font-mono leading-none tracking-normal"
      style={{ fontSize: `${FONT_DVH}dvh` }}
    >
      {LINES.map((runs, r) => (
        <div key={r}>
          {runs.map((run, i) =>
            run.tone ? (
              <span key={i} className={TONE[run.tone]}>
                {run.text}
              </span>
            ) : (
              <span key={i}>{run.text}</span>
            ),
          )}
        </div>
      ))}
    </pre>
  )
}

export function CardSwipe({ children, revealed }: { children: ReactNode; revealed: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  // The server can't know the user's motion preference, so the first client render must match
  // the server output. Reduced-motion styles only apply after mount; the DOM structure never changes.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const reduce = mounted && prefersReduced === true

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const edge = useTransform(scrollYProgress, [START, END], [-45, 130])
  const x = useTransform(edge, (e) => `${e}vw`)
  const clipPath = useTransform(edge, (e) => `polygon(${e}vw 0, 100% 0, 100% 100%, ${e}vw 100%)`)
  const rotate = useTransform(scrollYProgress, [START, (START + END) / 2, END], [-9, 4, -3])
  const fade = useTransform(scrollYProgress, [START, END], [1, 0])
  const fadePointer = useTransform(fade, (o) => (o < 0.05 ? 'none' : 'auto'))

  return (
    <>
      <div ref={ref} className="pointer-events-none relative z-10 h-[200dvh]">
        <div className="sticky top-0 h-dvh overflow-hidden">
          <motion.div
            style={reduce ? { opacity: fade, pointerEvents: fadePointer } : { clipPath }}
            className="pointer-events-auto h-full bg-background [&>section]:h-full [&>section]:min-h-0"
          >
            {children}
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ x, display: reduce ? 'none' : undefined }}
            className="pointer-events-none absolute left-0 top-[14dvh]"
          >
            <motion.div style={{ rotate, transformOrigin: '35% 100%' }} className="-translate-x-[35%]">
              <PixelHand />
            </motion.div>
          </motion.div>
        </div>
      </div>
      <div className="relative z-0 -mt-[100dvh]">{revealed}</div>
    </>
  )
}
