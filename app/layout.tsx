import type { Metadata } from 'next'
import './globals.css'
import SiteHeader from './SiteHeader'
import { cn } from '@/src/utils/cn'

export const metadata: Metadata = {
  title: { default: 'Sen UI', template: '%s — Sen UI' },
  description:
    'open-source, Zen-inspired React + TailwindCSS component library for calm, accessible UIs',
  verification: { google: '_yqDzMRVY-R6nMAt77CR3Y1u0Chzzh2520ij4KBtSnc' },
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
