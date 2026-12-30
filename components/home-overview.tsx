import Link from 'next/link'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/links'

const ENTRIES = [
  {
    title: 'Building an OHIP MCEDT Client: How I Got Through Ontario’s Conformance Environment',
    kind: 'Fieldnote',
    href: '/writing/ohip-mcedt-client',
  },
  {
    title: 'WatoLink Motor Imagery Decoding: Technical Report',
    kind: 'Fieldnote',
    href: '/writing/watolink-motor-imagery',
  },
  {
    title: 'Aside: Voice-driven teaching whiteboard',
    kind: 'Project',
    href: '/projects',
  },
  {
    title: 'CareGuide RAG Assistant',
    kind: 'Project',
    href: '/projects',
  },
  {
    title: 'AI Chat Code Runner',
    kind: 'Project',
    href: '/projects',
  },
  {
    title: 'Healthcare Gesture Control',
    kind: 'Project',
    href: '/projects',
  },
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

      <section aria-labelledby="home-work-heading" className="mt-14 sm:mt-16">
        <h1 id="home-work-heading" className="text-lg text-muted-foreground sm:text-xl">
          Fieldnotes &amp; projects
        </h1>
        <ul className="mt-4 flex flex-col gap-1">
          {ENTRIES.map((entry) => (
            <li key={entry.title} className="group">
              <Link
                href={entry.href}
                className="flex min-h-14 items-center justify-between gap-6 py-3 text-lg transition-colors hover:text-muted-foreground sm:text-xl"
              >
                <span className="font-medium leading-snug">{entry.title}</span>
                <span className="shrink-0 text-sm text-muted-foreground sm:text-base">{entry.kind}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
