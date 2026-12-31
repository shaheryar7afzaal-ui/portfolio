'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { PlayAscii } from '@/components/play-ascii'

const SPOTIFY_TRACK = '3t8pnImpBpOwxdtYBpKvA9' // The Motion, Drake

type Row = {
  label: string
  value: string
  /** what the right-hand cue says, for rows you can press */
  cue?: ReactNode
  onClick?: () => void
  expanded?: boolean
  panel?: ReactNode
}

const SPOTIFY_HEIGHT = 152 // Spotify's standard embed height; shorter sizes clip its layout
const SLIDE_MS = 320

/** Spotify's player for the song, faded in once it has loaded so it never pops in half-drawn. */
function SpotifyPlayer() {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="relative mb-4 overflow-hidden rounded-[12px] bg-foreground/5" style={{ height: SPOTIFY_HEIGHT }}>
      <iframe
        title="The Motion by Drake on Spotify"
        src={`https://open.spotify.com/embed/track/${SPOTIFY_TRACK}?utm_source=generator`}
        width="100%"
        height={SPOTIFY_HEIGHT}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        onLoad={() => setLoaded(true)}
        className={`block w-full border-0 transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ height: SPOTIFY_HEIGHT, colorScheme: 'normal' }}
      />
    </div>
  )
}

const ROW = 'flex w-full items-baseline justify-between gap-6 border-t border-foreground/15 py-4'
const LABEL = 'text-lg text-foreground sm:text-xl'
const VALUE = 'text-base text-foreground/70 sm:text-lg'

export function Favourites() {
  const [playing, setPlaying] = useState(false)
  // The player slides open, and on close slides shut before it's removed, which also stops the music.
  const [songOpen, setSongOpen] = useState(false)
  const [songMounted, setSongMounted] = useState(false)
  const closeTimer = useRef(0)
  const toggleSong = () => {
    clearTimeout(closeTimer.current)
    if (songOpen) {
      setSongOpen(false)
      closeTimer.current = window.setTimeout(() => setSongMounted(false), SLIDE_MS)
    } else {
      setSongMounted(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setSongOpen(true)))
    }
  }
  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const rows: Row[] = [
    { label: 'Favourite team', value: 'The Bills', cue: '▶', onClick: () => setPlaying(true) },
    {
      label: 'Favourite song',
      value: 'The Motion by Drake',
      cue: songOpen ? '■' : '▶',
      onClick: toggleSong,
      expanded: songOpen,
      panel: songMounted ? <SpotifyPlayer /> : null,
    },
    { label: 'Favourite show', value: 'How I Met Your Mother' },
    { label: 'Favourite movie', value: 'Cars 2' },
    { label: 'Hometown', value: 'Kincardine' },
  ]

  return (
    <section aria-labelledby="favourites-heading" className="mt-16 sm:mt-20">
      <h2 id="favourites-heading" className="text-base text-muted-foreground">
        Favourites
      </h2>

      <ul className="mt-3">
        {rows.map((row) => (
          <li key={row.label}>
            {row.onClick ? (
              <button
                type="button"
                onClick={row.onClick}
                aria-expanded={row.panel ? row.expanded : undefined}
                className={`group text-left ${ROW}`}
              >
                <span className={LABEL}>{row.label}</span>
                <span className={`flex items-baseline gap-2 transition-colors group-hover:text-foreground ${VALUE}`}>
                  <span className="underline decoration-foreground/30 decoration-1 underline-offset-4 transition-colors group-hover:decoration-foreground">
                    {row.value}
                  </span>
                  <span aria-hidden="true" className="w-3 translate-y-px text-center text-xs">
                    {row.cue}
                  </span>
                </span>
              </button>
            ) : (
              <div className={ROW}>
                <span className={LABEL}>{row.label}</span>
                <span className={VALUE}>{row.value}</span>
              </div>
            )}
            {row.panel !== undefined && (
              <div
                className="grid transition-[grid-template-rows,opacity] ease-out"
                style={{
                  gridTemplateRows: row.expanded ? '1fr' : '0fr',
                  opacity: row.expanded ? 1 : 0,
                  transitionDuration: `${SLIDE_MS}ms`,
                }}
              >
                <div className="min-h-0 overflow-hidden">{row.panel}</div>
              </div>
            )}
          </li>
        ))}
      </ul>

      <PlayAscii open={playing} onClose={() => setPlaying(false)} />
    </section>
  )
}
