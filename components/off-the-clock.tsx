export function OffTheClock() {
  return (
    <section aria-labelledby="off-the-clock" className="bg-background py-24 text-foreground md:py-32">
      <div className="mx-auto grid w-full max-w-[1920px] gap-8 px-6 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">Off the clock</p>
          <h2 id="off-the-clock" className="mt-5 text-balance text-3xl font-medium leading-tight tracking-tight md:text-5xl">
            Outside work
          </h2>
        </div>
        <p className="max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl lg:col-span-7 lg:mt-12">
          {
            "I'm from Kincardine, a small town in Ontario, where I spend my time at the beach and on the golf course. I've played hockey my whole life and I'm a lifelong Buffalo Bills fan."
          }
        </p>
      </div>
    </section>
  )
}
