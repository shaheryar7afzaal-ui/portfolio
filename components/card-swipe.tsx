'use client'

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'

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

const FONT_DVH = 40 / ROWS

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

export function CardSwipe({ children, easterEggContent }: { children: ReactNode; easterEggContent: ReactNode }) {
  const position = useMotionValue(20)
  const positionStyle = useTransform(position, (value) => `${value}vw`)
  const rotateY = useTransform(position, [20, 76], [0, 180])
  const rotateZ = useMotionValue(0)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    grabOffset: number
    moved: boolean
  } | null>(null)
  const suppressClick = useRef(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [easterEggOpen, setEasterEggOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const updateTheme = (value: number) => {
      const progress = Math.max(0, Math.min(100, ((value - 20) / 56) * 100))
      root.style.setProperty('--theme-progress', `${progress}%`)
      root.classList.toggle('dark', progress >= 50)
    }

    updateTheme(position.get())
    const unsubscribe = position.on('change', updateTheme)
    return () => {
      unsubscribe()
      root.style.removeProperty('--theme-progress')
      root.classList.remove('dark')
    }
  }, [position])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (easterEggOpen && !dialog.open) dialog.showModal()
    if (!easterEggOpen && dialog.open) dialog.close()
  }, [easterEggOpen])

  const handlePointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      grabOffset: event.clientX - (position.get() / 100) * window.innerWidth,
      moved: false,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    if (Math.abs(event.clientX - drag.startX) > 6) drag.moved = true
    const halfCardWidth = (event.currentTarget.offsetWidth / 2 / window.innerWidth) * 100
    const next = Math.max(halfCardWidth, Math.min(100 - halfCardWidth, ((event.clientX - drag.grabOffset) / window.innerWidth) * 100))
    position.set(next)
    rotateZ.set(Math.max(-9, Math.min(9, (event.clientX - drag.startX) * 0.08)))
  }

  const finishPointer = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    dragRef.current = null
    setIsDragging(false)
    rotateZ.set(0)
    if (drag.moved) {
      suppressClick.current = true
      window.requestAnimationFrame(() => {
        suppressClick.current = false
      })
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    position.set(Math.max(20, Math.min(76, position.get() + (event.key === 'ArrowRight' ? 4 : -4))))
  }

  return (
    <>
      <div className="relative h-dvh overflow-hidden bg-background text-foreground">
        <div className="pointer-events-auto absolute inset-0 bg-background [&>section]:h-full [&>section]:min-h-0">
          {children}
        </div>

        <motion.div
          style={{ left: positionStyle }}
          className="pointer-events-none absolute top-[70%] z-10 [perspective:1200px]"
        >
          <motion.button
            type="button"
            aria-label="Drag to change the theme, or activate to reveal the hidden portfolio sections"
            aria-describedby="card-hint"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointer}
            onPointerCancel={finishPointer}
            onKeyDown={handleKeyDown}
            onClick={() => {
              if (suppressClick.current) {
                suppressClick.current = false
                return
              }
              setEasterEggOpen(true)
            }}
            style={{ rotateY, rotateZ, transformStyle: 'preserve-3d' }}
            className={`pointer-events-auto relative block -translate-x-1/2 -translate-y-1/2 touch-none rounded-[0.4rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 focus-visible:ring-offset-background ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <span aria-hidden="true">
              <AsciiFace lines={FRONT} />
              <AsciiFace lines={BACK} className="absolute inset-0 [transform:rotateY(180deg)]" />
            </span>
          </motion.button>
        </motion.div>

        <p id="card-hint" className="absolute bottom-7 left-0 right-0 px-6 text-center text-sm text-muted-foreground">
          Drag the card to shift between light and dark.
        </p>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="easter-egg-title"
        onClose={() => setEasterEggOpen(false)}
        onCancel={(event) => {
          event.preventDefault()
          setEasterEggOpen(false)
        }}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none overflow-y-auto border-0 bg-background p-0 text-foreground"
      >
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-background/90 px-6 py-4 backdrop-blur-md md:px-10">
          <h1 id="easter-egg-title" className="text-sm font-medium">A little more about me</h1>
          <button
            type="button"
            autoFocus
            onClick={() => setEasterEggOpen(false)}
            className="rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
          >
            Close
          </button>
        </header>
        {easterEggContent}
      </dialog>
    </>
  )
}

