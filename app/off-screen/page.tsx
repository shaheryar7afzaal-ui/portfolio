import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/reveal'
import { getOffscreenContent } from '@/lib/cms'

export const metadata: Metadata = {
  title: { absolute: 'Off the screen | Shaheryar Afzaal' },
  description: 'A little about life outside work.',
}

const PHOTOS = [
  {
    src: '/life/couch.jpg',
    alt: 'Shaheryar laughing on a couch with two of his roommates',
  },
  {
    src: '/life/backyard.jpg',
    alt: 'Shaheryar with two friends outside on a sunny afternoon',
  },
  {
    src: '/life/wedding.jpg',
    alt: 'Group selfie with family and friends at a wedding',
  },
  {
    src: '/life/arena.png',
    alt: 'Shaheryar with two friends at the arena in Kincardine',
  },
]

export default async function OffScreenPage() {
  const content = await getOffscreenContent()

  return (
    <main className="relative z-10 mx-auto min-h-dvh w-full max-w-[720px] px-6 pb-20 pt-28 text-foreground sm:pt-32">
      <Link
        href="/"
        className="inline-flex rounded-sm text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
      >
        Back
      </Link>

      <header className="mt-10">
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{content.title}</h1>
        <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{content.subtitle}</p>
      </header>

      <section aria-label="Photos from life outside work" className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {PHOTOS.map((photo, index) => (
          <Reveal key={photo.src} as="figure" delay={index * 0.06} y={16} className="overflow-hidden rounded-[20px] border border-border bg-secondary">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={960}
              height={720}
              sizes="(min-width: 640px) 340px, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
        ))}
      </section>

      <section aria-labelledby="outside-work" className="mt-14 border-t border-border pt-8">
        <h2 id="outside-work" className="text-2xl font-medium tracking-tight">Outside work</h2>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">{content.outsideWork}</p>
      </section>
    </main>
  )
}
