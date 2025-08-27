import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Homepage Theme Catcher',
  description: 'A tool for capturing and analyzing homepage themes and visual styles',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-inter bg-primary-background text-text-primary">
        {children}
      </body>
    </html>
  )
}