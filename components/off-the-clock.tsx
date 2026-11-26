import Image from 'next/image'

const PHOTOS = [
  {
    src: '/life/arena.png',
    alt: 'Shaheryar with two friends at the arena in Kincardine',
    tilt: '-rotate-2',
  },
  {
    src: '/life/backyard.jpg',
    alt: 'Shaheryar with two friends outside on a sunny afternoon',
    tilt: 'rotate-2',
  },
]

export function OffTheClock() {
  return (
    <section aria-labelledby="off-the-clock" className="bg-background py-24 text-foreground md:py-32">
      <div className="mx-auto grid w-full max-w-[1920px] gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">Off the clock</p>
          <h2 id="off-the-clock" className="mt-5 text-balance text-3xl font-medium leading-tight tracking-tight md:text-5xl">
            Outside work
          </h2>
          <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            {
              "I'm from Kincardine, a small town in Ontario, where I spend my time at the beach and on the golf course. I've played hockey my whole life and I'm a lifelong Buffalo Bills fan."
            }
          </p>
        </div>
        <ul className="flex flex-wrap items-start justify-center gap-8 lg:col-span-7 lg:justify-end">
          {PHOTOS.map((photo) => (
            <li
              key={photo.src}
              className={`w-60 rounded-sm border border-border bg-card p-3 pb-10 shadow-lg md:w-72 ${photo.tilt}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 288px, 240px"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
