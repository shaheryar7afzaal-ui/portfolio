import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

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
    period: '2026 to Present',
    title: 'Software Engineering Intern',
    org: 'Doctor Inbox & Galt Health',
    location: 'Cambridge / Waterloo, ON',
    points: [
      'Built a billing automation bot with Python and PyAutoGUI that maps physician shorthand to OHIP fee and diagnosis codes and auto-submits into PS Suite EMR, cutting manual billing entry by roughly 2 to 3 hours per physician each day.',
      'Developed a full-stack Django and OpenAI API web app that turns rough SOAP notes into polished clinical documentation and auto-submits notes and billing codes, reducing documentation time by an estimated 30 percent or more.',
      'Architecting a text-based EMR on Django with the Google Agent Development Kit and local Ollama LLMs to generate government-compliant billing claims, eliminating cloud API costs and keeping patient data fully on-premise.',
    ],
    stack: ['Python', 'Django', 'OpenAI API', 'Ollama', 'Google ADK', 'PyAutoGUI'],
  },
  {
    period: '2026',
    title: 'AI/ML Research Assistant',
    org: 'Florida International University, EPSi Lab',
    location: 'Miami, FL',
    points: [
      'Collaborated with PhD researchers to develop federated learning models on transformer sensor data, preparing the system to scale from 5 million to an incoming 3 billion sensors for NextEra and FPL.',
      'Built and evaluated ML models to predict power outages from sensor data, contributing to grid-failure prediction research ahead of the NextEra sensor rollout.',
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
    <section id="experience" className="scroll-mt-24 bg-background py-28 md:py-44">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading kicker="Experience" title="Where I've worked" className="mb-20" />

        <div className="flex flex-col">
          {ROLES.map((role) => (
            <Reveal key={role.title}>
              <div className="grid gap-6 border-t border-border py-12 md:grid-cols-[240px_1fr] md:gap-12">
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-foreground">{role.period}</span>
                  <span className="text-sm text-muted-foreground">{role.location}</span>
                </div>

                <div>
                  <h3 className="text-2xl font-medium tracking-tight">{role.title}</h3>
                  <p className="mt-1 text-base text-muted-foreground">{role.org}</p>
                  <ul className="mt-6 space-y-4">
                    {role.points.map((point, j) => (
                      <li key={j} className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {role.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
