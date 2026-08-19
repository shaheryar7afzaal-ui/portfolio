import { SectionHeading } from './section-heading'

const GROUPS = [
  {
    label: 'Languages',
    items: ['Python', 'JavaScript', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    label: 'Frameworks & Tools',
    items: ['Django', 'REST APIs', 'OpenAI API', 'Ollama', 'Google ADK', 'Bootstrap', 'Chart.js', 'PyAutoGUI', 'pytest', 'OpenCV', 'MediaPipe'],
  },
  {
    label: 'Technical Areas',
    items: ['Data Structures & Algorithms', 'Full-Stack Development', 'Machine Learning', 'Computer Vision', 'Signal Processing'],
  },
]

const CREDENTIALS = [
  "President's Scholarship — University of Waterloo",
  'Mobile App Development — Circuit Stream × University of Toronto',
  'TCPS2: Ethical Conduct for Research (Gov. of Canada)',
  'The Ultimate MySQL Bootcamp — Udemy',
  'Full-Stack Web Development Bootcamp 2026 — Udemy',
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="04" kicker="/ toolkit" title="Skills & credentials" />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            {GROUPS.map((group) => (
              <div key={group.label}>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-card/50 px-3 py-1.5 text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Awards & Certificates
            </h3>
            <ul className="space-y-3">
              {CREDENTIALS.map((c) => (
                <li key={c} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
