'use client'

import { useEffect, useRef } from 'react'

const FRAME_MS = 1000 / 30
const SEA_HEIGHT = 0.28
const POINTER_RADIUS = 8

export function AsciiSea() {
  const preRef = useRef<HTMLPreElement>(null)
  const measureRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const pre = preRef.current
    const measure = measureRef.current
    if (!pre || !measure) return

    let columns = 0
    let rows = 0
    let heights = new Float32Array(0)
    let velocities = new Float32Array(0)
    let lastFrame = 0
    let animationFrame = 0
    let lastPointerX = window.innerWidth / 2
    let lastPointerTime = performance.now()
    let cursorColumn = -1
    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible = document.visibilityState === 'visible'
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

    const render = (time: number) => {
      if (!columns || !rows) return
      const ambientTime = reducedMotion ? 0 : time
      const surfaces = new Int16Array(columns)

      for (let column = 0; column < columns; column += 1) {
        const left = heights[column - 1] ?? heights[column]
        const right = heights[column + 1] ?? heights[column]
        if (!reducedMotion) {
          velocities[column] += ((left + right) * 0.5 - heights[column]) * 0.075
          velocities[column] *= 0.985
          heights[column] = clamp(heights[column] + velocities[column], -5, 5)
        }

        const distance = cursorColumn < 0 ? Infinity : (column - cursorColumn) / POINTER_RADIUS
        const cursorSwell = reducedMotion ? 0 : Math.exp(-(distance * distance)) * Math.sin(ambientTime * 0.0014) * 1.1
        const ambient =
          Math.sin(column * 0.09 + ambientTime * 0.0012) * 1.35 +
          Math.sin(column * 0.035 - ambientTime * 0.0007) * 0.75
        surfaces[column] = clamp(Math.round(rows * 0.3 - heights[column] - ambient - cursorSwell), 1, rows - 2)
      }

      const lines: string[] = []
      for (let row = 0; row < rows; row += 1) {
        const line = new Array<string>(columns)
        for (let column = 0; column < columns; column += 1) {
          const surface = surfaces[column]
          if (row === surface) {
            const slope = surfaces[column - 1] - surfaces[column + 1]
            line[column] = slope > 1 ? '^' : slope < -1 ? "'" : column % 3 === 0 ? '≈' : '~'
          } else if (row > surface) {
            const depth = (row - surface) / Math.max(1, rows - surface)
            line[column] = depth < 0.2 ? '-' : depth < 0.48 ? ':' : depth < 0.72 ? '.' : ' '
          } else {
            line[column] = ' '
          }
        }
        lines.push(line.join(''))
      }
      pre.textContent = lines.join('\n')
    }

    const resize = () => {
      const cell = measure.getBoundingClientRect()
      const cellWidth = Math.max(1, cell.width)
      const cellHeight = Math.max(1, cell.height)
      const bounds = pre.parentElement?.getBoundingClientRect()
      const width = bounds?.width ?? window.innerWidth
      const height = bounds?.height ?? window.innerHeight * SEA_HEIGHT
      const maxColumns = width < 640 ? 96 : 180
      columns = Math.min(maxColumns, Math.ceil(width / cellWidth))
      rows = Math.max(8, Math.ceil(height / cellHeight))
      heights = new Float32Array(columns)
      velocities = new Float32Array(columns)
      render(performance.now())
    }

    const frame = (time: number) => {
      animationFrame = 0
      if (!visible || reducedMotion) return
      if (time - lastFrame >= FRAME_MS) {
        render(time)
        lastFrame = time
      }
      animationFrame = window.requestAnimationFrame(frame)
    }

    const start = () => {
      if (visible && !reducedMotion && !animationFrame) {
        lastFrame = 0
        animationFrame = window.requestAnimationFrame(frame)
      }
    }

    const addImpulse = (clientX: number, strength: number) => {
      if (reducedMotion || !columns) return
      const center = Math.round((clientX / window.innerWidth) * (columns - 1))
      for (let column = Math.max(0, center - POINTER_RADIUS * 3); column <= Math.min(columns - 1, center + POINTER_RADIUS * 3); column += 1) {
        const distance = (column - center) / POINTER_RADIUS
        velocities[column] += Math.exp(-(distance * distance)) * strength
      }
      cursorColumn = center
    }

    const onPointerMove = (event: Pick<PointerEvent, 'clientX'>) => {
      const now = performance.now()
      const delta = event.clientX - lastPointerX
      const elapsed = Math.max(8, now - lastPointerTime)
      addImpulse(event.clientX, clamp((delta / elapsed) * 0.22, -2.4, 2.4))
      lastPointerX = event.clientX
      lastPointerTime = now
    }

    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) onPointerMove({ clientX: touch.clientX } as PointerEvent)
    }

    const onPointerDown = (event: PointerEvent) => addImpulse(event.clientX, 4.5)
    const onVisibilityChange = () => {
      visible = document.visibilityState === 'visible'
      if (visible) start()
      else if (animationFrame) {
        window.cancelAnimationFrame(animationFrame)
        animationFrame = 0
      }
    }
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches
      if (reducedMotion) {
        if (animationFrame) window.cancelAnimationFrame(animationFrame)
        animationFrame = 0
        heights.fill(0)
        velocities.fill(0)
        cursorColumn = -1
        render(0)
      } else start()
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)
    motionPreference.addEventListener('change', onMotionChange)
    start()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionPreference.removeEventListener('change', onMotionChange)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[28vh] overflow-hidden opacity-60">
      <span
        ref={measureRef}
        aria-hidden="true"
        className="invisible absolute left-0 top-0 whitespace-pre font-mono text-xs leading-none"
      >
        M
      </span>
      <pre ref={preRef} className="m-0 overflow-hidden whitespace-pre font-mono text-xs leading-none text-muted-foreground" />
    </div>
  )
}
