import Image from 'next/image'
import { Reveal } from './reveal'

type Role = {
  org: string
  monogram: string
  logo?: string
  title: string
  period?: string
  location: string
  summary?: string
  points: string[]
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
  },
  {
    org: 'Doctor Inbox & Galt Health',
    monogram: 'DI',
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
    org: 'WATOLINK, UW Neurotech Design Team',
    monogram: 'WL',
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
          className="flex size-14 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-border bg-muted"
        >
          <svg viewBox="0 0 24 24" className="size-5 animate-spin text-foreground [animation-duration:1.6s]">
            {Array.from({ length: 12 }, (_, i) => (
              <line
                key={i}
                x1="12"
                y1="3"
                x2="12"
                y2="7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                opacity={0.15 + (i / 11) * 0.85}
                transform={`rotate(${i * 30} 12 12)`}
              />
            ))}
          </svg>
          <span className="text-center text-[8px] leading-tight text-muted-foreground">
            logo
            <br />
            loading
          </span>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:justify-between">
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-medium tracking-tight text-foreground">{role.org}</h3>
          <p className="text-base text-muted-foreground">{role.title}</p>
        </div>
        <div className="flex flex-col gap-1 text-sm text-muted-foreground sm:items-end sm:text-right">
          {role.period && <span>{role.period}</span>}
          <span>{role.location}</span>
        </div>
      </div>
    </div>
  )
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 bg-background py-28 md:py-44">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-16">
        <h1 className="mb-6 text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">Experience</h1>

        <ul className="flex max-w-4xl flex-col divide-y divide-border">
          {ROLES.map((role) => (
            <li key={role.org}>
              <Reveal>
                {role.points.length === 0 ? (
                  <div className="flex flex-col gap-6 py-10 md:py-12">
                    <RoleHeader role={role} />
                    {role.summary && (
                      <p className="text-pretty text-lg leading-relaxed text-foreground/80">{role.summary}</p>
                    )}
                  </div>
                ) : (
                  <details className="group/role">
                    <summary className="flex cursor-pointer list-none flex-col gap-6 py-10 outline-none focus-visible:ring-2 focus-visible:ring-foreground md:py-12 [&::-webkit-details-marker]:hidden">
                      <RoleHeader role={role} />
                      <div className="flex items-end justify-between gap-6">
                        <p className="text-pretty text-lg leading-relaxed text-foreground/80">{role.summary}</p>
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
                    <ul className="-mt-4 flex list-disc flex-col gap-3 pb-10 pl-5 marker:text-border md:pb-12">
                      {role.points.map((point) => (
                        <li key={point} className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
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
