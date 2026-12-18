'use client'

type Tone = '#' | 'x' | 'o' | '*' | 'b'
type Cell = Tone | null

type Run = { tone: Tone | null; text: string }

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

export const FRONT = toLines(buildFront())
export const BACK = toLines(buildBack())

const FONT_DVH = 66 / ROWS

export function AsciiFace({ lines, className }: { lines: Run[][]; className?: string }) {
  return (
    <pre
      aria-hidden="true"
      className={`select-none bg-background font-mono leading-none tracking-normal [backface-visibility:hidden] ${className ?? ''}`}
      style={{
        fontSize: `${FONT_DVH}dvh`,
        borderRadius: `${(RADIUS / CARD_W) * 100}% / ${(RADIUS / CARD_H) * 100}%`,
      }}
    >
      {lines.map((runs, r) => (
        <span key={r} className="block">
          {runs.map((run, i) =>
            run.tone ? (
              <span key={i} className={TONE[run.tone]}>
                {run.text}
              </span>
            ) : (
              <span key={i}>{run.text}</span>
            ),
          )}
        </span>
      ))}
    </pre>
  )
}

export function AsciiCardFaces() {
  return (
    <span aria-hidden="true" className="relative block">
      <AsciiFace lines={FRONT} />
      <AsciiFace lines={BACK} className="absolute inset-0 [transform:rotateY(180deg)]" />
    </span>
  )
}
