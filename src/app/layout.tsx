import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import 'lenis/dist/lenis.css'

const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var c=d.dataset.theme;if(c==='dark'||c==='light'){return}var t=null;try{var s=window.localStorage.getItem('nb-portfolio-theme');if(s==='dark'||s==='light'){t=s}}catch(e){}if(!t){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){}})();`

export const metadata: Metadata = {
  title: 'Gaurab',
  description:
    'Gaurab Khadka — Computer Science graduate and Full-Stack Developer building full-stack web applications and exploring AI/ML technologies.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/favicon.svg',
  },
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  themeColor: '#eb1d42',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
