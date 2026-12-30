import { Music2, Play, SkipBack, SkipForward } from 'lucide-react'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/links'

const GOATS = ['Jared McCain', 'Steph Curry', 'Josh Allen', 'Connor McDavid', 'Cale Makar']

export function HomeOverview() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-5xl px-6 pb-20 pt-28 text-foreground sm:px-8 md:pt-32">
      <section aria-label="Introduction" className="max-w-[46rem]">
        <p className="text-xl leading-relaxed sm:text-2xl">
          I study Biomedical Engineering at the University of Waterloo.
        </p>
        <p className="mt-5 text-xl leading-relaxed sm:text-2xl">
          I build software for healthcare and brain health, and research machine learning for brain-computer interfaces.
        </p>
        <p className="mt-5 text-xl leading-relaxed sm:text-2xl">
          Find me on{' '}
          <a className="underline decoration-border underline-offset-4 transition-colors hover:text-muted-foreground" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{' '}
          or{' '}
          <a className="underline decoration-border underline-offset-4 transition-colors hover:text-muted-foreground" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          , or say hi over{' '}
          <a className="underline decoration-border underline-offset-4 transition-colors hover:text-muted-foreground" href={`mailto:${EMAIL}`}>
            email
          </a>
          .
        </p>
      </section>

      <section id="favourites" aria-labelledby="favourites-heading" className="mt-14 scroll-mt-24 sm:mt-16">
        <h1 id="favourites-heading" className="text-lg text-muted-foreground sm:text-xl">
          Favourites
        </h1>
        <ul className="mt-4 flex flex-col gap-5">
          <li className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <span className="text-lg font-medium leading-snug sm:text-xl">Favourite song</span>
            <div className="flex w-full flex-col items-center gap-4 sm:w-80">
              <div className="flex w-full items-center justify-center gap-6">
                <button
                  type="button"
                  disabled
                  aria-label="Previous track unavailable"
                  className="grid size-9 place-items-center text-muted-foreground disabled:opacity-50"
                >
                  <SkipBack aria-hidden="true" className="size-5 fill-current" />
                </button>
                <a
                  href="https://open.spotify.com/track/3t8pnImpBpOwxdtYBpKvA9"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Play The Motion by Drake on Spotify"
                  title="Play on Spotify"
                  className="group relative grid size-28 shrink-0 place-items-center overflow-hidden rounded-full shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        'url("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Wzvi79M8pmvwh2Kv4DVdCdAf3UuasR.png")',
                      backgroundPosition: '50% 29%',
                      backgroundSize: '343% 230%',
                    }}
                  />
                  <span className="relative grid size-9 place-items-center rounded-full border border-foreground/15 bg-background/90 text-foreground opacity-90 transition-opacity group-hover:opacity-100">
                    <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
                  </span>
                </a>
                <button
                  type="button"
                  disabled
                  aria-label="Next track unavailable"
                  className="grid size-9 place-items-center text-muted-foreground disabled:opacity-50"
                >
                  <SkipForward aria-hidden="true" className="size-5 fill-current" />
                </button>
              </div>
              <a
                href="https://open.spotify.com/track/3t8pnImpBpOwxdtYBpKvA9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base font-medium tracking-wide transition-colors hover:text-muted-foreground"
              >
                <Music2 aria-hidden="true" className="size-4" />
                The Motion — Drake
                <span className="sr-only"> (opens Spotify in a new tab)</span>
              </a>
            </div>
          </li>

          <li className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <span className="text-lg font-medium leading-snug sm:text-xl">Favourite show</span>
            <span className="text-base sm:text-lg">How I Met Your Mother</span>
          </li>

          <li className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <span className="text-lg font-medium leading-snug sm:text-xl">Favourite movie</span>
            <span className="text-base sm:text-lg">Cars 2</span>
          </li>

          <li className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <span className="text-lg font-medium leading-snug sm:text-xl">My GOATs</span>
            <ul className="flex max-w-xl flex-wrap gap-x-2 text-base leading-relaxed sm:justify-end sm:text-lg">
              {GOATS.map((goat, index) => (
                <li key={goat}>
                  {goat}{index < GOATS.length - 1 ? ',' : ''}
                </li>
              ))}
            </ul>
          </li>

          <li className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <span className="text-lg font-medium leading-snug sm:text-xl">My hometown</span>
            <span className="text-base sm:text-lg">Kincardine</span>
          </li>
        </ul>
      </section>
    </main>
  )
}
