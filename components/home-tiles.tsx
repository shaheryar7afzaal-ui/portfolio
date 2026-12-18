import Link from 'next/link'

type HomeTilesProps = {
  experienceTag: string
  projectsTag: string
}

const TEXTURE = Array.from({ length: 14 }, (_, row) =>
  Array.from({ length: 58 }, (_, column) => ((row * 7 + column * 11) % 5 === 0 ? '#' : (row + column) % 3 === 0 ? '0' : '.')).join(''),
).join('\n')

const TILES = [
  { href: '/experience', label: 'Experience', tagKey: 'experienceTag' as const },
  { href: '/projects', label: 'Projects', tagKey: 'projectsTag' as const },
]

export function HomeTiles({ experienceTag, projectsTag }: HomeTilesProps) {
  const tags = { experienceTag, projectsTag }

  return (
    <section aria-label="Explore" className="relative z-10 mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
      {TILES.map((tile) => (
        <div key={tile.href} className="min-w-0">
          <Link
            href={tile.href}
            aria-label={`View ${tile.label}`}
            className="group relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[20px] border border-border bg-tile px-5 text-tile-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            <pre
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden font-mono text-[8px] leading-[1.15] text-tile-texture transition-colors duration-300 group-hover:text-tile-texture-hover"
            >
              {TEXTURE}
            </pre>
            <span className="relative z-10 text-center text-[40px] font-medium leading-none tracking-tight transition-transform duration-300 group-hover:scale-[1.01]">
              {tile.label}
            </span>
          </Link>
          <div className="relative z-10 mt-3 flex items-center justify-between gap-3 bg-background text-sm">
            <span className="text-foreground">{tile.label}</span>
            <span className="text-muted-foreground">{tags[tile.tagKey]}</span>
          </div>
        </div>
      ))}
    </section>
  )
}
