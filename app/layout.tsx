import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Abdul Ali — Full-Stack Developer & AI Engineer',
  description: 'Full-stack developer from Kenya building AI-powered SaaS products. Founder of Bloxy Studios.',
  keywords: ['Abdul Ali', 'Full-Stack Developer', 'AI Engineer', 'Kenya', 'Bloxy Studios'],
  openGraph: {
    title: 'Abdul Ali — Full-Stack Developer & AI Engineer',
    description: 'Building AI-powered products that make technology accessible.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-black noise-bg">
        {children}
      </body>
    </html>
  )
}
