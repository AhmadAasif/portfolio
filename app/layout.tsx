import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ahmad Aasif S — Developer',
  description: 'Portfolio of Ahmad Aasif S, showcasing PhishShield and NEXORA ERP.',
  applicationName: 'Ahmad Aasif S Portfolio',
  openGraph: {
    title: 'Ahmad Aasif S — Developer',
    description: 'Selected projects, background and ways to connect.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07090d',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
