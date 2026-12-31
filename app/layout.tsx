import type { Metadata } from 'next'
import './globals.css'
import SiteHeader from './SiteHeader'
import { siteUrl } from './site'
import { cn } from '@/src/utils/cn'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Sen UI', template: '%s — Sen UI' },
  description:
    'open-source, Zen-inspired React + TailwindCSS component library for calm, accessible UIs',
  verification: { google: '_yqDzMRVY-R6nMAt77CR3Y1u0Chzzh2520ij4KBtSnc' },
  robots: { 'max-image-preview': 'large' },
  // './' becomes each page's own address, and Next fills the share title and description from the page's.
  // A page that sets its own openGraph replaces all of this, image included.
  alternates: { canonical: './' },
  openGraph: { siteName: 'Sen UI', type: 'website', url: './' },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="relative flex min-h-dvh flex-col antialiased">
        <SiteHeader />
        <div
          id="site-content"
          tabIndex={-1}
          className={cn(
            'flex min-h-0 flex-1 flex-col overflow-y-auto',
            'relative'
          )}
        >
          {children}
        </div>
      </body>
    </html>
  )
}
