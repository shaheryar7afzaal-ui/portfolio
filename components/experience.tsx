import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

type Role = {
  org: string
  monogram: string
  logo?: string
  href?: string
  title: string
  period: string
  location: string
  summary: string
  points: string[]
}

const ROLES: Role[] = [
  {
    org: 'Baycrest',
    monogram: 'B',
    logo: '/logos/baycrest.png',
    title: 'Software Engineer',
    period: 'Incoming',
    location: 'Toronto, ON',
    summary: 'Joining Baycrest, a global leader in aging and brain health',
    points: [],
  },
  {
    org: 'Doctor Inbox & Galt Health',
    monogram: 'DI',
    logo: '/logos/dr-inbox.png',
    title: 'Software Engineering Intern',
    period: '2026 - Present',
    location: 'Cambridge / Waterloo, ON',
    summary: 'Billing automation and AI clinical documentation for physicians',
    points: [
      'Built a billing automation bot with Python and PyAutoGUI that maps physician shorthand to OHIP fee and diagnosis codes and auto-submits into PS Suite EMR, cutting manual billing entry by roughly 2 to 3 hours per physician each day.',
      'Developed a full-stack Django and OpenAI API web app that turns rough SOAP notes into polished clinical documentation and auto-submits notes and billing codes, reducing documentation time by an estimated 30 percent or more.',
      'Architecting a text-based EMR on Django with the Google Agent Development Kit and local Ollama LLMs to generate government-compliant billing claims, keeping patient data fully on-premise.',
    ],
  },
  {
    org: 'FIU EPSi Lab',
    monogram: 'FIU',
    logo: '/logos/fiu.png',
    title: 'AI/ML Research Assistant',
    period: '2026',
    location: 'Miami, FL',
    summary: 'Federated learning for power-outage prediction on grid sensor data',
    points: [
      'Collaborated with PhD researchers to develop federated learning models on transformer sensor data, preparing the system to scale from 5 million to an incoming 3 billion sensors for NextEra and FPL.',
      'Built and evaluated ML models to predict power outages from sensor data, contributing to grid-failure prediction research ahead of the NextEra sensor rollout.',
    ],
  },
  {
    org: 'Kincardine Dentistry',
    monogram: 'KD',
    title: 'Dental Technology Assistant',
    period: '2025',
    location: 'Kincardine, ON',
    summary: 'Digital dentistry with intraoral scanning, CAD, and resin 3D printing',
    points: [
      'Assisted in digital dentistry workflows: intraoral scanning, CAD modeling, and SprintRay resin-based 3D printing of night guards and retainers.',
      'Gained hands-on exposure to additive manufacturing tolerances, resin curing, and post-processing in a clinical setting.',
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 bg-background py-28 md:py-44">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-16">
        <SectionHeading kicker="Experience" title="Where I've worked" className="mb-16" />

        <ul className="flex max-w-4xl flex-col divide-y divide-border">
          {ROLES.map((role) => (
            <li key={role.org}>
              <Reveal>
                <details className="group">
                <summary className="flex cursor-pointer list-none flex-col gap-6 py-10 outline-none focus-visible:ring-2 focus-visible:ring-foreground md:py-12 [&::-webkit-details-marker]:hidden">
                  <div className="flex items-start gap-5">
                    {role.logo ? (
                      <Image
                        src={role.logo}
                        alt=""
                        width={56}
                        height={56}
                        className="size-14 shrink-0 rounded-xl border border-border object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-semibold tracking-tight text-primary-foreground"
                      >
                        {role.monogram}
                      </div>
                    )}

                    <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:justify-between">
                      <div className="flex flex-col gap-1">
                        <h3 className="text-xl font-medium tracking-tight text-foreground">
                          {role.href ? (
                            <a
                              href={role.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-1.5 hover:underline hover:underline-offset-4"
                            >
                              {role.org}
                              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                              <span className="sr-only">(opens in a new tab)</span>
                            </a>
                          ) : (
                            role.org
                          )}
                        </h3>
                        <p className="text-base text-muted-foreground">{role.title}</p>
                      </div>

                      <div className="flex flex-col gap-1 text-sm text-muted-foreground sm:items-end sm:text-right">
                        <span>{role.period}</span>
                        <span>{role.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-6">
                    <p className="text-pretty text-lg leading-relaxed text-foreground/80">{role.summary}</p>
                    {role.points.length > 0 && (
                    <span className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                      <span className="group-open:hidden">Show details</span>
                      <span className="hidden group-open:inline">Hide details</span>
                      <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open:rotate-45">
                        {'+'}
                      </span>
                    </span>
                    )}
                  </div>
                </summary>
                <ul className="-mt-4 flex flex-col gap-3 pb-10 md:pb-12">
                  {role.points.map((point) => (
                    <li key={point} className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                      {point}
                    </li>
                  ))}
                </ul>
                </details>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
