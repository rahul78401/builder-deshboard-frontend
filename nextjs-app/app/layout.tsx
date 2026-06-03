import type { Metadata } from 'next'
import { Hanken_Grotesk, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { AppProvider } from '@/contexts/AppContext'

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  display: 'swap',
})

const space = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AddressBox – Builder Intelligence Platform',
  description: 'The complete platform for real estate builders to manage projects, leads, and sales.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hanken.variable} ${space.variable}`}>
      <body style={{ fontFamily: 'var(--font-hanken, "Hanken Grotesk", sans-serif)' }}>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  )
}
