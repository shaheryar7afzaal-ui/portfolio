'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ScrollTicks } from '@/components/scroll-ticks'
import { SiteFooter } from '@/components/site-footer'
import { SOCIAL_LINKS } from '@/lib/links'

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isOffscreen = pathname === '/off-screen'
  const isMainSection = pathname === '/experience' || pathname === '/projects'

  return (
    <div className={`min-h-dvh bg-background text-foreground ${isOffscreen ? 'always-dark' : ''}`}>
      <header className="fixed inset-x-0 top-14 z-50 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 w-full max-w-[720px] items-center justify-between gap-4 px-6">
          <Link
            href="/"
            className="shrink-0 text-[22px] font-semibold leading-none tracking-tight text-foreground transition-opacity hover:opacity-70 sm:text-[28px]"
          >
            Shaheryar Afzaal
          </Link>
          <nav aria-label="Social links" className="shrink-0">
            <ul className="flex items-center gap-2.5 sm:gap-5">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:text-sm"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {isMainSection && <ScrollTicks hidden={false} />}
      {children}
      {!isHome && <SiteFooter />}
    </div>
  )
}
