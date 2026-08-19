import { Reveal } from './reveal'

export function SectionHeading({
  kicker,
  title,
  description,
  className,
}: {
  kicker: string
  title: string
  description?: string
  className?: string
}) {
  return (
    <Reveal className={className}>
      <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">{kicker}</p>
      <h2 className="mt-5 max-w-3xl text-balance text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </Reveal>
  )
}
