import Image from 'next/image'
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
          <li className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <span className="text-lg font-medium leading-snug sm:text-xl">Favourite song</span>
            <iframe
              title="Play The Motion by Drake on Spotify"
              src="https://open.spotify.com/embed/track/3t8pnImpBpOwxdtYBpKvA9?utm_source=generator&theme=0"
              width="320"
              height="80"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="h-20 w-full max-w-80 rounded-md border-0 sm:shrink-0"
            />
          </li>

          <li className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <span className="text-lg font-medium leading-snug sm:text-xl">Favourite show</span>
            <div className="flex items-center gap-4">
              <span className="text-base sm:text-lg">How I Met Your Mother</span>
              <Image
                src="https://image.tmdb.org/t/p/w342/b34jPzmB0wZy7EjUZoleXOl2RRI.jpg"
                alt="How I Met Your Mother series poster"
                width={56}
                height={84}
                unoptimized
                className="h-20 w-14 rounded-sm object-cover"
              />
            </div>
          </li>

          <li className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <span className="text-lg font-medium leading-snug sm:text-xl">Favourite movie</span>
            <div className="flex items-center gap-4">
              <span className="text-base sm:text-lg">Cars 2</span>
              <Image
                src="https://image.tmdb.org/t/p/w342/okIz1HyxeVOMzYwwHUjH2pHi74I.jpg"
                alt="Cars 2 theatrical poster"
                width={56}
                height={84}
                unoptimized
                className="h-20 w-14 rounded-sm object-cover"
              />
            </div>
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
