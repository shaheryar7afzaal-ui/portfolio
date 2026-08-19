import { Activity, LineChart, Hand } from 'lucide-react'
import { SectionHeading } from './section-heading'

type Project = {
  icon: typeof Activity
  name: string
  tag: string
  description: string
  highlights: string[]
  stack: string[]
}

const PROJECTS: Project[] = [
  {
    icon: LineChart,
    name: 'Stock Trading Simulator',
    tag: 'Full-Stack',
    description:
      'A multi-user trading platform with authenticated accounts, live pricing for 1,000+ securities, automated portfolio valuation, and buy/sell execution with full trade history.',
    highlights: [
      'Real-time pricing via Yahoo Finance API',
      '10+ dynamic pages with live charting & analytics',
      'Relational DB architecture for transactions',
    ],
    stack: ['Django', 'SQLite', 'Bootstrap', 'Chart.js'],
  },
  {
    icon: Hand,
    name: 'Healthcare Gesture-Control System',
    tag: 'Computer Vision',
    description:
      'A real-time CV application enabling fully hands-free computer interaction through hand-gesture recognition — built to eliminate physical input devices in sterile clinical environments.',
    highlights: [
      'Cursor control, clicking, scrolling & multi-screen nav',
      'Sub-50ms gesture response latency',
      'Reduces glove removal mid-procedure',
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe'],
  },
  {
    icon: Activity,
    name: "Parkinson's Assistive Device",
    tag: 'Hardware / Design',
    description:
      'Mechanical prototyping of a magnetic assistive device to improve fine-motor accessibility for people with Parkinson’s disease, from stakeholder pain points to measurable engineering requirements.',
    highlights: [
      'Wearable & handheld concepts iterated in SolidWorks',
      'Evaluated magnet strength, ergonomics & user force',
      'Requirements via benchmarking, SWOT & QFD',
    ],
    stack: ['SolidWorks', 'User-Centered Design', 'Usability Testing'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="03" kicker="/ selected work" title="Things I've built" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col rounded-lg border border-border bg-card/50 p-6 transition-colors hover:border-primary/40"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
                  <project.icon className="size-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {project.tag}
                </span>
              </div>

              <h3 className="text-lg font-medium">{project.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

              <ul className="mt-4 space-y-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-xs leading-relaxed text-muted-foreground">
                    <span className="mt-1.5 inline-block size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
