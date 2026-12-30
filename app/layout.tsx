import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ResizeObserverNoiseFilter } from '@/components/resize-observer-noise-filter'
import { SiteChrome } from '@/components/site-chrome'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

const DESCRIPTION =
  'Biomedical Engineering student at the University of Waterloo building healthcare software, AI systems, and brain-computer interface research.'

export const metadata: Metadata = {
  title: {
    default: 'Shaheryar Afzaal, Biomedical & Software Engineer',
    template: '%s | Shaheryar Afzaal',
  },
  description: DESCRIPTION,
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    title: 'Shaheryar Afzaal, Biomedical & Software Engineer',
    description: DESCRIPTION,
    siteName: 'Shaheryar Afzaal',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaheryar Afzaal, Biomedical & Software Engineer',
    description: DESCRIPTION,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <ResizeObserverNoiseFilter />
        <SiteChrome>{children}</SiteChrome>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
