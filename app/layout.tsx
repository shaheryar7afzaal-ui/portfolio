import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { EB_Garamond, Geist, Geist_Mono } from 'next/font/google'
import { SiteChrome } from '@/components/site-chrome'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const garamond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-garamond',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

const DESCRIPTION =
  'Waterloo Biomedical Engineering student building healthcare software, AI systems, and full-stack applications. Open to Summer 2027 co-op.'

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
      className={`${geistSans.variable} ${geistMono.variable} ${garamond.variable} bg-background`}
    >
      <head>
        {/* Framer Motion's scroll tracking uses a ResizeObserver; when the page height shifts
            mid-frame the browser reports this harmless loop notice, which the dev overlay
            surfaces as an error. It must register before other handlers to be swallowed. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.addEventListener('error',function(e){if(e.message&&e.message.indexOf('ResizeObserver loop')===0){e.stopImmediatePropagation();e.preventDefault();}},true);`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <SiteChrome>{children}</SiteChrome>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
