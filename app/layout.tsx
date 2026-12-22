import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'T3 Code | The best way to manage your agents',
  description: 'The open-source control plane for coding agents. Orchestrate Claude Code, Codex, Antigravity, OpenCode, Grok Build, and Muse Code from one surface. Bring your own subscription. Fork the whole thing.',
  generator: 'T3 Code',
  icons: {
    icon: [
      { url: '/t3/favicon.ico' },
      { url: '/t3/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/t3/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: '/t3/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <head>
        {/* Animated pieces start hidden only when there is a script to reveal them. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
