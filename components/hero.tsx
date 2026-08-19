import { ArrowDown, MapPin } from 'lucide-react'
import { EcgLine } from './ecg-line'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* subtle technical grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary">
            <span className="inline-block size-1.5 animate-pulse rounded-full bg-primary" aria-hidden="true" />
            Open to 2026 co-op &amp; new grad roles
          </span>
        </div>

        <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          I build software where{' '}
          <span className="text-primary">engineering meets the human body.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {
            "I'm Shaheryar Afzaal — a Biomedical Engineering student at the University of Waterloo who ships full-stack apps, AI systems, and automation that solve real, high-stakes problems. From healthcare EMRs to federated learning at billion-sensor scale."
          }
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            View selected work
            <ArrowDown className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            Get in touch
          </a>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            Waterloo, ON
          </span>
        </div>
      </div>

      {/* signature ECG trace */}
      <div className="relative mt-16 text-primary [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <EcgLine height={90} strokeWidth={2} />
      </div>
    </section>
  )
}
