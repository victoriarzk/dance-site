import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Victoria — Hip-Hop & Choreography',
  description:
    'Online Hip-Hop & Choreography lessons with Victoria. Book a session, pay securely, and dance — anywhere, anytime.',
  openGraph: {
    title: 'Victoria — Hip-Hop & Choreography',
    description: 'Online Hip-Hop & Choreography lessons with Victoria.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans bg-[#0a0a0a] text-white antialiased">
        {children}
      </body>
    </html>
  )
}
