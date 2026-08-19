import { Mail, Phone, MapPin } from 'lucide-react'
import { EcgLine } from './ecg-line'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-2xl border border-border bg-card/50 p-8 md:p-14">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">05 / contact</p>
          <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            Let&apos;s build something that matters.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {
              "I'm looking for co-op and new-grad software roles. If you're solving hard problems — in health, AI, or anywhere else — I'd love to talk."
            }
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:shaheryarafzaal30@gmail.com"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="size-4" />
              shaheryarafzaal30@gmail.com
            </a>
            <a
              href="tel:+15193863052"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Phone className="size-4" />
              519 386 3052
            </a>
            <span className="inline-flex items-center gap-2 rounded-md border border-transparent px-2 py-3 font-mono text-sm text-muted-foreground">
              <MapPin className="size-4" />
              Waterloo, ON
            </span>
          </div>
        </div>
      </div>

      <div className="mt-16 text-primary/60 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <EcgLine height={70} strokeWidth={1.5} />
      </div>

      <footer className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 px-6 font-mono text-xs text-muted-foreground md:flex-row">
        <span>© {new Date().getFullYear()} Shaheryar Afzaal</span>
        <span>Biomedical Engineering · University of Waterloo</span>
      </footer>
    </section>
  )
}
