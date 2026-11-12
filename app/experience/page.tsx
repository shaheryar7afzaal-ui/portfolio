import type { Metadata } from 'next'
import { ImpactMetrics } from '@/components/impact-metrics'
import { Experience } from '@/components/experience'

export const metadata: Metadata = {
  title: 'Experience | Shaheryar Afzaal',
  description: 'Roles, teams, and the impact behind them.',
}

export default function ExperiencePage() {
  return (
    <main className="min-h-dvh bg-background pt-14 text-foreground">
      <ImpactMetrics />
      <Experience />
    </main>
  )
}
