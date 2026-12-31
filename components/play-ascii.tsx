'use client'

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

const SRC = '/intro/play.mp4'
// Light to dark. Bright pixels stay blank so the page's white shows through.
const RAMP = ' .,:;-=+*x#%@'
const INK = '23, 23, 23' // --foreground
const SWIPE = 1.4 // seconds
const SWIPE_LEAD = 0.5 // start the swipe this long before the clip ends
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/** Full-screen overlay that plays the helmet-cam clip as ASCII, then swipes away to reveal the page. */
export function PlayAscii({ open, onClose }: { open: boolean; onClose: () => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!open) return
    const canvas = canvasRef.current!
    const video = videoRef.current!
    const ctx = canvas.getContext('2d')!
    const sample = document.createElement('canvas')
    const sg = sample.getContext('2d', { willReadFrequently: true })!

    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    let width = 0
    let height = 0
    let cw = 0
    let ch = 0
    let cols = 0
    let rows = 0
    let lum = new Float32Array(0)
    let top = 0
    let bottom = 0

    const layout = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cw = width < 640 ? 4.4 : Math.max(6, width / 210)
      ch = cw * 1.7
      cols = Math.ceil(width / cw)
      rows = Math.ceil(height / ch)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `500 ${cw * 1.62}px ${getComputedStyle(canvas).fontFamily}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      sample.width = cols
      sample.height = rows
    }

    /** Fill the screen like object-fit: cover, but keep more of the frame on phones. */
    const drawFrame = () => {
      const vw = video.videoWidth
      const vh = video.videoHeight
      if (!vw) return
      const screenW = cols
      const screenH = rows * (ch / cw) // in "character widths", so the picture isn't squashed
      // Landscape: cover the screen. Portrait: a wide band through the middle, trimmed a little at the sides.
      const scale = screenW >= screenH ? Math.max(screenW / vw, screenH / vh) : Math.min((screenW / vw) * 1.6, screenH / vh)
      const dw = vw * scale
      const dh = vh * scale
      // Black maps to blank in the negative, so the band's surroundings stay plain white.
      sg.fillStyle = '#000'
      sg.fillRect(0, 0, cols, rows)
      top = Math.max(0, Math.floor(((screenH - dh) / 2) * (cw / ch)))
      bottom = Math.min(rows, Math.ceil(top + dh * (cw / ch)))
      sg.drawImage(video, (screenW - dw) / 2, ((screenH - dh) / 2) * (cw / ch), dw, dh * (cw / ch))
    }

    let frame = 0
    let swipeAt = 0
    const render = (now: number) => {
      drawFrame()
      const data = sg.getImageData(0, 0, cols, rows).data
      if (!swipeAt && video.duration && video.currentTime >= video.duration - SWIPE_LEAD) swipeAt = now
      const progress = swipeAt ? Math.min(1, (now - swipeAt) / 1000 / SWIPE) : 0
      // The swipe edge travels left to right; the page is revealed behind it,
      // and the characters just ahead of it thin out so the edge feels soft.
      const band = cols * 0.18
      const edge = easeInOut(progress) * (cols + band) - band
      const n = cols * rows
      if (lum.length !== n) lum = new Float32Array(n)
      // Stretch each frame between its 2nd and 98th percentile so detail survives in dark and bright shots.
      const hist = new Uint32Array(256)
      for (let i = top * cols; i < bottom * cols; i++) hist[data[i * 4]]++
      let lo = 0
      let hi = 255
      for (let acc = 0; lo < 255 && (acc += hist[lo]) < (bottom - top) * cols * 0.02; lo++);
      for (let acc = 0; hi > 0 && (acc += hist[hi]) < (bottom - top) * cols * 0.02; hi--);
      const range = Math.max(24, hi - lo)
      for (let i = 0; i < n; i++) lum[i] = Math.min(1, Math.max(0, (data[i * 4] - lo) / range))

      ctx.clearRect(0, 0, width, height)
      for (let y = top; y < bottom; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x
          if (swipeAt && x < edge) continue
          const fade = swipeAt ? Math.min(1, (x - edge) / band) : 1
          if (fade < 1 && ((x * 7 + y * 13) % 17) / 17 > fade) continue
          ctx.globalAlpha = fade
          // Outlines: where brightness changes sharply, draw a stroke that follows the edge.
          if (x > 0 && y > top && x < cols - 1 && y < bottom - 1) {
            const tl = lum[i - cols - 1], t = lum[i - cols], tr = lum[i - cols + 1]
            const l = lum[i - 1], r = lum[i + 1]
            const bl = lum[i + cols - 1], bm = lum[i + cols], br = lum[i + cols + 1]
            const gx = tr + 2 * r + br - tl - 2 * l - bl
            const gy = bl + 2 * bm + br - tl - 2 * t - tr
            const mag = Math.hypot(gx, gy)
            if (mag > 1.5) {
              const angle = ((Math.atan2(gy, gx) * 180) / Math.PI + 180) % 180
              ctx.fillStyle = `rgba(${INK}, ${Math.min(0.85, 0.3 + mag * 0.15)})`
              ctx.fillText(angle < 22 || angle > 158 ? '|' : angle < 68 ? '/' : angle < 112 ? '-' : '\\', x * cw + cw / 2, y * ch + ch / 2)
              continue
            }
          }
          // Negative: bright jerseys, lights and lines become ink; the darker field fades back.
          const dark = lum[i] ** 1.55
          if (dark < 0.07) continue
          ctx.fillStyle = `rgba(${INK}, ${0.2 + dark * 0.8})`
          ctx.fillText(RAMP[Math.max(1, Math.round(dark * (RAMP.length - 1)))], x * cw + cw / 2, y * ch + ch / 2)
        }
      }
      ctx.globalAlpha = 1
      if (swipeAt) {
        const px = Math.max(0, edge * cw)
        if (wrap.current) wrap.current.style.clipPath = `inset(0 0 0 ${px}px)`
        // a thin line of ink rides the edge
        ctx.fillStyle = `rgba(${INK}, ${0.55 * (1 - progress)})`
        for (let y = 0; y < rows; y++) ctx.fillText('|', px + (edge > 0 ? 0 : -cw), y * ch + ch / 2)
        if (progress >= 1) return closeRef.current()
      }
      frame = requestAnimationFrame(render)
    }

    const onEnded = () => {
      if (!swipeAt) swipeAt = performance.now()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeRef.current()
    const onResize = () => layout()

    layout()
    video.currentTime = 0
    video.addEventListener('ended', onEnded)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)

    // If the clip can't start quickly (slow network, autoplay blocked), just close.
    const giveUp = setTimeout(() => closeRef.current(), 4000)
    video
      .play()
      .then(() => {
        clearTimeout(giveUp)
        frame = requestAnimationFrame(render)
      })
      .catch(() => closeRef.current())

    return () => {
      clearTimeout(giveUp)
      cancelAnimationFrame(frame)
      video.pause()
      video.removeEventListener('ended', onEnded)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = overflow
    }
  }, [open])

  if (!open || typeof document === 'undefined') return null

  // Portal to <body> so the overlay escapes the page's stacking context and covers the header.
  return createPortal(
    <div ref={wrap} className="fixed inset-0 z-[100] bg-white">
      <video ref={videoRef} src={SRC} muted playsInline preload="auto" className="hidden" />
      <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full font-mono" />
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
      >
        Close
      </button>
    </div>,
    document.body,
  )
}
