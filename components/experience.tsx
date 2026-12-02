import Image from 'next/image'
import { Reveal } from './reveal'

type Role = {
  org: string
  monogram: string
  logo?: string
  logoZoom?: string
  title: string
  period?: string
  location: string
  summary?: string
  points: string[]
  hidden?: boolean
}

const ROLES: Role[] = [
  {
    org: 'Baycrest',
    monogram: 'B',
    logo: '/logos/baycrest.png',
    title: 'Software Engineer',
    period: 'Current',
    location: 'Toronto, ON',
    summary: 'Software engineering at Baycrest, a global leader in aging and brain health.',
    points: [],
  },
  {
    org: 'UW Blueprint',
    monogram: 'UWB',
    logo: '/logos/blueprint.png',
    title: 'Forward Deployed Engineer',
    location: 'Waterloo, ON',
    points: [],
    hidden: true,
  },
  {
    org: 'Doctor Inbox',
    monogram: 'DI',
    logo: '/logos/doctor-inbox.png',
    logoZoom: 'scale-[1.7]',
    title: 'Software Engineering Intern',
    period: 'Apr 2026 – Aug 2026',
    location: 'Cambridge-Waterloo, ON',
    summary: "Sole engineer: 3 production tools used daily by the clinic's 2 physicians for 4+ months.",
    points: [
      "Built a Python FHO+ hourly billing engine (Q310A–Q313A) that enforces OHIP's daily, prorated monthly, 5% admin and 25% indirect caps before auto-submitting into TELUS PS Suite EMR, with 0 claims paid at $0 since launch.",
      'Built a Remittance Advice reconciler that parses MOH fixed-width RA files against submission logs; validated on past misfired claims, it flags missed codes worth up to several hundred dollars.',
      'Shipped a Django + OpenAI app turning physician shorthand into structured SOAP notes and A007A claims submitted into the EMR, cutting documentation time by ~30%.',
      'Architected a text-based EMR with Google ADK agents and local Ollama LLMs; built its MCEDT SOAP claims integration and passed Ontario Ministry of Health conformance testing, keeping patient data on-premises for PHIPA.',
    ],
  },
  {
    org: 'WATOLINK',
    monogram: 'WL',
    logo: '/logos/watolink.png',
    logoZoom: 'scale-125',
    title: 'Machine Learning Researcher',
    period: 'Nov 2026 – Present',
    location: 'Waterloo, ON',
    summary: 'EEG motor imagery decoding for brain-computer interfaces.',
    points: [
      'Built and benchmarked 3 EEG motor imagery pipelines (CSP + LDA, CSP + SVM, Riemannian tangent space) on 40 subjects and ~2,700 trials of PhysioNet data using Python, MNE, scikit-learn and pyRiemann.',
      'Implemented Euclidean Alignment for cross-subject transfer, improving accuracy on unseen users by up to 8.2 points (59.5% → 67.7%) across all 12 model/task combinations tested.',
      "Identified a session confound inflating one headset layout's accuracy by 5.2 points, and swept 24 window configurations to pick a 1.5 s window that cuts control latency by 25% with under 1 point of accuracy loss.",
    ],
  },
  {
    org: 'FIU EPSi Lab',
    monogram: 'FIU',
    logo: '/logos/fiu.png',
    title: 'AI/ML Research Intern',
    period: 'Jun 2026 – Aug 2026',
    location: 'Miami, FL',
    summary: 'Federated learning for grid load forecasting (NextEra/FPL proof of concept).',
    points: [
      'Co-built day-ahead load forecasting models (Random Forest) on 32.9K hourly PJM grid records, raising R² from 0.69 to 0.87.',
      "Simulated federated learning across 3 utility sites with Flower, matching centralized accuracy (R² 0.86 vs 0.87) without pooling raw data, as a proof of concept for NextEra/FPL's distributed sensor network.",
      'Ran experiments on Databricks (Unity Catalog, Delta tables, MLflow) for reproducible federated vs centralized comparisons.',
    ],
  },
]

function RoleHeader({ role }: { role: Role }) {
  return (
    <div className="flex items-start gap-4">
      {role.logo && (
        <div className="size-10 shrink-0 overflow-hidden rounded-lg border border-border">
          <Image
            src={role.logo}
            alt=""
            width={80}
            height={80}
            className={`size-full object-cover ${role.logoZoom ?? ''}`}
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:justify-between sm:gap-4">
        <div className="flex flex-col gap-0.5">
          <h2 className="text-lg font-medium text-foreground">{role.org}</h2>
          <p className="text-sm text-muted-foreground">{role.title}</p>
        </div>
        <div className="flex flex-col gap-0.5 text-sm text-muted-foreground sm:items-end sm:text-right">
          {role.period && <span>{role.period}</span>}
          <span>{role.location}</span>
        </div>
      </div>
    </div>
  )
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 bg-background py-20 text-foreground md:py-28"
    >
      <div className="mx-auto w-full max-w-3xl px-6 md:px-10">
        <h1
          id="experience-heading"
          className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground"
        >
          Experience
        </h1>

        <ul className="mt-12 flex flex-col gap-10">
          {ROLES.map((role) => (
            <li key={role.org} className={role.hidden ? 'hidden' : undefined}>
              <Reveal>
                {role.points.length === 0 ? (
                  <div className="flex flex-col gap-3">
                    <RoleHeader role={role} />
                    {role.summary && (
                      <p className="text-pretty text-base leading-relaxed text-muted-foreground">{role.summary}</p>
                    )}
                  </div>
                ) : (
                  <details className="group/role">
                    <summary className="flex cursor-pointer list-none flex-col gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground [&::-webkit-details-marker]:hidden">
                      <RoleHeader role={role} />
                      <div className="flex items-end justify-between gap-6">
                        <p className="text-pretty text-base leading-relaxed text-muted-foreground">{role.summary}</p>
                        <span className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground transition-colors group-hover/role:text-foreground">
                          <span className="group-open/role:hidden">Show details</span>
                          <span className="hidden group-open/role:inline">Hide details</span>
                          <span aria-hidden="true" className="w-3 text-center group-open/role:hidden">
                            {'+'}
                          </span>
                          <span aria-hidden="true" className="hidden w-3 text-center group-open/role:inline">
                            {'−'}
                          </span>
                        </span>
                      </div>
                    </summary>
                    <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 marker:text-border">
                      {role.points.map((point) => (
                        <li key={point} className="text-pretty text-sm leading-relaxed text-muted-foreground">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
