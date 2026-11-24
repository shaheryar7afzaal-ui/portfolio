import { Reveal } from './reveal'

export function OffTheClock() {
  return (
    <section aria-labelledby="off-the-clock" className="bg-background pb-32 pt-8 text-foreground md:pb-44">
      <Reveal className="mx-auto grid w-full max-w-[1920px] gap-10 px-6 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">Off the clock</p>
          <h2 id="off-the-clock" className="mt-5 text-balance text-3xl font-medium leading-tight tracking-tight md:text-5xl">
            On the ice, on the course, or with the people in these photos.
          </h2>
        </div>
        <div className="lg:col-span-7 lg:pt-12">
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            {
              "I'm from Kincardine, a really small town in Ontario, where I love hanging out at the beach and playing golf with friends. I played hockey my whole life, my favourite artist is Drake, and I'm a huge Buffalo Bills fan. Josh Allen is my GOAT. My mom is a dentist and my dad is an engineer at Bruce Power, a nuclear power plant. My sister is following in my mom's footsteps and is currently in dental school in Boston, though I still hate the Patriots."
            }
          </p>
        </div>
      </Reveal>
    </section>
  )
}
