import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Portfolio',
  robots: { index: false, follow: true },
}

export default function PortfolioRedirectPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-4 text-center text-white">
      <meta httpEquiv="refresh" content="0; url=/" />
      <p>
        Moved to the{' '}
        <Link href="/" className="text-neon-cyan underline underline-offset-4">
          home page
        </Link>
        .
      </p>
    </main>
  )
}
