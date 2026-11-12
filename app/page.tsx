import { Hero } from '@/components/hero'
import { About } from '@/components/about'

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Hero />
      <About />
    </main>
  )
}
