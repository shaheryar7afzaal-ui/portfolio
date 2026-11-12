import { Mail, Phone, ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-background py-32 md:py-52">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-3xl text-balance text-5xl font-medium leading-[1.03] tracking-tight md:text-7xl">
            Let&apos;s build something that matters.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {
              "I'm looking for co-op and new-grad software roles. If you're solving hard problems in health, AI, or anywhere else, I'd love to talk."
            }
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:shaheryarafzaal30@gmail.com"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:scale-[1.03]"
            >
              <Mail className="size-4" />
              shaheryarafzaal30@gmail.com
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="tel:+15193863052"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <Phone className="size-4" />
              519 386 3052
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="mx-auto mt-28 flex max-w-[1920px] flex-col items-center justify-between gap-2 border-t border-border px-6 md:px-10 lg:px-16 pt-10 text-sm text-muted-foreground md:flex-row">
        <span>{new Date().getFullYear()} Shaheryar Afzaal</span>
        <span>Biomedical Engineering, University of Waterloo</span>
      </footer>
    </section>
  )
}
