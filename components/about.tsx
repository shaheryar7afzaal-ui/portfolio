import Image from 'next/image'
import { Reveal, RevealGroup, RevealItem } from './reveal'

const PILLARS = [
  {
    title: 'Software & AI',
    body: 'Full-stack apps with Django and REST APIs, LLM integrations across the OpenAI API and local Ollama models, plus machine learning and computer vision.',
  },
  {
    title: 'Healthcare domain',
    body: 'Real context in clinical workflows: EMRs, OHIP billing, SOAP documentation, and privacy-first, on-premise patient data systems.',
  },
  {
    title: 'Engineering foundation',
    body: 'Biomedical Engineering at Waterloo (GPA 3.6): data structures and algorithms in C++, signal processing, and user-centered design.',
  },
]

export function About() {
  return (
    <section id="about" data-chapter="light" className="scroll-mt-24 bg-background py-28 text-foreground md:py-44">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl border border-border shadow-xl shadow-black/5">
              <Image
                src="/about/workspace.png"
                alt="A minimalist desk with a laptop showing code, a stethoscope, and a 3D-printed part"
                width={1200}
                height={1200}
                className="h-auto w-full"
              />
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">About</p>
            <Reveal>
              <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.05] tracking-tight md:text-5xl">
                I build for the domains I actually understand.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-6 space-y-5 text-pretty text-lg leading-relaxed text-muted-foreground">
                <p>
                  {
                    "I'm a Biomedical Engineering student at the University of Waterloo, but I spend most of my time writing software. What makes me useful isn't only that I can build. It's that I understand the people and constraints I build for."
                  }
                </p>
                <p className="text-foreground">
                  {
                    'That has meant giving doctors hours back each day, turning messy notes into clean clinical documentation with AI, and helping researchers scale models toward billions of sensors.'
                  }
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <RevealGroup className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {PILLARS.map((p) => (
            <RevealItem key={p.title} className="bg-background p-8">
              <h3 className="text-lg font-medium">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
