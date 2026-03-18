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
  title: 'MoveStudio — Online Dance Lessons',
  description:
    'Book world-class online dance lessons. From hip-hop to salsa, find your rhythm with our pro coaches.',
  openGraph: {
    title: 'MoveStudio — Online Dance Lessons',
    description: 'Book world-class online dance lessons.',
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
