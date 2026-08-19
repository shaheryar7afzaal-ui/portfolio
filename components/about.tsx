import { GraduationCap, Cpu, Stethoscope } from 'lucide-react'
import { SectionHeading } from './section-heading'

const PILLARS = [
  {
    icon: Cpu,
    title: 'Software & AI',
    body: 'Full-stack apps with Django & REST APIs, LLM integrations with the OpenAI API and local Ollama models, plus machine learning and computer vision.',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare domain',
    body: 'Deep context in clinical workflows — EMRs, OHIP billing, SOAP documentation, and privacy-first, on-premise patient data systems.',
  },
  {
    icon: GraduationCap,
    title: 'Engineering foundation',
    body: 'Biomedical Engineering at Waterloo (GPA 3.6): data structures & algorithms in C++, signal processing, and user-centered design.',
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" kicker="/ about" title="Engineer at the intersection of code and care" />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            <p>
              {
                "I'm a Biomedical Engineering student at the University of Waterloo, but I spend most of my time writing software. What makes me useful isn't just that I can build — it's that I understand the domains I build for."
              }
            </p>
            <p>
              {
                "That's meant automating physician billing to give doctors hours back each day, turning messy SOAP notes into clean clinical documentation with AI, and helping PhD researchers scale federated learning models toward billions of grid sensors."
              }
            </p>
            <p className="text-foreground">
              {
                "I care about shipping things that hold up under real constraints: privacy, latency, reliability, and people who depend on them."
              }
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {PILLARS.map((p) => (
              <div
                key={p.title}
                className="rounded-lg border border-border bg-card/50 p-5 transition-colors hover:border-primary/40"
              >
                <p.icon className="mb-3 size-5 text-primary" />
                <h3 className="mb-1.5 font-medium">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
