import { Reveal } from './reveal'

export function OffTheClock() {
  return (
    <section aria-labelledby="off-the-clock" className="bg-background pb-32 pt-8 text-foreground md:pb-44">
      <div className="mx-auto w-full max-w-3xl px-6 md:px-10">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">Off the clock</p>
          <h2 id="off-the-clock" className="mt-5 text-balance text-3xl font-medium leading-tight tracking-tight md:text-4xl">
            On the ice, on the course, or with the people in these photos.
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            {
              "When I'm not building, you'll probably find me on the ice or the golf course. I'm a lifelong Raptors fan and, for better or worse, a Buffalo Bills fan. I'm also one of three siblings. My sister is in dental school at Tufts in Boston, so healthcare runs in the family."
            }
          </p>
        </Reveal>
      </div>
    </section>
  )
}
