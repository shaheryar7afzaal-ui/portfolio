import { ImpactMetrics } from '@/components/impact-metrics'
import { Experience } from '@/components/experience'
import { Projects } from '@/components/projects'
import { Skills } from '@/components/skills'

export default function WorkPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <ImpactMetrics />
      <Experience />
      <Projects />
      <Skills />
    </main>
  )
}
