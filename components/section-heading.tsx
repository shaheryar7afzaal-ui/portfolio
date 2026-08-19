export function SectionHeading({
  index,
  title,
  kicker,
}: {
  index: string
  title: string
  kicker?: string
}) {
  return (
    <div className="mb-12 flex flex-col gap-3">
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
        {index} {kicker}
      </span>
      <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
    </div>
  )
}
