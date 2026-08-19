import { cn } from '@/lib/utils'

// A repeating ECG / vital-sign waveform. One heartbeat pattern tiled across the width.
const HEARTBEAT =
  'l 24 0 l 6 -4 l 6 8 l 6 -4 l 10 0 l 5 -34 l 6 64 l 6 -30 l 12 0 l 6 -6 l 6 6 l 30 0'

function buildPath(repeats: number, baseline: number) {
  let d = `M 0 ${baseline}`
  for (let i = 0; i < repeats; i++) {
    d += ` ${HEARTBEAT}`
  }
  return d
}

export function EcgLine({
  className,
  width = 1200,
  height = 80,
  strokeWidth = 2,
}: {
  className?: string
  width?: number
  height?: number
  strokeWidth?: number
}) {
  const baseline = height / 2
  const repeats = Math.ceil(width / 129) + 1
  const d = buildPath(repeats, baseline)

  return (
    <svg
      className={cn('w-full', className)}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {/* faint full baseline */}
      <line
        x1={0}
        y1={baseline}
        x2={width}
        y2={baseline}
        stroke="currentColor"
        strokeWidth={1}
        className="text-border"
      />
      <path
        d={d}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ecg-trace text-primary"
        style={{ ['--ecg-len' as string]: width }}
      />
    </svg>
  )
}
