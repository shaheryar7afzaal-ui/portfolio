'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { IntroOverlay } from './intro-overlay'

type SidebarSide = 'left' | 'right' | null

type ShellState = {
  /** True once the intro has finished (or was skipped): the hero owns the signature. */
  heroSignatureVisible: boolean
  /** Which edge sidebar is currently open, so the hero name can squeeze away from it. */
  sidebar: SidebarSide
}

const ShellContext = createContext<ShellState>({
  heroSignatureVisible: false,
  sidebar: null,
})

export function useShell() {
  return useContext(ShellContext)
}

const LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

const EDGE_OPEN = 56 // px from an edge that opens a sidebar
const EDGE_CLOSE = 240 // px past which the open sidebar closes

type Phase = 'boot' | 'playing' | 'done'

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>('boot')
  const [sidebar, setSidebar] = useState<SidebarSide>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const sidebarRef = useRef<SidebarSide>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  sidebarRef.current = sidebar

  // Decide whether to play the intro: once per session, and never with reduced motion.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const played = sessionStorage.getItem('intro-played-v1')
    setPhase(reduce || played ? 'done' : 'playing')
  }, [])

  // Track viewport class so we can swap edge-hover for a tap-to-open menu.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (pointer: coarse)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Lock scroll while the intro plays.
  useEffect(() => {
    document.body.style.overflow = phase === 'playing' ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [phase])

  // Edge-hover detection (desktop only).
  useEffect(() => {
    if (phase !== 'done' || isMobile) return

    const scheduleClose = () => {
      if (closeTimer.current) return
      closeTimer.current = window.setTimeout(() => {
        setSidebar(null)
        closeTimer.current = undefined
      }, 120)
    }
    const cancelClose = () => {
      if (closeTimer.current) {
        window.clearTimeout(closeTimer.current)
        closeTimer.current = undefined
      }
    }

    const onMove = (e: MouseEvent) => {
      const w = window.innerWidth
      const x = e.clientX
      const current = sidebarRef.current
      if (x <= EDGE_OPEN) {
        cancelClose()
        if (current !== 'left') setSidebar('left')
      } else if (x >= w - EDGE_OPEN) {
        cancelClose()
        if (current !== 'right') setSidebar('right')
      } else if (current === 'left' && x > EDGE_CLOSE) {
        scheduleClose()
      } else if (current === 'right' && x < w - EDGE_CLOSE) {
        scheduleClose()
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelClose()
    }
  }, [phase, isMobile])

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem('intro-played-v1', '1')
    setPhase('done')
  }, [])

  const showDesktopNav = phase === 'done' && !isMobile
  const showMobileNav = phase === 'done' && isMobile

  return (
    <ShellContext.Provider value={{ heroSignatureVisible: phase === 'done', sidebar }}>
      {/* Hand-drawn ink filter, referenced by every SignatureMark via filter: url(#ink-roughen). */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="ink-roughen" x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves={1} seed={7} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={1.6} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <AnimatePresence>
        {phase === 'playing' && <IntroOverlay onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {/* Desktop edge-hover sidebars */}
      {showDesktopNav && (
        <>
          <EdgeHint side="left" />
          <EdgeHint side="right" />
          <AnimatePresence>
            {sidebar && (
              <EdgeSidebar
                key={sidebar}
                side={sidebar}
                onNavigate={() => setSidebar(null)}
              />
            )}
          </AnimatePresence>
        </>
      )}

      {/* Mobile hamburger + slide-in menu */}
      {showMobileNav && (
        <>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="glass fixed right-4 top-4 z-[70] flex size-11 items-center justify-center rounded-full border border-border text-foreground"
          >
            <Menu className="size-5" />
          </button>
          <AnimatePresence>
            {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
          </AnimatePresence>
        </>
      )}

      {children}
    </ShellContext.Provider>
  )
}

function EdgeHint({ side }: { side: 'left' | 'right' }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.35 }}
      transition={{ delay: 1.2, duration: 1 }}
      className={`fixed top-1/2 z-40 h-16 w-1 -translate-y-1/2 rounded-full bg-muted-foreground ${
        side === 'left' ? 'left-1.5' : 'right-1.5'
      }`}
    />
  )
}

function EdgeSidebar({
  side,
  onNavigate,
}: {
  side: 'left' | 'right'
  onNavigate: () => void
}) {
  return (
    <motion.nav
      aria-label="Primary"
      initial={{ x: side === 'left' ? '-100%' : '100%' }}
      animate={{ x: 0 }}
      exit={{ x: side === 'left' ? '-100%' : '100%' }}
      transition={{ type: 'spring', stiffness: 340, damping: 34 }}
      className={`glass fixed top-0 z-[60] flex h-dvh w-72 flex-col justify-center border-border ${
        side === 'left' ? 'left-0 border-r' : 'right-0 border-l'
      }`}
    >
      <ul className="flex flex-col gap-2 px-10">
        {LINKS.map((link, i) => (
          <motion.li
            key={link.href}
            initial={{ opacity: 0, x: side === 'left' ? -16 : 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href={link.href}
              onClick={onNavigate}
              className="block py-2 text-3xl font-medium tracking-tight text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          </motion.li>
        ))}
      </ul>
      <span className="absolute bottom-8 left-10 text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Shaheryar Afzaal
      </span>
    </motion.nav>
  )
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.nav
      aria-label="Primary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[80] flex flex-col bg-background px-8"
    >
      <div className="flex h-20 items-center justify-between">
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Menu</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex size-11 items-center justify-center rounded-full border border-border text-foreground"
        >
          <X className="size-5" />
        </button>
      </div>
      <ul className="flex flex-1 flex-col justify-center gap-4">
        {LINKS.map((link, i) => (
          <motion.li
            key={link.href}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href={link.href}
              onClick={onClose}
              className="block py-2 text-5xl font-medium tracking-tight text-foreground"
            >
              {link.label}
            </a>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  )
}
