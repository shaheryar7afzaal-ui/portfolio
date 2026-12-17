import Image from 'next/image'
import Link from 'next/link'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/links'

const FEATURED_PROJECTS = [
  {
    name: 'Aside',
    category: 'Accessible education',
    media: 'video' as const,
    src: '/projects/aside.mp4',
  },
  {
    name: 'CareGuide RAG Assistant',
    category: 'Healthcare AI',
    media: 'image' as const,
    src: '/projects/careguide-screenshot.png',
    alt: 'CareGuide caregiving assistant interface',
  },
  {
    name: 'AI Chat Code Runner',
    category: 'Developer tools',
    media: 'image' as const,
    src: '/projects/code-runner-demo-poster.jpg',
    alt: 'Code runner browser extension in use',
  },
  {
    name: 'Healthcare Gesture Control',
    category: 'Human-computer interaction',
    media: 'image' as const,
    src: '/projects/gesture-demo-poster.jpg',
    alt: 'Gesture control project demonstration',
  },
]

export function HomeShowcase() {
  return (
    <main className="min-h-dvh bg-background pb-16 pt-24 text-foreground md:pb-24 md:pt-28">
      <div className="mx-auto w-full max-w-[1080px] px-6 md:px-10">
        <section aria-labelledby="home-intro" className="max-w-4xl">
          <h1 id="home-intro" className="sr-only">Shaheryar Afzaal</h1>
          <p className="text-pretty text-xl leading-relaxed tracking-tight md:text-2xl">
            I&apos;m a Biomedical Engineering student at the University of Waterloo, building software and AI for real-world problems.
          </p>
          <p className="mt-5 text-pretty text-xl leading-relaxed tracking-tight md:text-2xl">
            I work across healthcare, accessibility, and developer tools. Take a look at some of the things I&apos;ve been building.
          </p>
          <p className="mt-7 text-lg leading-relaxed text-muted-foreground md:text-xl">
            Find me on{' '}
            <a className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground" href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>
            {' '}and{' '}
            <a className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground" href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
            , or reach me via{' '}
            <a className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground" href={`mailto:${EMAIL}`}>email</a>.
          </p>
        </section>

        <section aria-label="Selected projects" className="mt-12 md:mt-14">
          <ul className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 md:gap-y-10">
            {FEATURED_PROJECTS.map((project) => (
              <li key={project.name}>
                <Link href="/projects" aria-label={`${project.name}, view all projects`} className="group block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 focus-visible:ring-offset-background">
                  <div className="relative aspect-[1.5] overflow-hidden rounded-xl bg-muted">
                    {project.media === 'video' ? (
                      <video
                        aria-hidden="true"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      >
                        <source src={project.src} type="video/mp4" />
                      </video>
                    ) : (
                      <Image
                        src={project.src}
                        alt={project.alt}
                        fill
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4 text-base md:text-lg">
                    <span className="text-foreground">{project.name}</span>
                    <span className="shrink-0 text-muted-foreground">{project.category}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-right">
            <Link href="/projects" className="text-base text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground">
              View all projects
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
