import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

const GROUPS = [
  {
    label: 'Languages',
    items: ['Python', 'JavaScript', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    label: 'Frameworks & Tools',
    items: ['Django', 'REST APIs', 'OpenAI API', 'Ollama', 'Google ADK', 'OpenCV', 'MediaPipe', 'pytest'],
  },
  {
    label: 'Focus Areas',
    items: ['Full-Stack Development', 'Machine Learning', 'Computer Vision', 'Signal Processing', 'Algorithms'],
  },
]

const CREDENTIALS = [
  "President's Scholarship, University of Waterloo",
  'Mobile App Development, Circuit Stream x University of Toronto',
  'TCPS2: Ethical Conduct for Research (Government of Canada)',
  'The Ultimate MySQL Bootcamp, Udemy',
  'Full-Stack Web Development Bootcamp 2026, Udemy',
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-background py-28 md:py-44">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-16">
        <SectionHeading kicker="Capabilities" title="The tools I reach for." className="mb-20" />

        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <div className="flex flex-col">
            {GROUPS.map((group) => (
              <Reveal key={group.label}>
                <div className="grid gap-4 border-t border-border py-8 md:grid-cols-[180px_1fr] md:gap-10">
                  <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    {group.label}
                  </h3>
                  <p className="text-pretty text-xl font-medium leading-relaxed tracking-tight md:text-2xl">
                    {group.items.join(', ')}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Awards & Certificates
            </h3>
            <ul className="mt-8 space-y-6">
              {CREDENTIALS.map((c) => (
                <li key={c} className="border-t border-border pt-6 text-pretty leading-relaxed text-foreground/80">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
