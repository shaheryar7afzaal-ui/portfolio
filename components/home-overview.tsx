import { ArrowUpRight } from 'lucide-react'
import { Favourites } from '@/components/favourites'
import { SalzburgBackground } from '@/components/salzburg-background'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/links'

const INLINE_LINK =
  'text-foreground underline decoration-foreground/25 decoration-2 underline-offset-[6px] transition-colors hover:decoration-foreground'

const LINKS = [
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'LinkedIn', href: LINKEDIN_URL },
  { label: 'Email', href: `mailto:${EMAIL}` },
]

export function HomeOverview() {
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-[47rem] px-6 pb-24 pt-32 md:pt-40">
      {/* The Salzburg photo, redrawn in 0s and 1s, fixed behind the page. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <SalzburgBackground />
        {/* A soft white band behind the reading column keeps the text clear; the photo stays sharp at the sides. */}
        <div className="absolute inset-0 bg-white/60 md:bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.78)_calc(50%_-_25rem),rgba(255,255,255,0.78)_calc(50%_+_25rem),rgba(255,255,255,0)_100%)] md:bg-transparent" />
      </div>
      <p className="pointer-events-none fixed bottom-4 left-4 z-10 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/70 md:bottom-8 md:left-10 rounded bg-white/85 px-2 py-1">
        Salzburg, Austria · 2023
      </p>

      <section aria-label="Introduction" className="relative z-10 [text-shadow:0_0_10px_#fff,0_0_3px_#fff]">
        <div className="flex flex-col gap-6 text-[1.2rem] leading-[1.75] text-foreground/70 sm:text-[1.35rem]">
          <p>
            I&rsquo;m a software engineer at{' '}
            <a className={INLINE_LINK} href="https://www.baycrest.org" target="_blank" rel="noopener noreferrer">
              Baycrest
            </a>
            , building technology for aging and brain health.
          </p>
          <p>
            I study Biomedical Engineering at the{' '}
            <a className={INLINE_LINK} href="https://uwaterloo.ca" target="_blank" rel="noopener noreferrer">
              University of Waterloo
            </a>
            . I&rsquo;m interested in physical AI, health tech, and machine learning for brain-computer interfaces.
          </p>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-3">
          {LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                className="group inline-flex items-center gap-1.5 text-lg text-foreground"
              >
                {label}
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>

        <Favourites />
      </section>
    </main>
  )
}
