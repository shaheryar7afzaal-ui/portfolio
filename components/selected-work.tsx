import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const WORK = [
  {
    org: 'Galt Health',
    title: 'FHO+ billing engine and EMR tools',
    line: 'Sole engineer on 3 production tools used daily by the clinic’s 2 physicians, with 0 claims paid at $0 since launch.',
    href: '/experience',
    cta: 'See experience',
  },
  {
    org: 'Aside',
    title: 'Voice-driven teaching whiteboard',
    line: 'Turns live speech and slide annotations into study notes. Winner, Best Use of Gemini API at BioHacks 2026.',
    href: '/projects',
    cta: 'See project',
  },
  {
    org: 'WATOLINK',
    title: 'EEG motor imagery decoding',
    line: 'Euclidean Alignment improved accuracy on unseen users by up to 8.2 points across 40 subjects.',
    href: '/experience',
    cta: 'See experience',
  },
]

export function SelectedWork() {
  return (
    <section aria-labelledby="selected-work" className="bg-background pt-24 text-foreground md:pt-32">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-16">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">Proof of work</p>
        <h2 id="selected-work" className="mt-5 text-balance text-3xl font-medium leading-tight tracking-tight md:text-5xl">
          Selected work
        </h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {WORK.map((item) => (
            <li key={item.org} className="flex">
              <Link
                href={item.href}
                className="group flex w-full flex-col gap-3 bg-background p-6 transition-colors hover:bg-secondary md:p-8"
              >
                <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{item.org}</span>
                <span className="text-xl font-medium leading-snug">{item.title}</span>
                <span className="text-pretty text-sm leading-relaxed text-muted-foreground">{item.line}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium">
                  {item.cta}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                  <span className="sr-only">{`: ${item.org}`}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
