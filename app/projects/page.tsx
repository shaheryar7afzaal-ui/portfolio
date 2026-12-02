import type { Metadata } from 'next'
import { Projects } from '@/components/projects'
import { Writing } from '@/components/writing'

export const metadata: Metadata = {
  title: 'Projects | Shaheryar Afzaal',
  description: 'Selected software, AI, and healthcare engineering projects.',
}

export default function ProjectsPage() {
  return (
    <main className="min-h-dvh bg-background pt-14 text-foreground">
      <Projects />
      <Writing />
    </main>
  )
}
