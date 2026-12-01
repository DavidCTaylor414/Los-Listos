import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Los Listos',
  description: 'Notice of contract termination.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
