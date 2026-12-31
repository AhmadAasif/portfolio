import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ahmad Aasif S — Full-Stack Developer',
  description: 'Portfolio of Ahmad Aasif S, featuring PhishShield, NEXORA ERP, and his work in software development.',
  applicationName: 'Ahmad Aasif S Portfolio',
  openGraph: {
    title: 'Ahmad Aasif S — Full-Stack Developer',
    description: 'Selected projects, background and ways to connect.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f131d',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Alatsi&family=Instrument+Sans:wght@400;500;600;700&family=Spline+Sans+Mono:wght@400;500&display=swap" rel="stylesheet" /></head><body>{children}</body></html>
}
