import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'What happened to my book and iPad',
  description: 'Photos of a damaged book, a smashed iPad, and the messages that came with them.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
