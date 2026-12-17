'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

type Photo = {
  src: string
  alt: string
  aspect: string
  width: string
  x: number
  y: number
  rotate: number
}

const PHOTOS: Photo[] = [
  {
    src: '/life/couch.jpg',
    alt: 'Shaheryar laughing on a couch with two of his roommates',
    aspect: 'aspect-[4/3]',
    width: 'w-52 md:w-80',
    x: -19,
    y: -15,
    rotate: -7,
  },
  {
    src: '/life/backyard.jpg',
    alt: 'Shaheryar with two friends outside on a sunny afternoon',
    aspect: 'aspect-[4/5]',
    width: 'w-40 md:w-60',
    x: 19,
    y: -13,
    rotate: 6,
  },
  {
    src: '/life/wedding.jpg',
    alt: 'Group selfie with family and friends at a wedding',
    aspect: 'aspect-[4/5]',
    width: 'w-40 md:w-60',
    x: -13,
    y: 15,
    rotate: 4,
  },
  {
    src: '/life/arena.png',
    alt: 'Shaheryar with two friends at the arena in Kincardine',
    aspect: 'aspect-[4/5]',
    width: 'w-40 md:w-60',
    x: 16,
    y: 17,
    rotate: -5,
  },
]

function Polaroid({
  photo,
  index,
  progress,
  still,
}: {
  photo: Photo
  index: number
  progress: MotionValue<number>
  still: boolean
}) {
  const start = 0.06 + index * 0.17
  const end = start + 0.22

  const x = useTransform(progress, [start, end], [`${photo.x * 1.8}vw`, `${photo.x}vw`])
  const y = useTransform(progress, [start, end], ['85vh', `${photo.y}vh`])
  const rotate = useTransform(progress, [start, end], [photo.rotate * 4, photo.rotate])

  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <motion.figure
        style={
          still
            ? { x: `${photo.x}vw`, y: `${photo.y}vh`, rotate: photo.rotate }
            : { x, y, rotate }
        }
        className={`${photo.width} rounded-sm bg-card p-2.5 pb-10 shadow-xl ring-1 ring-border md:p-3 md:pb-14`}
      >
        <div className={`relative ${photo.aspect} overflow-hidden bg-secondary`}>
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 320px, 208px" className="object-cover" />
        </div>
      </motion.figure>
    </div>
  )
}

export function Polaroids() {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section id="off-the-screen" ref={ref} aria-label="Photos from life outside work" className="relative h-[260vh] bg-background">
      <div className="sticky top-0 h-dvh overflow-hidden">
        <p className="absolute left-6 top-24 text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground md:left-10 lg:left-16">
          Off the screen
        </p>
        {PHOTOS.map((photo, i) => (
          <Polaroid key={photo.src} photo={photo} index={i} progress={scrollYProgress} still={still} />
        ))}
      </div>
    </section>
  )
}
