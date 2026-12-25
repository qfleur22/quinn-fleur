'use client'

import { useEffect } from 'react'

export default function ContactRedirectPage() {
  useEffect(() => {
    window.location.replace('/about#contact')
  }, [])

  return (
    <main className="min-h-screen bg-black px-4 py-24 text-center text-white/80">
      <p>
        Taking you to{' '}
        <a href="/about#contact" className="content-link">
          contact
        </a>
        .
      </p>
    </main>
  )
}
