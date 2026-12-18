import Link from 'next/link'
import { Reveal } from './reveal'
import { Typewriter } from './typewriter'

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-background py-28 text-foreground md:py-44">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">About</p>
            <Typewriter
              text={"Hi, I'm Shaheryar."}
              className="mt-5 text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
            />
          </div>

          <div className="lg:col-span-7 lg:pt-12">
            <Reveal delay={0.05}>
              <div className="flex flex-col gap-5 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
                <p className="text-foreground">
                  {
                    "I'm a Biomedical Engineering student at the University of Waterloo interested in physical AI, machine learning, and health tech."
                  }
                </p>
                <p>
                  {
                    "I think the best way to understand something is to build it. Most of what I know about healthcare came from shipping software into it, and most of what I know about machine learning came from training models on messy, real-world data and watching them fail. I'm studying Biomedical Engineering at Waterloo because I want to keep doing both, eventually with hardware too."
                  }
                </p>
                <p>
                  {
                    "Currently, I'm a Software Engineer at Baycrest in Toronto, building technology for aging and brain health."
                  }
                </p>
                <Link
                  href="/projects"
                  className="self-start text-base text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
                >
                  {"See what I've been working on"}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
