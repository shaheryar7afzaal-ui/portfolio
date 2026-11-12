'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Trophy } from 'lucide-react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'

type Project = {
  name: string
  tag: string
  image?: string
  video?: string
  link?: string
  alt: string
  description: string
  highlights: string[]
  stack: string[]
  award?: string
}

const PROJECTS: Project[] = [
  {
    name: 'Aside',
    tag: 'AI / Accessibility',
    video: '/projects/aside.mp4',
    award: 'Winner, Best Use of Gemini API, BioHacks 2026',
    alt: 'A screen recording of a voice-driven teaching whiteboard turning live speech and slide annotations into study notes',
    description:
      'A voice-driven teaching whiteboard for educators with limited hand mobility (e.g. ALS) that turns live speech, PDFs and annotations into study notes.',
    highlights: [
      'Built the Gemini backend in FastAPI, using structured outputs to clean up live transcripts and compile notes, with model fallback and quota-aware retries',
      'Integrated ElevenLabs Scribe v2 for real-time transcription and linked the speech by timestamp to the annotated regions of the slides',
      'Set up the Supabase backend (Postgres, Realtime, Storage) and deployed on Vercel, so students can follow along live with a join code',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Gemini API', 'ElevenLabs', 'Supabase'],
  },
  {
    name: 'Healthcare Gesture Control',
    tag: 'Computer Vision',
    alt: 'A hand with a wireframe skeleton overlay showing computer-vision hand tracking',
    description:
      'A real-time computer-vision application enabling fully hands-free computer interaction through hand-gesture recognition, built to remove physical input devices from sterile clinical environments.',
    highlights: [
      'Cursor control, clicking, scrolling, and multi-screen navigation',
      'Sub-50ms gesture response latency',
      'Removes the need to break sterility mid-procedure',
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe'],
  },
  {
    name: 'Stock Trading Simulator',
    tag: 'Full-Stack',
    video: '/projects/gesture-demo.mov',
    image: '/projects/trading.png',
    alt: 'A dark-mode trading dashboard with a portfolio value chart and live ticker prices',
    description:
      'A multi-user trading platform with authenticated accounts, live pricing for over 1,000 securities, automated portfolio valuation, and buy and sell execution with full trade history.',
    highlights: [
      'Real-time pricing via the Yahoo Finance API',
      '10+ dynamic pages with live charting and analytics',
      'Relational database architecture for transactions',
    ],
    stack: ['Django', 'SQLite', 'Bootstrap', 'Chart.js'],
  },
  {
    name: 'AI Chat Code Runner',
    tag: 'Chrome Extension',
    image: '/projects/code-runner.png',
    video: '/projects/code-runner-demo.mov',
    alt: 'A screen recording of a code runner panel running Python inside an AI chat website and sending the output back to the chat',
    description:
      'A Manifest V3 Chrome extension that adds an in-browser code runner to AI chat sites. Python runs on WebAssembly in a Web Worker, JavaScript runs in a sandboxed worker, and one click sends the code and its output back to the chat.',
    highlights: [
      'Python via Pyodide (WebAssembly) in a dedicated Web Worker',
      'JavaScript executed in an isolated, sandboxed worker',
      'Site-specific DOM adapters post code and output to the chat',
    ],
    stack: ['JavaScript', 'Manifest V3', 'Pyodide', 'WebAssembly', 'Web Workers'],
  },
  {
    name: 'Reciptor',
    tag: 'Full-Stack',
    link: 'https://reciptorapp.vercel.app/login',
    alt: 'A shopping trip screen listing grocery items with who shares each one, next to a summary of each person’s share including tax',
    description:
      'Splitting a group shopping trip usually ends with a messy receipt and a calculator. Reciptor is a live, shared trip where everyone adds items as they shop, and each person sees exactly what they owe, tax included, as the cart fills up.',
    highlights: [
      'Live, shared trips that sync across everyone’s phones in real time',
      'Barcode scanning fills in item names automatically',
      'Pick who shares each item; per-person totals include tax',
      'One tap copies the payer’s e-transfer email to settle up',
      'The trip closes itself once the payer marks everyone paid',
    ],
    stack: ['Next.js 16', 'Supabase', 'TypeScript', 'Realtime'],
  },
  {
    name: 'CareGuide RAG Assistant',
    tag: 'AI / Healthcare',
    image: '/projects/careguide-screenshot.png',
    alt: 'A large-text chat interface answering a caregiving question in plain language with cited sources from caregiving guides',
    description:
      "Family caregivers are often stuck searching late at night for answers they can trust. This retrieval-augmented assistant answers their questions only from vetted caregiving guides, in plain grade-6 language, and cites the exact page every answer comes from. When it isn't sure, it says so and points them to a doctor instead of guessing.",
    highlights: [
      'Guides chunked and embedded into Chroma, then the top 5 passages are retrieved by cosine similarity',
      'Safety first: emergency phrases trigger a "call 911" message before any AI call is made',
      'Weak matches return "I don\'t know" instead of a guess, and diagnosis or medication changes are blocked',
      'Built for accessibility with adjustable large text, read-aloud, and sources under every answer',
      'Checked against a 10-question evaluation set to measure grounded, cited answers',
    ],
    stack: ['Python', 'OpenAI', 'Chroma', 'RAG', 'Streamlit'],
  },
  {
    name: "Parkinson's Assistive Device",
    tag: 'Hardware / Design',
    alt: 'A small handheld magnetic assistive device',
    description:
      "Mechanical prototyping of a magnetic assistive device to improve fine-motor accessibility for people with Parkinson's disease, taken from stakeholder pain points to measurable engineering requirements.",
    highlights: [
      'Wearable and handheld concepts iterated in SolidWorks',
      'Evaluated magnet strength, ergonomics, and user force',
      'Requirements set via benchmarking, SWOT, and QFD',
    ],
    stack: ['SolidWorks', 'User-Centered Design', 'Usability Testing'],
  },
]

const LAST = PROJECTS.length - 1

const pad = (n: number) => String(n).padStart(2, '0')

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5 })
  const position = useTransform(reduce ? scrollYProgress : smooth, (p) => p * LAST)
  const [active, setActive] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const next = Math.round(p * LAST)
    if (next !== active) setActive(next)
  })

  const goTo = (index: number) => {
    const section = sectionRef.current
    if (!section) return
    const clamped = Math.min(LAST, Math.max(0, index))
    const top = section.getBoundingClientRect().top + window.scrollY
    const travel = section.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + (clamped / LAST) * travel, behavior: reduce ? 'auto' : 'smooth' })
  }

  const project = PROJECTS[active]

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Selected projects"
      className="relative bg-background text-foreground"
      style={{ height: `${PROJECTS.length * 85 + 15}vh` }}
    >
      <div className="sticky top-14 flex h-[calc(100dvh-3.5rem)] flex-col overflow-x-clip">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 md:pt-10">
          <div className="flex items-center gap-5">
            <span className="h-px w-10 bg-foreground" aria-hidden="true" />
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-muted-foreground">Selected work</p>
          </div>
          <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground" aria-live="polite">
            <span className="text-foreground">{pad(active + 1)}</span> / {pad(PROJECTS.length)}
          </p>
        </div>

        <div
          className="relative min-h-0 flex-1"
          style={{ perspective: '1600px' }}
          role="group"
          aria-roledescription="carousel"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') goTo(active + 1)
            if (e.key === 'ArrowLeft') goTo(active - 1)
          }}
        >
          {PROJECTS.map((p, i) => (
            <Card
              key={p.name}
              project={p}
              index={i}
              position={position}
              isActive={i === active}
              onSelect={() => goTo(i)}
            />
          ))}
        </div>

        <div className="mx-auto w-full max-w-6xl px-6 pb-8 md:pb-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12"
            >
              <div className="flex max-w-2xl flex-col gap-3">
                {project.award ? (
                  <p className="inline-flex items-center gap-1.5 self-start font-mono text-[11px] uppercase tracking-[0.2em] text-foreground">
                    <Trophy className="size-3.5" aria-hidden="true" />
                    {project.award}
                  </p>
                ) : null}
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-foreground px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    Visit live site
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      {'→'}
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
                <NavButton label="Previous project" disabled={active === 0} onClick={() => goTo(active - 1)}>
                  {'←'}
                </NavButton>
                <NavButton label="Next project" disabled={active === LAST} onClick={() => goTo(active + 1)}>
                  {'→'}
                </NavButton>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function NavButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground disabled:pointer-events-none disabled:opacity-30"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  )
}

function Card({
  project,
  index,
  position,
  isActive,
  onSelect,
}: {
  project: Project
  index: number
  position: MotionValue<number>
  isActive: boolean
  onSelect: () => void
}) {
  const offset = useTransform(position, (p) => index - p)
  const x = useTransform(offset, (o) => `calc(-50% + ${o * 74}%)`)
  const rotateY = useTransform(offset, (o) => Math.max(-58, Math.min(58, -o * 42)))
  const scale = useTransform(offset, (o) => 1 - Math.min(Math.abs(o), 2) * 0.16)
  const z = useTransform(offset, (o) => -Math.min(Math.abs(o), 3) * 160)
  const opacity = useTransform(offset, (o) => Math.max(0, 1 - Math.max(0, Math.abs(o) - 1.4) * 1.4))
  const zIndex = useTransform(offset, (o) => 100 - Math.round(Math.abs(o) * 10))

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      tabIndex={isActive ? 0 : -1}
      aria-current={isActive}
      aria-label={`${project.name}, project ${index + 1} of ${PROJECTS.length}`}
      className="absolute left-1/2 top-1/2 aspect-[16/10] w-[min(72vw,760px,calc((100dvh-22rem)*1.6))] cursor-pointer overflow-hidden rounded-md bg-secondary text-left shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] outline-none focus-visible:ring-2 focus-visible:ring-foreground"
      style={{ x, y: '-50%', rotateY, scale, z, opacity, zIndex, transformStyle: 'preserve-3d' }}
    >
      <CardMedia project={project} isActive={isActive} />

      {project.award ? (
        <span
          title={project.award}
          className="pointer-events-none absolute right-3 top-3 flex size-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm"
        >
          <Trophy className="size-3.5" aria-hidden="true" />
          <span className="sr-only">{project.award}</span>
        </span>
      ) : null}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1.5 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-5 pt-16 md:px-7 md:pb-6">
        <span className="font-mono text-[11px] text-white/70">{pad(index + 1)}</span>
        <span className="text-balance font-mono text-base uppercase tracking-[0.08em] text-white md:text-xl">
          {project.name}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/70">{project.tag}</span>
      </div>
    </motion.button>
  )
}

function CardMedia({ project, isActive }: { project: Project; isActive: boolean }) {
  if (project.video) {
    return (
      <video
        src={project.video}
        poster={project.image}
        autoPlay
        muted
        loop
        playsInline
        preload={isActive ? 'auto' : 'metadata'}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
    )
  }
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(max-width: 768px) 72vw, 760px"
        className="object-cover object-top"
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center bg-foreground p-10 text-background"
    >
      <span className="text-balance text-center text-3xl font-medium tracking-tight md:text-5xl">
        {project.name}
      </span>
    </div>
  )
}
