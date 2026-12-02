import { GITHUB_URL } from '@/lib/links'
import { Reveal } from './reveal'

type Project = {
  name: string
  description: string
  link?: string
}

const PROJECTS: Project[] = [
  {
    name: 'Aside',
    description:
      'Voice-driven teaching whiteboard for educators with limited hand mobility that turns live speech, PDFs and annotations into study notes. Winner, Best Use of Gemini API at BioHacks 2026.',
  },
  {
    name: 'CareGuide RAG Assistant',
    description:
      "Retrieval-augmented assistant that answers family caregivers' questions only from vetted guides, in plain language, citing the exact page and deferring to a doctor when unsure.",
  },
  {
    name: 'AI Chat Code Runner',
    description:
      'Chrome extension that runs Python (via WebAssembly) and JavaScript in sandboxed workers right inside AI chat sites, and sends the output back to the chat in one click.',
  },
  {
    name: 'Stock Trading Simulator',
    description:
      'Multi-user Django trading platform with live pricing for 1,000+ securities, automated portfolio valuation, and buy and sell execution with full trade history.',
  },
  {
    name: 'Healthcare Gesture Control',
    description:
      'Real-time hand-gesture recognition for hands-free cursor control and navigation, so clinicians never break sterility mid-procedure. Sub-50 ms response latency.',
  },
]

export function Projects() {
  return (
    <section id="work" aria-labelledby="projects-heading" className="bg-background py-20 text-foreground md:py-28">
      <div className="mx-auto w-full max-w-3xl px-6 md:px-10">
        <h1
          id="projects-heading"
          className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground"
        >
          Projects
        </h1>

        <ul className="mt-12 flex flex-col gap-10">
          {PROJECTS.map((project) => (
            <li key={project.name}>
              <Reveal>
                <a
                  href={project.link ?? GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {project.name}
                  <span className="sr-only">{' (opens in a new tab)'}</span>
                </a>
                <p className="mt-2 text-pretty text-lg leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
