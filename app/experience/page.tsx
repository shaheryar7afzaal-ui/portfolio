import type { Metadata } from 'next'
import { Experience } from '@/components/experience'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Roles, teams, and the impact behind them.',
}

export default function ExperiencePage() {
  return (
    <main className="min-h-dvh bg-background pt-28 text-foreground">
      <Experience />
    </main>
  )
}
