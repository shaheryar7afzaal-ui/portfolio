import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { ImpactMetrics } from '@/components/impact-metrics'
import { About } from '@/components/about'
import { Experience } from '@/components/experience'
import { Projects } from '@/components/projects'
import { Skills } from '@/components/skills'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <SiteNav />
      <Hero />
      <ImpactMetrics />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  )
}
