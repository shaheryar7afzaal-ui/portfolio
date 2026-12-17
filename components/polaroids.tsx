'use client'

import Image from 'next/image'

type Photo = {
  src: string
  alt: string
  aspect: string
}

const PHOTOS: Photo[] = [
  {
    src: '/life/couch.jpg',
    alt: 'Shaheryar laughing on a couch with two of his roommates',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/life/backyard.jpg',
    alt: 'Shaheryar with two friends outside on a sunny afternoon',
    aspect: 'aspect-[4/5]',
  },
  {
    src: '/life/wedding.jpg',
    alt: 'Group selfie with family and friends at a wedding',
    aspect: 'aspect-[4/5]',
  },
  {
    src: '/life/arena.png',
    alt: 'Shaheryar with two friends at the arena in Kincardine',
    aspect: 'aspect-[4/5]',
  },
]

export function Polaroids() {
  return (
    <section id="off-the-screen" aria-labelledby="off-the-screen-heading" className="bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto w-full max-w-[1080px] px-6 md:px-10">
        <h2 id="off-the-screen-heading" className="mb-8 text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground md:mb-10">
          Off the screen
        </h2>
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {PHOTOS.map((photo) => (
            <figure key={photo.src} className="rounded-sm bg-card p-2 shadow-lg ring-1 ring-border md:p-3">
              <div className={`relative ${photo.aspect} overflow-hidden bg-secondary`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 500px, 50vw" className="object-cover" />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
