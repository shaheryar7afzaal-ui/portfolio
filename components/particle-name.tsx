'use client'

import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const LINES = ['SHAHERYAR', 'AFZAAL']
const SAMPLE_GAP = 4 // px step when reading glyph pixels (smaller = denser)

// Intro is a cardiac sequence: a resting monitor flatline, an ECG spike that
// sweeps across and pushes the particles off the line, a brief scatter, then
// the particles reassemble into the name.
const FLAT_DUR = 1.0 // seconds the resting flatline holds while the pulse sweeps
const BURST_DUR = 0.5 // seconds for a particle to leave the line into the cloud
const BURST_DELAY_MAX = 0.3 // extra stagger so the left side scatters first
const ASSEMBLE_START = FLAT_DUR + BURST_DUR + BURST_DELAY_MAX
const DURATION = 2.0 // seconds for a particle to travel from cloud to letter
const STAGGER = 0.9 // spread of per-particle assembly start delays
const FORMED_AT = ASSEMBLE_START + DURATION + STAGGER
const PULSE_AMP = 0.17 // height of the ECG spike in normalized units
const TAU = Math.PI * 2

function easeOutCubic(x: number) {
  return 1 - Math.pow(1 - x, 3)
}
function clamp01(x: number) {
  return x < 0 ? 0 : x > 1 ? 1 : x
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

// A localized PQRST-ish complex centered at d = 0 (d measured in normalized x
// units). Small Q dip, tall R spike, small S dip, so the sweep clearly reads as
// a heartbeat rather than a generic bump.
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

type Sampled = {
  count: number
  targets: Float32Array // normalized glyph positions (x,y,z)
  starts: Float32Array // scattered cloud origin (x,y,z)
  seeds: Float32Array // per-particle random 0..1 for stagger + drift phase
  normW: number
  normH: number
}

/**
 * Rasterizes the name to an offscreen canvas, reads the glyph pixels, and turns
 * them into normalized 3D target positions. Each target gets a random start
 * point in a large surrounding cloud so the field can fly in and assemble.
 */
function sampleName(): Sampled {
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
  try {
    // @ts-expect-error letterSpacing is valid on modern canvas contexts
    ctx.letterSpacing = '10px'
  } catch {}

  // Auto-size the font so the widest line fits inside the canvas with margin,
  // otherwise long lines like "SHAHERYAR" get clipped at the canvas edge and
  // lose their outer letters before we ever sample them.
  const maxLineWidth = W * 0.86
  let fontSize = 220
  ctx.font = `900 ${fontSize}px "Arial Black", Arial, sans-serif`
  const widest = Math.max(...LINES.map((line) => ctx.measureText(line).width))
  if (widest > maxLineWidth) {
    fontSize = Math.floor(fontSize * (maxLineWidth / widest))
    ctx.font = `900 ${fontSize}px "Arial Black", Arial, sans-serif`
  }

  const yPositions = [H * 0.31, H * 0.69]
  LINES.forEach((line, i) => ctx.fillText(line, W / 2, yPositions[i]))

  const data = ctx.getImageData(0, 0, W, H).data
  const xs: number[] = []
  const ys: number[] = []
  for (let y = 0; y < H; y += SAMPLE_GAP) {
    for (let x = 0; x < W; x += SAMPLE_GAP) {
      const alpha = data[(y * W + x) * 4]
      if (alpha > 128) {
        // jitter within the sampling cell so the fill looks organic, not gridded
        xs.push(x + (Math.random() - 0.5) * SAMPLE_GAP)
        ys.push(y + (Math.random() - 0.5) * SAMPLE_GAP)
      }
    }
  }

  const count = xs.length
  const targets = new Float32Array(count * 3)
  const starts = new Float32Array(count * 3)
  const seeds = new Float32Array(count)

  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity

  for (let i = 0; i < count; i++) {
    // normalize so width maps roughly to [-0.5, 0.5], aspect-correct via /W
    const nx = (xs[i] - W / 2) / W
    const ny = -(ys[i] - H / 2) / W
    const nz = (Math.random() - 0.5) * 0.06
    targets[i * 3] = nx
    targets[i * 3 + 1] = ny
    targets[i * 3 + 2] = nz

    // scattered origin: a wide, slightly flattened cloud around the wordmark
    const angle = Math.random() * TAU
    const radius = 0.75 + Math.random() * 0.9
    starts[i * 3] = Math.cos(angle) * radius * 1.3
    starts[i * 3 + 1] = Math.sin(angle) * radius * 0.8
    starts[i * 3 + 2] = (Math.random() - 0.5) * 1.2

    seeds[i] = Math.random()

    if (nx < minX) minX = nx
    if (nx > maxX) maxX = nx
    if (ny < minY) minY = ny
    if (ny > maxY) maxY = ny
  }

  return {
    count,
    targets,
    starts,
    seeds,
    normW: maxX - minX,
    normH: maxY - minY,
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
  const tex = new THREE.CanvasTexture(c)
  return tex
}

export function ParticleName({
  reducedMotion = false,
  onFormed,
}: {
  reducedMotion?: boolean
  onFormed?: () => void
}) {
  const groupRef = useRef<THREE.Group>(null)
  const pointsRef = useRef<THREE.Points>(null)
  const matRef = useRef<THREE.PointsMaterial>(null)
  const startTime = useRef<number | null>(null)
  const fired = useRef(false)

  const { count, targets, starts, seeds, normW, normH } = useMemo(sampleName, [])
  const sprite = useMemo(makeSprite, [])
  const { viewport, pointer } = useThree()

  // Live position buffer we mutate every frame. Start on the resting flatline
  // (unless reduced motion, which drops straight to the formed name).
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      if (reducedMotion) {
        arr[ix] = targets[ix]
        arr[ix + 1] = targets[ix + 1]
        arr[ix + 2] = targets[ix + 2]
      } else {
        arr[ix] = targets[ix] // spread along the name's horizontal extent
        arr[ix + 1] = (seeds[i] - 0.5) * 0.008 // hairline jitter around y = 0
        arr[ix + 2] = 0
      }
    }
    return arr
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  useFrame((state) => {
    if (startTime.current === null) startTime.current = state.clock.elapsedTime
    const t = state.clock.elapsedTime - startTime.current

    // Fit the wordmark to the viewport with generous margins so it never clips
    // at the edges: width usually binds, cap by height too.
    const spread = Math.min(
      (viewport.width * 0.6) / normW,
      (viewport.height * 0.52) / normH,
    )

    const geom = pointsRef.current?.geometry
    if (!geom) return
    const pos = geom.attributes.position.array as Float32Array

    const formed = reducedMotion || t > FORMED_AT
    const drift = formed ? 1 : 0

    // Pulse sweeps left -> right across the resting line during the flatline.
    const halfW = normW / 2
    const sweepX = lerp(-halfW - 0.05, halfW + 0.05, clamp01(t / FLAT_DUR))

    for (let i = 0; i < count; i++) {
      const seed = seeds[i]
      const ix = i * 3
      const iy = ix + 1
      const iz = ix + 2

      let nx: number
      let ny: number
      let nz: number

      if (reducedMotion) {
        nx = targets[ix]
        ny = targets[iy]
        nz = targets[iz]
      } else if (t < FLAT_DUR) {
        // Phase 1 - resting flatline with an ECG spike sweeping across it.
        const lx = targets[ix]
        nx = lx
        ny = (seed - 0.5) * 0.008 + qrs(lx - sweepX) * PULSE_AMP
        nz = 0
      } else if (t < ASSEMBLE_START) {
        // Phase 2 - the beat pushes particles off the line into the cloud,
        // left side first so the scatter follows the sweep.
        const lx = targets[ix]
        const xNorm = clamp01(lx / normW + 0.5) // 0 at left edge, 1 at right
        const delay = xNorm * BURST_DELAY_MAX
        const bp = easeOutCubic(clamp01((t - FLAT_DUR - delay) / BURST_DUR))
        nx = lerp(lx, starts[ix], bp)
        ny = lerp((seed - 0.5) * 0.008, starts[iy], bp)
        nz = lerp(0, starts[iz], bp)
      } else {
        // Phase 3 - reassemble from the scattered cloud into the name.
        let p = clamp01((t - ASSEMBLE_START - seed * STAGGER) / DURATION)
        p = easeOutCubic(p)
        nx = lerp(starts[ix], targets[ix], p)
        ny = lerp(starts[iy], targets[iy], p)
        nz = lerp(starts[iz], targets[iz], p)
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

    // Gentle parallax toward the cursor once assembled.
    const g = groupRef.current
    if (g) {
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
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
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
