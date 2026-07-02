import React from "react"
import type { Metadata } from 'next'
import { Orbitron, Space_Grotesk, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gaurab | Creative & Digital Experience Designer',
  description:
    "Explore Gaurab's portfolio of innovative digital experiences. Designer and developer creating beautiful, dynamic web solutions.",
  generator: 'v0.app',
  openGraph: {
    title: 'Gaurab | Creative & Digital Experience Designer',
    description: "Innovative portfolio showcasing Gaurab's design and development expertise",
    type: 'website',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${orbitron.variable} ${poppins.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
