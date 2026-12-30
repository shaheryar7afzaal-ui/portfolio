'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ScrollTicks } from '@/components/scroll-ticks'
import { SiteFooter } from '@/components/site-footer'
import { SOCIAL_LINKS } from '@/lib/links'

type ChromeState = {
  /** True while the home intro is playing (scroll locked, header hidden). */
  introPlaying: boolean
  setIntroPlaying: (playing: boolean) => void
}

const ChromeContext = createContext<ChromeState>({
  introPlaying: false,
  setIntroPlaying: () => {},
})

export function useChrome() {
  return useContext(ChromeContext)
}

const LINKS = [
  { href: '/projects', label: 'Projects' },
  { href: '/projects#writing-heading', label: 'Technical Writing' },
  { href: '/experience', label: 'Experience' },
  { href: '/#favourites', label: 'Favourites' },
]

const EASE = [0.16, 1, 0.3, 1] as const

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [introPlaying, setIntroPlaying] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    document.body.style.overflow = introPlaying || menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [introPlaying, menuOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const setIntro = useCallback((playing: boolean) => setIntroPlaying(playing), [])

  return (
    <ChromeContext.Provider value={{ introPlaying, setIntroPlaying: setIntro }}>
      <motion.header
        initial={false}
        animate={{ opacity: introPlaying ? 0 : 1, y: introPlaying ? -8 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 bg-background/85 backdrop-blur-md ${
          introPlaying ? 'pointer-events-none' : ''
        }`}
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6 sm:px-8">
          <Link href="/" className="shrink-0 text-base font-medium tracking-tight text-foreground">
            Shaheryar Afzaal
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-5 lg:gap-8">
              {LINKS.map((link) => {
                const active = pathname === link.href || (link.href === '/#favourites' && pathname === '/')
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={`text-base transition-colors hover:text-foreground ${
                        active ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="relative z-[60] -mr-2 p-2 text-sm text-foreground md:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-background px-6 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {[{ href: '/', label: 'Home' }, ...LINKS].map((link, i) => {
                const active = pathname === link.href || (link.href === '/#favourites' && pathname === '/')
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + i * 0.05, duration: 0.4, ease: EASE }}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={`block py-2 text-5xl font-medium tracking-tighter ${
                        active ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                )
              })}
            </ul>
            <ul className="mt-10 flex flex-wrap gap-6">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-foreground underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <ScrollTicks hidden={introPlaying || menuOpen} />

      {children}
      <SiteFooter />
    </ChromeContext.Provider>
  )
}
