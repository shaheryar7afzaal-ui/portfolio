import { SectionHeading } from './section-heading'

type Role = {
  period: string
  title: string
  org: string
  location: string
  points: string[]
  stack: string[]
}

const ROLES: Role[] = [
  {
    period: '2026 — Present',
    title: 'Software Engineering Intern',
    org: 'Doctor Inbox & Galt Health',
    location: 'Cambridge–Waterloo, ON',
    points: [
      'Built a billing automation bot with Python & PyAutoGUI that maps physician shorthand to OHIP fee/diagnosis codes and auto-submits into PS Suite EMR — cutting manual billing entry ~2–3 hours per physician per day.',
      'Developed a full-stack Django + OpenAI API web app that turns rough SOAP notes into polished clinical documentation and auto-submits notes and billing codes, reducing documentation time by an estimated 30%+.',
      'Architecting a text-based EMR on Django with Google Agent Development Kit (ADK) and local Ollama LLMs to generate government-compliant billing claims — eliminating cloud API costs and keeping patient data fully on-premise.',
    ],
    stack: ['Python', 'Django', 'OpenAI API', 'Ollama', 'Google ADK', 'PyAutoGUI'],
  },
  {
    period: '2026',
    title: 'AI/ML Research Assistant',
    org: 'Florida International University — EPSi Lab',
    location: 'Miami, FL',
    points: [
      'Collaborated with PhD researchers to develop federated learning models on transformer sensor data, preparing the system to scale from 5 million to an incoming 3 billion sensors for NextEra/FPL.',
      'Built and evaluated ML models to predict power outages from sensor data, contributing to grid-failure prediction research ahead of NextEra’s sensor rollout.',
    ],
    stack: ['Python', 'Federated Learning', 'Machine Learning', 'Signal Processing'],
  },
  {
    period: '2025',
    title: 'Dental Technology Assistant',
    org: 'Kincardine Dentistry',
    location: 'Kincardine, ON',
    points: [
      'Assisted in digital dentistry workflows: intraoral scanning, CAD modeling, and SprintRay resin-based 3D printing of night guards and retainers.',
      'Gained hands-on exposure to additive manufacturing tolerances, resin curing, and post-processing in a clinical setting.',
    ],
    stack: ['CAD', 'Intraoral Scanning', '3D Printing'],
  },
]

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="02" kicker="/ experience" title="Where I've worked" />

        <div className="flex flex-col">
          {ROLES.map((role, i) => (
            <div
              key={role.title}
              className="group grid gap-4 border-t border-border py-8 md:grid-cols-[200px_1fr] md:gap-10"
            >
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs uppercase tracking-widest text-primary">{role.period}</span>
                <span className="font-mono text-xs text-muted-foreground">{role.location}</span>
              </div>

              <div>
                <h3 className="text-xl font-medium">
                  {role.title}{' '}
                  <span className="text-muted-foreground">· {role.org}</span>
                </h3>
                <ul className="mt-4 space-y-3">
                  {role.points.map((point, j) => (
                    <li key={j} className="flex gap-3 text-pretty leading-relaxed text-muted-foreground">
                      <span className="mt-2.5 inline-block size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {role.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-card/50 px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
