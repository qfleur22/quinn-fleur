import type { Metadata } from 'next'
import { bodyFontClassName } from '@/app/fonts'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Quinn Fleur',
    template: '%s · Quinn Fleur',
  },
  description:
    'Portfolio of Quinn Fleur — full-stack web developer crafting accessible, performant web experiences.',
  openGraph: {
    title: 'Quinn Fleur',
    description:
      'Portfolio of Quinn Fleur — full-stack web developer crafting accessible, performant web experiences.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={bodyFontClassName} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
