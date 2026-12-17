'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ScrollTicks } from '@/components/scroll-ticks'
import { SiteFooter } from '@/components/site-footer'
import { SOCIAL_LINKS } from '@/lib/links'

const LINKS = [
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
]

const EASE = [0.16, 1, 0.3, 1] as const

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const locked = menuOpen
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [pathname, menuOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <header className={`fixed inset-x-0 z-50 bg-background/85 backdrop-blur-md ${pathname === '/' ? 'top-12' : 'top-0'}`}>
        <div className={`mx-auto flex h-14 w-full items-center justify-between px-6 md:px-10 ${pathname === '/' ? 'max-w-[920px]' : 'max-w-[1920px] lg:px-16'}`}>
          <Link href="/" className={`${pathname === '/' ? 'text-[20px]' : 'text-sm'} font-medium tracking-tight text-foreground`}>
            Shaheryar Afzaal
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {LINKS.map((link) => {
                const active = pathname === link.href
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={`${pathname === '/' ? 'text-[18px]' : 'text-sm'} transition-colors hover:text-foreground ${
                        active ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
              <li aria-hidden="true" className="h-4 w-px bg-border" />
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${pathname === '/' ? 'text-[18px]' : 'text-sm'} text-muted-foreground transition-colors hover:text-foreground`}
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="relative z-[60] -mr-2 p-2 text-sm text-foreground md:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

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
              {[{ href: '/', label: 'Home' }, ...LINKS].map((link, index) => {
                const active = pathname === link.href
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + index * 0.05, duration: 0.4, ease: EASE }}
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

      {pathname !== '/' && <ScrollTicks hidden={menuOpen} />}

      {children}
      {pathname !== '/' && <SiteFooter />}
    </>
  )
}
