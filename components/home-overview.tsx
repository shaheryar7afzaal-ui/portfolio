import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/links'

const FAVOURITES = [
  { title: 'Favourite song', placeholder: 'Add your favourite song' },
  { title: 'Favourite show', placeholder: 'Add your favourite show' },
  { title: 'Favourite movie', placeholder: 'Add your favourite movie' },
  { title: 'My GOATs', placeholder: 'Add your all-time greats' },
  { title: 'My hometown', placeholder: 'Add your hometown' },
]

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
        <ul className="mt-4 flex flex-col gap-1">
          {FAVOURITES.map((item) => (
            <li key={item.title} className="flex min-h-14 flex-col justify-center gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <span className="text-lg font-medium leading-snug sm:text-xl">{item.title}</span>
              <span className="text-sm text-muted-foreground sm:text-base">{item.placeholder}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
