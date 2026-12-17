import { About } from '@/components/about'
import { CardSwipe } from '@/components/card-swipe'
import { Hero } from '@/components/hero'
import { OffTheClock } from '@/components/off-the-clock'
import { Polaroids } from '@/components/polaroids'

export default function HomePage() {
  return (
    <main className="h-dvh overflow-hidden bg-background text-foreground">
      <CardSwipe
        easterEggContent={
          <>
            <About />
            <Polaroids />
            <OffTheClock />
          </>
        }
      >
        <Hero />
      </CardSwipe>
    </main>
  )
}
