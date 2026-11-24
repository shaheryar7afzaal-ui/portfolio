import { Reveal, RevealGroup, RevealItem } from './reveal'
import { Typewriter } from './typewriter'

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
    <section id="about" className="scroll-mt-24 bg-background py-28 text-foreground md:py-44">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">About</p>
            <Typewriter
              text={"Hi, I'm Shaheryar."}
              className="mt-5 text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
            />
          </div>

          <div className="lg:col-span-7 lg:pt-12">
            <Reveal delay={0.05}>
              <div className="flex flex-col gap-5 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
                <p>
                  {
                    "I'm a Biomedical Engineering student at the University of Waterloo, and I like building things whose impact I can actually see in the real world."
                  }
                </p>
                <p className="text-foreground">
                  {
                    "I work where health tech, robotics, and machine learning meet. Lately I've been especially drawn to physical AI: getting intelligent systems off the screen and into the world, where they can move, sense, and help people. My long-term goal is to build medical technology that reaches people at scale."
                  }
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <RevealGroup className="mt-20 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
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
