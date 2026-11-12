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
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-lg border border-border bg-secondary" />
          </Reveal>

          <div className="order-1 lg:order-2">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">About</p>
            <Typewriter
              text={"Hi, I'm Shaheryar."}
              className="mt-5 text-4xl font-medium leading-[1.05] tracking-tight md:text-5xl"
            />
            <Reveal delay={0.05}>
              <div className="mt-6 flex flex-col gap-5 text-pretty text-lg leading-relaxed text-muted-foreground">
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
                <p>
                  {
                    "When I'm not building, you'll probably find me on the ice or the golf course. I'm a lifelong Raptors fan and, for better or worse, a Buffalo Bills fan. I'm also one of three siblings. My sister is in dental school at Tufts in Boston, so healthcare runs in the family."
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
