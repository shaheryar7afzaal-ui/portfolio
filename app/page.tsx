import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { CardSwipe } from '@/components/card-swipe'
import { SelectedWork } from '@/components/selected-work'
import { Polaroids } from '@/components/polaroids'
import { OffTheClock } from '@/components/off-the-clock'

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <CardSwipe revealed={<About />}>
        <Hero />
      </CardSwipe>
      <SelectedWork />
      <Polaroids />
      <OffTheClock />
    </main>
  )
}
