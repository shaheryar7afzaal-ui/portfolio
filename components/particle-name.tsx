'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const LINES = ['SHAHERYAR', 'AFZAAL']
const URDU_LINES = ['شاہریار افضال']
const SAMPLE_GAP = 4 // px step when reading glyph pixels (smaller = denser)

// Intro is a four-act cardiac sequence:
//   1. a full-width ECG trace sweeps across the screen
//   2. the line gathers into a filled heart
//   3. the heart beats a couple of times
//   4. it bursts into a particle cloud that assembles into the name
const ECG_DUR = 2.0 // full-screen ECG sweep
const GATHER_DUR = 0.85 // line -> heart
const PULSE_DUR = 1.15 // heart beats in place
const EXPLODE_DUR = 0.5 // heart -> scattered cloud
const ASSEMBLE_DUR = 1.8 // cloud -> name
const STAGGER = 0.8 // spread of per-particle assembly delays

const GATHER_END = ECG_DUR + GATHER_DUR
const PULSE_END = GATHER_END + PULSE_DUR
const EXPLODE_END = PULSE_END + EXPLODE_DUR
const FORMED_AT = EXPLODE_END + ASSEMBLE_DUR + STAGGER

const PULSE_AMP = 0.22 // height of the ECG spike (normalized units)
const ECG_BEATS = 5 // number of PQRST complexes traced across the width
const ECG_THICKNESS = 0.018 // vertical scatter so the trace reads as dots
const HEART_BEAT = 0.16 // how much the heart swells on each beat
const IDLE_BEAT = 0.03 // subtle idle heartbeat scale once formed
const IDLE_CYCLE = 1.15 // seconds per idle heartbeat
const TAU = Math.PI * 2

function easeOutCubic(x: number) {
  return 1 - Math.pow(1 - x, 3)
}
function easeInOutCubic(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}
function clamp01(x: number) {
  return x < 0 ? 0 : x > 1 ? 1 : x
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

// A localized PQRST-ish complex centered at d = 0 (d in normalized x units).
// Small Q dip, tall R spike, small S dip, so the sweep reads as a heartbeat.
function qrs(d: number) {
  const w = 0.03
  const u = d / w
  if (u < -3.2 || u > 3.2) return 0
  return (
    Math.exp(-u * u) -
    Math.exp(-(u + 1.1) * (u + 1.1)) * 0.28 -
    Math.exp(-(u - 1.1) * (u - 1.1)) * 0.35
  )
}

// Two-beat "lub-dub" envelope over p in [0,1]: a strong beat, then a lighter one.
function heartbeat(p: number) {
  const b1 = Math.exp(-Math.pow((p - 0.2) / 0.08, 2))
  const b2 = Math.exp(-Math.pow((p - 0.55) / 0.08, 2)) * 0.9
  return b1 + b2
}

type Raster = { pts: Array<[number, number]>; normW: number; normH: number }

/**
 * Rasterizes lines of text to an offscreen canvas and returns the lit pixels as
 * normalized points centered on the origin (x maps roughly to [-0.5, 0.5]).
 * Font auto-scales so the widest line always fits inside the canvas with margin.
 */
function rasterize(
  lines: string[],
  fontOf: (size: number) => string,
  letterSpacing: string,
  direction: 'ltr' | 'rtl',
): Raster {
  const W = 1300
  const H = 620
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.direction = direction
  try {
    // @ts-expect-error letterSpacing is valid on modern canvas contexts
    ctx.letterSpacing = letterSpacing
  } catch {}

  const maxLineWidth = W * 0.84
  let fontSize = 220
  ctx.font = fontOf(fontSize)
  const widest = Math.max(...lines.map((line) => ctx.measureText(line).width))
  if (widest > maxLineWidth) {
    fontSize = Math.floor(fontSize * (maxLineWidth / widest))
    ctx.font = fontOf(fontSize)
  }

  const yPositions =
    lines.length === 1 ? [H * 0.5] : [H * 0.31, H * 0.69]
  lines.forEach((line, i) => ctx.fillText(line, W / 2, yPositions[i]))

  const data = ctx.getImageData(0, 0, W, H).data
  const pts: Array<[number, number]> = []
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (let y = 0; y < H; y += SAMPLE_GAP) {
    for (let x = 0; x < W; x += SAMPLE_GAP) {
      if (data[(y * W + x) * 4] > 128) {
        const nx = (x + (Math.random() - 0.5) * SAMPLE_GAP - W / 2) / W
        const ny = -(y + (Math.random() - 0.5) * SAMPLE_GAP - H / 2) / W
        pts.push([nx, ny])
        if (nx < minX) minX = nx
        if (nx > maxX) maxX = nx
        if (ny < minY) minY = ny
        if (ny > maxY) maxY = ny
      }
    }
  }
  return {
    pts,
    normW: pts.length ? maxX - minX : 1,
    normH: pts.length ? maxY - minY : 1,
  }
}

type Sampled = {
  count: number
  targets: Float32Array // English glyph positions (x,y,z)
  urdu: Float32Array // Urdu glyph positions, index-aligned to targets
  starts: Float32Array // scattered cloud origin (x,y,z)
  hearts: Float32Array // filled-heart positions (x,y,z)
  seeds: Float32Array // per-particle random 0..1 for stagger + drift phase
  normW: number
  normH: number
  urduNormW: number
  urduNormH: number
  hasUrdu: boolean
}

function sampleName(): Sampled {
  const en = rasterize(
    LINES,
    (s) => `900 ${s}px "Arial Black", Arial, sans-serif`,
    '10px',
    'ltr',
  )
  // Arabic script is cursive/joined, so no letter-spacing (it breaks joining).
  const urduFamily =
    getComputedStyle(document.documentElement)
      .getPropertyValue('--font-urdu')
      .trim() || '"Noto Naskh Arabic"'
  const ur = rasterize(
    URDU_LINES,
    (s) => `700 ${s}px ${urduFamily}, "Noto Naskh Arabic", sans-serif`,
    '0px',
    'rtl',
  )

  const count = en.pts.length
  const targets = new Float32Array(count * 3)
  const urdu = new Float32Array(count * 3)
  const starts = new Float32Array(count * 3)
  const hearts = new Float32Array(count * 3)
  const seeds = new Float32Array(count)
  const hasUrdu = ur.pts.length > 0

  for (let i = 0; i < count; i++) {
    const ix = i * 3
    const [nx, ny] = en.pts[i]
    targets[ix] = nx
    targets[ix + 1] = ny
    targets[ix + 2] = (Math.random() - 0.5) * 0.06

    // Map each particle evenly across the Urdu shape (or fall back to English).
    if (hasUrdu) {
      const [ux, uy] = ur.pts[Math.floor((i / count) * ur.pts.length)]
      urdu[ix] = ux
      urdu[ix + 1] = uy
      urdu[ix + 2] = (Math.random() - 0.5) * 0.06
    } else {
      urdu[ix] = nx
      urdu[ix + 1] = ny
      urdu[ix + 2] = 0
    }

    const angle = Math.random() * TAU
    const radius = 0.75 + Math.random() * 0.9
    starts[ix] = Math.cos(angle) * radius * 1.3
    starts[ix + 1] = Math.sin(angle) * radius * 0.8
    starts[ix + 2] = (Math.random() - 0.5) * 1.2

    seeds[i] = Math.random()
  }

  // Filled heart via the implicit curve (x^2 + y^2 - 1)^3 - x^2 y^3 <= 0,
  // rejection-sampled so particles fill the shape, then centered and scaled.
  let hMinX = Infinity
  let hMaxX = -Infinity
  let hMinY = Infinity
  let hMaxY = -Infinity
  const rawX = new Float32Array(count)
  const rawY = new Float32Array(count)
  let filled = 0
  while (filled < count) {
    const x = (Math.random() * 2 - 1) * 1.3
    const y = (Math.random() * 2 - 1) * 1.5
    const v = Math.pow(x * x + y * y - 1, 3) - x * x * Math.pow(y, 3)
    if (v <= 0) {
      rawX[filled] = x
      rawY[filled] = y
      if (x < hMinX) hMinX = x
      if (x > hMaxX) hMaxX = x
      if (y < hMinY) hMinY = y
      if (y > hMaxY) hMaxY = y
      filled++
    }
  }
  const hCx = (hMinX + hMaxX) / 2
  const hCy = (hMinY + hMaxY) / 2
  const heartScale = 0.55 / (hMaxY - hMinY)
  for (let i = 0; i < count; i++) {
    const ix = i * 3
    hearts[ix] = (rawX[i] - hCx) * heartScale
    hearts[ix + 1] = (rawY[i] - hCy) * heartScale
    hearts[ix + 2] = (Math.random() - 0.5) * 0.05
  }

  return {
    count,
    targets,
    urdu,
    starts,
    hearts,
    seeds,
    normW: en.normW,
    normH: en.normH,
    urduNormW: ur.normW,
    urduNormH: ur.normH,
    hasUrdu,
  }
}

function makeSprite() {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 64
  const g = c.getContext('2d')!
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grd.addColorStop(0, 'rgba(255,255,255,1)')
  grd.addColorStop(0.35, 'rgba(255,255,255,0.55)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd
  g.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

export function ParticleName({
  reducedMotion = false,
  lang = 'en',
  onFormed,
}: {
  reducedMotion?: boolean
  lang?: 'en' | 'ur'
  onFormed?: () => void
}) {
  const groupRef = useRef<THREE.Group>(null)
  const pointsRef = useRef<THREE.Points>(null)
  const matRef = useRef<THREE.PointsMaterial>(null)
  const startTime = useRef<number | null>(null)
  const fired = useRef(false)

  const {
    count,
    targets,
    urdu,
    starts,
    hearts,
    seeds,
    normW,
    normH,
    urduNormW,
    urduNormH,
  } = useMemo(sampleName, [])
  const sprite = useMemo(makeSprite, [])
  const { viewport, pointer } = useThree()

  // Smoothly eased blend between English (0) and Urdu (1) target shapes.
  const mix = useRef(0)
  const mixTarget = useRef(0)
  useEffect(() => {
    mixTarget.current = lang === 'ur' ? 1 : 0
  }, [lang])

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      if (reducedMotion) {
        arr[ix] = targets[ix]
        arr[ix + 1] = targets[ix + 1]
        arr[ix + 2] = targets[ix + 2]
      } else {
        arr[ix] = (seeds[i] - 0.5) * 1.4
        arr[ix + 1] = (seeds[i] - 0.5) * 0.01
        arr[ix + 2] = 0
      }
    }
    return arr
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  useFrame((state) => {
    if (startTime.current === null) startTime.current = state.clock.elapsedTime
    const t = state.clock.elapsedTime - startTime.current

    const formed = reducedMotion || t > FORMED_AT

    // Ease the language blend toward its target once we're morphing.
    mix.current = lerp(mix.current, mixTarget.current, 0.06)
    const m = mix.current

    // Fit to the viewport with generous margins; blend the fit between the
    // English and Urdu shapes so whichever is showing stays framed.
    const spreadEn = Math.min(
      (viewport.width * 0.66) / normW,
      (viewport.height * 0.56) / normH,
    )
    const spreadUr = Math.min(
      (viewport.width * 0.66) / urduNormW,
      (viewport.height * 0.4) / urduNormH,
    )
    const spread = lerp(spreadEn, spreadUr, m)

    const geom = pointsRef.current?.geometry
    if (!geom) return
    const pos = geom.attributes.position.array as Float32Array

    const drift = formed ? 1 : 0
    const lineHalf = ((viewport.width / 2) / spread) * 0.98
    const sweepX = lerp(-lineHalf - 0.1, lineHalf + 0.1, clamp01(t / ECG_DUR))
    const beat =
      t >= GATHER_END && t < PULSE_END
        ? 1 + HEART_BEAT * heartbeat((t - GATHER_END) / PULSE_DUR)
        : 1

    for (let i = 0; i < count; i++) {
      const seed = seeds[i]
      const ix = i * 3
      const iy = ix + 1
      const iz = ix + 2

      // Where this particle belongs in the final wordmark (English/Urdu blend).
      const fx = lerp(targets[ix], urdu[ix], m)
      const fy = lerp(targets[iy], urdu[iy], m)
      const fz = lerp(targets[iz], urdu[iz], m)

      let nx: number
      let ny: number
      let nz: number

      const lineX = (seed - 0.5) * 2 * lineHalf

      // Static ECG rhythm strip: repeating PQRST complexes across the width,
      // with a little vertical scatter so the trace reads as distinct dots
      // (same particle look as the heart and name) rather than a solid line.
      const period = (2 * lineHalf) / ECG_BEATS
      const phase = lineX - Math.round(lineX / period) * period
      const ecgThick = starts[iz] * ECG_THICKNESS
      const ecgY = qrs(phase) * PULSE_AMP + ecgThick

      if (reducedMotion) {
        nx = fx
        ny = fy
        nz = fz
      } else if (t < ECG_DUR) {
        // Reveal the trace left-to-right; unreached dots wait on the baseline.
        nx = lineX
        ny = lineX <= sweepX ? ecgY : ecgThick
        nz = 0
      } else if (t < GATHER_END) {
        const gp = easeInOutCubic(clamp01((t - ECG_DUR) / GATHER_DUR))
        nx = lerp(lineX, hearts[ix], gp)
        ny = lerp(ecgY, hearts[iy], gp)
        nz = lerp(0, hearts[iz], gp)
      } else if (t < PULSE_END) {
        nx = hearts[ix] * beat
        ny = hearts[iy] * beat
        nz = hearts[iz]
      } else if (t < EXPLODE_END) {
        const ep = easeOutCubic(clamp01((t - PULSE_END) / EXPLODE_DUR))
        nx = lerp(hearts[ix], starts[ix], ep)
        ny = lerp(hearts[iy], starts[iy], ep)
        nz = lerp(hearts[iz], starts[iz], ep)
      } else if (t < FORMED_AT) {
        let p = clamp01((t - EXPLODE_END - seed * STAGGER) / ASSEMBLE_DUR)
        p = easeOutCubic(p)
        nx = lerp(starts[ix], fx, p)
        ny = lerp(starts[iy], fy, p)
        nz = lerp(starts[iz], fz, p)
      } else {
        nx = fx
        ny = fy
        nz = fz
      }

      if (drift) {
        const ph = seed * TAU
        nx += Math.sin(t * 0.6 + ph) * 0.004
        ny += Math.cos(t * 0.5 + ph) * 0.004
        nz += Math.sin(t * 0.4 + ph) * 0.02
      }

      pos[ix] = nx * spread
      pos[iy] = ny * spread
      pos[iz] = nz * spread
    }
    geom.attributes.position.needsUpdate = true

    if (matRef.current) matRef.current.size = spread * 0.007

    const g = groupRef.current
    if (g) {
      // Idle "lub-dub" heartbeat: the whole wordmark gently swells on a
      // cardiac rhythm once it has formed.
      if (formed) {
        const bp = (((t - FORMED_AT) % IDLE_CYCLE) + IDLE_CYCLE) % IDLE_CYCLE
        const pulse = 1 + IDLE_BEAT * heartbeat(bp / IDLE_CYCLE)
        g.scale.setScalar(pulse)
      }
      const targetRotY = formed ? pointer.x * 0.12 : 0
      const targetRotX = formed ? -pointer.y * 0.08 : 0
      g.rotation.y = lerp(g.rotation.y, targetRotY, 0.04)
      g.rotation.x = lerp(g.rotation.x, targetRotX, 0.04)
    }

    if (!fired.current && (reducedMotion || t > FORMED_AT)) {
      fired.current = true
      onFormed?.()
    }
  })

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={matRef}
          map={sprite}
          color="#e6e6e6"
          size={0.05}
          sizeAttenuation
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.9}
        />
      </points>
    </group>
  )
}
