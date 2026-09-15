import { cn } from '@/lib/utils'

/**
 * The one cursive name mark, shared between the intro overlay and the hero so
 * the same visual can persist across the Phase 1 handoff via a Framer layoutId.
 * The url(#ink-roughen) filter (defined once in SiteShell) gives it a subtle
 * hand-drawn ink wobble instead of a clean printed-font look.
 */
export function SignatureMark({
  className,
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <span
      className={cn('font-script leading-none tracking-tight select-none', className)}
      style={{ filter: 'url(#ink-roughen)', ...style }}
    >
      Shaheryar Afzaal
    </span>
  )
}
