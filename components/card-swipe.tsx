'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const START = 0.04
const END = 0.82

type Tone = '#' | 'x' | 'o' | '*' | 'b'
type Cell = Tone | null

// Physical card is 5:7. Monospace cells are ~0.6x as wide as tall, so widen the column count.
const ROWS = 56
const CHAR_ASPECT = 0.6
const CARD_W = 5
const CARD_H = 7
const COLS = Math.round((ROWS * CARD_W) / CARD_H / CHAR_ASPECT)
const RADIUS = 0.4
const BORDER = 0.14

function roundedRectDistance(px: number, py: number, inset: number) {
  const r = Math.max(RADIUS - inset, 0.01)
  const hw = CARD_W / 2 - inset
  const hh = CARD_H / 2 - inset
  const qx = Math.abs(px - CARD_W / 2) - (hw - r)
  const qy = Math.abs(py - CARD_H / 2) - (hh - r)
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r
}

function inSpade(px: number, py: number, cx: number, cy: number, s: number) {
  const x = (px - cx) / s
  const y = (py - cy) / s
  const heart = (x * x + y * y - 1) ** 3 - x * x * y * y * y <= 0
  const stemTop = 0.55
  const stemBottom = 1.55
  const stem = y > stemTop && y < stemBottom && Math.abs(x) <= (y - stemTop) * 0.55 + 0.08
  return heart || stem
}

const LETTER_A = ['.###.', '#...#', '#####', '#...#', '#...#']

function cellCenter(c: number, r: number) {
  return { px: ((c + 0.5) / COLS) * CARD_W, py: ((r + 0.5) / ROWS) * CARD_H }
}

function outline(grid: Cell[][], target: Tone) {
  const out = grid.map((row) => [...row])
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c] !== target) continue
      const near = [grid[r - 1]?.[c], grid[r + 1]?.[c], grid[r][c - 1], grid[r][c + 1]]
      if (near.some((n) => n !== target)) out[r][c] = '#'
    }
  return out
}

function cardShell(fillInside: (c: number, r: number, px: number, py: number) => Cell): Cell[][] {
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => {
      const { px, py } = cellCenter(c, r)
      if (roundedRectDistance(px, py, 0) > 0) return null
      if (roundedRectDistance(px, py, BORDER) > 0) return '#'
      return fillInside(c, r, px, py)
    }),
  )
}

function buildFront(): Cell[][] {
  let grid = cardShell((_c, _r, px, py) => {
    const frame = Math.abs(roundedRectDistance(px, py, 0.5))
    if (frame < 0.05) return 'x'
    if (inSpade(px, py, CARD_W / 2, CARD_H / 2 - 0.25, 1.15)) return 'o'
    for (const flip of [false, true]) {
      const qx = flip ? CARD_W - px : px
      const qy = flip ? CARD_H - py : py
      if (inSpade(qx, qy, 0.62, 1.55, 0.2)) return '#'
    }
    return 'b'
  })

  const letterRow = 3
  const letterCol = 3
  LETTER_A.forEach((line, dy) =>
    [...line].forEach((ch, dx) => {
      if (ch !== '#') return
      grid[letterRow + dy][letterCol + dx] = '#'
      grid[ROWS - 1 - letterRow - dy][COLS - 1 - letterCol - dx] = '#'
    }),
  )

  grid = outline(grid, 'o')
  return grid
}

function buildBack(): Cell[][] {
  return cardShell((c, r, px, py) => {
    if (Math.abs(roundedRectDistance(px, py, 0.32)) < 0.05) return 'x'
    if (roundedRectDistance(px, py, 0.32) > 0) return 'b'
    const a = (c + r * 2) % 8
    const b = (c - r * 2 + 800) % 8
    if (a === 0 || b === 0) return 'x'
    if (a === 4 && b === 4) return 'o'
    return '*'
  })
}

const TONE: Record<Tone, string> = {
  '#': 'text-foreground',
  x: 'text-muted-foreground',
  o: 'text-chart-4',
  '*': 'text-muted-foreground/40',
  b: 'text-muted-foreground/30',
}

const GLYPHS: Record<Tone, string> = {
  '#': '%%%#%',
  x: 'xx%xt',
  o: 'ttxtt%',
  '*': 'iii:t',
  b: ' . : ',
}

type Run = { tone: Tone | null; text: string }

function toLines(grid: Cell[][]): Run[][] {
  return grid.map((row, r) => {
    const runs: Run[] = []
    row.forEach((tone, c) => {
      const set = tone ? GLYPHS[tone] : ' '
      const ch = set[(r * 31 + c * 17 + ((r * c) % 7)) % set.length]
      const last = runs[runs.length - 1]
      if (last && last.tone === tone) last.text += ch
      else runs.push({ tone, text: ch })
    })
    return runs
  })
}

const FRONT = toLines(buildFront())
const BACK = toLines(buildBack())

const FONT_DVH = 66 / ROWS

function AsciiFace({ lines, className }: { lines: Run[][]; className?: string }) {
  return (
    <pre
      className={`select-none bg-background font-mono leading-none tracking-normal [backface-visibility:hidden] ${className ?? ''}`}
      style={{ fontSize: `${FONT_DVH}dvh`, borderRadius: `${(RADIUS / CARD_W) * 100}% / ${(RADIUS / CARD_H) * 100}%` }}
    >
      {lines.map((runs, r) => (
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

const STORY =
  "This card started on a movie night. My roommates and I were watching Now You See Me 2, and during the scene where a single playing card slips past security, I had a thought: how cool would it be if a website moved like that? One card sweeping across the page, wiping it clean to reveal what's underneath. So I built it."

const TYPE_MS = 22

function useTyped(text: string, active: boolean, instant: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) {
      setCount(0)
      return
    }
    if (instant) {
      setCount(text.length)
      return
    }
    const id = window.setInterval(() => {
      setCount((n) => {
        if (n >= text.length) {
          window.clearInterval(id)
          return n
        }
        return n + 1
      })
    }, TYPE_MS)
    return () => window.clearInterval(id)
  }, [text, active, instant])
  return text.slice(0, count)
}

function wrap(text: string, width: number) {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > width) {
      lines.push(line)
      line = word
    } else line = line ? `${line} ${word}` : word
  }
  if (line) lines.push(line)
  return lines
}

const BOX_WIDTH = 44
const STORY_LINES = wrap(STORY, BOX_WIDTH)

function StoryOverlay({
  origin,
  instant,
  onClose,
}: {
  origin: { x: number; y: number }
  instant: boolean
  onClose: () => void
}) {
  const typed = useTyped(STORY, true, instant)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  let remaining = typed.length
  const shown = STORY_LINES.map((line, i) => {
    const take = Math.max(0, Math.min(line.length, remaining))
    remaining -= take + (i < STORY_LINES.length - 1 ? 1 : 0)
    return line.slice(0, take)
  })
  const done = typed.length >= STORY.length
  const cursorLine = done ? -1 : shown.findIndex((s, i) => s.length < STORY_LINES[i].length)
  const rule = `+${'-'.repeat(BOX_WIDTH + 2)}+`

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="The story behind the card"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-background/95 px-4"
    >
      <motion.div
        aria-hidden="true"
        initial={instant ? false : { scale: 0.35, opacity: 0 }}
        animate={{ scale: 2.4, opacity: 0.12 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: `${origin.x}px ${origin.y}px` }}
        className="pointer-events-none fixed inset-0 flex items-center justify-center"
      >
        <AsciiFace lines={FRONT} />
      </motion.div>

      <motion.div
        initial={instant ? false : { scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: instant ? 0 : 0.35, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-full overflow-x-auto"
      >
        <p className="sr-only">{STORY}</p>
        <pre
          aria-hidden="true"
          className="font-mono text-[11px] leading-relaxed text-foreground sm:text-sm"
        >
          <span className="text-muted-foreground">{rule}</span>
          {'\n'}
          <span className="text-muted-foreground">{'| '}</span>
          <span className="text-chart-4">{'♠ A  '}</span>
          <span>{'the story behind the card'.padEnd(BOX_WIDTH - 5)}</span>
          <span className="text-muted-foreground">{' |'}</span>
          {'\n'}
          <span className="text-muted-foreground">{rule}</span>
          {'\n'}
          {STORY_LINES.map((full, i) => (
            <span key={i}>
              <span className="text-muted-foreground">{'| '}</span>
              {shown[i]}
              {i === cursorLine && <span className="animate-pulse text-chart-4">{'█'}</span>}
              {' '.repeat(BOX_WIDTH - shown[i].length - (i === cursorLine ? 1 : 0))}
              <span className="text-muted-foreground">{' |'}</span>
              {'\n'}
            </span>
          ))}
          <span className="text-muted-foreground">{rule}</span>
        </pre>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
        >
          {'[ click anywhere or press esc ]'}
        </button>
      </motion.div>
    </motion.div>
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
  const [story, setStory] = useState<{ x: number; y: number } | null>(null)
  const closeStory = useCallback(() => setStory(null), [])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const edge = useTransform(scrollYProgress, [START, END], [-35, 135])
  const x = useTransform(edge, (e) => `${e}vw`)
  const clipPath = useTransform(edge, (e) => `polygon(${e}vw 0, 100% 0, 100% 100%, ${e}vw 100%)`)
  const rotateY = useTransform(scrollYProgress, [START, END], [0, 720])
  const rotateZ = useTransform(scrollYProgress, [START, (START + END) / 2, END], [-10, 6, -4])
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
            style={{ x, display: reduce ? 'none' : undefined }}
            className="pointer-events-none absolute left-0 top-1/2 hidden [perspective:1600px] sm:block"
          >
            <motion.button
              type="button"
              aria-label="Reveal the story behind the card"
              onClick={(e) => setStory({ x: e.clientX, y: e.clientY })}
              style={{ rotateZ, rotateY, transformStyle: 'preserve-3d' }}
              className="pointer-events-auto relative block -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none"
            >
              <span aria-hidden="true">
                <AsciiFace lines={FRONT} />
                <AsciiFace lines={BACK} className="absolute inset-0 [transform:rotateY(180deg)]" />
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
      <div className="relative z-0 -mt-[100dvh]">{revealed}</div>
      <AnimatePresence>
        {story && <StoryOverlay origin={story} instant={reduce} onClose={closeStory} />}
      </AnimatePresence>
    </>
  )
}
