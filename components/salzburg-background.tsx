'use client'

import { useEffect, useRef } from 'react'

const SRC = '/home/salzburg.jpg'
const INK = '23, 23, 23' // --foreground
const LEVELS = 24 // opacity steps, so each step is drawn in one batch

/** The Salzburg photo redrawn in fine 0s and 1s, filling the screen behind the page. */
export function SalzburgBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const sample = document.createElement('canvas')
    const sg = sample.getContext('2d', { willReadFrequently: true })!
    const img = new Image()
    img.src = SRC
    let lastW = 0
    let lastH = 0

    const draw = () => {
      if (!img.naturalWidth) return
      const width = window.innerWidth
      const height = window.innerHeight
      // Ignore the small height changes from mobile browser toolbars.
      if (width === lastW && Math.abs(height - lastH) < 120) return
      lastW = width
      lastH = height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const cw = width < 640 ? 3 : 3.4
      const ch = cw * 1.55
      const cols = Math.ceil(width / cw)
      const rows = Math.ceil(height / ch)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.font = `700 ${ch * 1.04}px ${getComputedStyle(canvas).fontFamily}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      // The photo fills the bottom two thirds of the screen; the top third stays white.
      const top = Math.floor(rows / 3)
      const fadeRows = Math.max(1, (rows - top) * 0.3)
      const iw = img.naturalWidth
      const ih = img.naturalHeight
      const bandAspect = width / ((rows - top) * ch)
      let sw = iw
      let sh = iw / bandAspect
      if (sh > ih * 0.6) {
        // tall screens: zoom in rather than showing the whole town
        sh = ih * 0.6
        sw = sh * bandAspect
      }
      const sx = (iw - sw) / 2
      // Put the mountain ridge (about 55% down the photo) mid-band: sky above, only the farther houses below.
      const sy = Math.min(ih - sh, Math.max(0, ih * 0.55 - sh * 0.5))
      sample.width = cols
      sample.height = rows
      sg.fillStyle = '#fff'
      sg.fillRect(0, 0, cols, rows)
      sg.imageSmoothingEnabled = true
      sg.imageSmoothingQuality = 'high'
      sg.drawImage(img, sx, sy, sw, sh, 0, top, cols, rows - top)
      const data = sg.getImageData(0, 0, cols, rows).data

      const n = cols * rows
      const lum = new Float32Array(n)
      for (let i = 0; i < n; i++)
        lum[i] = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255

      // Sharpen (unsharp mask) so rooftops, ridgelines and cloud edges stay crisp.
      const sharp = new Float32Array(n)
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let sum = 0
          let count = 0
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const nx = x + dx
              const ny = y + dy
              if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue
              sum += lum[ny * cols + nx]
              count++
            }
          }
          const i = y * cols + x
          sharp[i] = lum[i] + 0.6 * (lum[i] - sum / count)
        }
      }

      // Stretch contrast between the 1st and 99th percentile.
      const sorted = Float32Array.from(sharp).sort()
      const lo = sorted[Math.floor(n * 0.01)]
      const hi = sorted[Math.floor(n * 0.99)]
      const range = Math.max(0.05, hi - lo)

      // Group cells by opacity step so fillStyle changes only LEVELS times.
      const batches: number[][] = Array.from({ length: LEVELS }, () => [])
      for (let i = 0; i < n; i++) {
        const light = Math.min(1, Math.max(0, (sharp[i] - lo) / range))
        // Bright sky and snow stay blank; shadows get dense, dark digits.
        // Fade the top of the photo into the white third above it.
        const y = Math.floor(i / cols)
        if (y < top) continue
        const t = Math.min(1, (y - top) / fadeRows)
        const ink = (1 - light) * t * t * (3 - 2 * t)
        if (ink < 0.07) continue
        batches[Math.min(LEVELS - 1, Math.floor(ink * LEVELS))].push(i)
      }
      // Deep shadows (storm clouds, mountain faces, roofs) also get a faint cell tone,
      // since a single digit can only cover part of its cell.
      batches.forEach((cells, level) => {
        const dark = (level + 0.5) / LEVELS
        if (!cells.length || dark < 0.45) return
        ctx.fillStyle = `rgba(${INK}, ${(dark - 0.45) * 0.3})`
        for (const i of cells) {
          const x = i % cols
          ctx.fillRect(x * cw, ((i - x) / cols) * ch, cw, ch)
        }
      })
      batches.forEach((cells, level) => {
        if (!cells.length) return
        const dark = (level + 0.5) / LEVELS
        ctx.fillStyle = `rgba(${INK}, ${Math.min(1, dark * 1.1)})`
        for (const i of cells) {
          const x = i % cols
          const y = (i - x) / cols
          // 0 carries more ink than 1; a little hashed jitter avoids visible patterns.
          const jitter = ((Math.imul(x + 3, 374761393) ^ Math.imul(y + 11, 668265263)) >>> 16) / 65536
          const glyph = dark > 0.35 + jitter * 0.3 ? '0' : '1'
          ctx.fillText(glyph, x * cw + cw / 2, y * ch + ch / 2)
        }
      })
    }

    img.onload = draw
    if (img.complete) draw()
    let timer = 0
    const onResize = () => {
      clearTimeout(timer)
      timer = window.setTimeout(draw, 150)
    }
    window.addEventListener('resize', onResize)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full font-mono" />
}
