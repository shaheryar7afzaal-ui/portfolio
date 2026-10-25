import Image from 'next/image'
import { Reveal } from './reveal'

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
}

const PROJECTS: Project[] = [
  {
    name: 'Healthcare Gesture Control',
    tag: 'Computer Vision',
    image: '/projects/gesture.png',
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
    image: '/projects/reciptor.png',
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

export function Projects() {
  return (
    <section id="work" data-chapter="light" className="scroll-mt-24 bg-background py-28 text-foreground md:py-44">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeadingLocal />

        <div className="mt-24 flex flex-col gap-28 md:gap-40">
          {PROJECTS.map((project, i) => {
            const reversed = i % 2 === 1
            return (
              <div
                key={project.name}
                className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
              >
                <Reveal className={reversed ? 'lg:order-2' : ''}>
                  <div className="relative overflow-hidden rounded-3xl border border-border shadow-2xl shadow-black/10">
                    {project.video ? (
                      <video
                        src={project.video}
                        poster={project.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        aria-label={project.alt}
                        className="h-auto w-full"
                      />
                    ) : project.image ? (
                      <Image
                        src={project.image}
                        alt={project.alt}
                        width={1400}
                        height={1000}
                        className="h-auto w-full"
                      />
                    ) : null}
                  </div>
                </Reveal>

                <Reveal delay={0.08} className={reversed ? 'lg:order-1' : ''}>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">
                      {project.tag}
                    </p>
                    <h3 className="mt-5 text-balance text-3xl font-medium tracking-tight md:text-4xl">
                      {project.name}
                    </h3>
                    <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <ul className="mt-7 space-y-3">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex gap-3 leading-relaxed text-foreground/80">
                          <span
                            className="mt-2.5 inline-block size-1.5 shrink-0 rounded-full bg-foreground/40"
                            aria-hidden="true"
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-8 inline-flex items-center gap-2 rounded-full border border-foreground/80 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
                      >
                        Visit live site
                        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                          {'→'}
                        </span>
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function SectionHeadingLocal() {
  return (
    <Reveal>
      <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">Selected work</p>
      <h2 className="mt-5 max-w-3xl text-balance text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
        A few things I've built.
      </h2>
    </Reveal>
  )
}
