import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bitkoning Mining Dashboard',
  description: 'Bitcoin mining rewards distribution dashboard for f2pool',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  )
}
