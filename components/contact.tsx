import { Mail, ArrowUpRight } from 'lucide-react'
import { EMAIL, SOCIAL_LINKS } from '@/lib/links'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-background py-32 md:py-52">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">Contact</p>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance text-5xl font-medium leading-[1.03] tracking-tight md:text-7xl">
          Let&apos;s build something that matters.
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {
            "I'm looking for Summer 2027 co-op roles. If you're solving hard problems in health, AI, or anywhere else, I'd love to talk."
          }
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:scale-[1.03]"
          >
            <Mail className="size-4" aria-hidden="true" />
            {EMAIL}
          </a>
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {link.label === 'Resume' ? 'Resume (PDF)' : link.label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
