import type { ReactNode } from 'react'
import { Header } from '@/components/portfolio/header'
import { Footer } from '@/components/portfolio/footer'

export const ErrorPageLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      <Header />
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-16 pt-28">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 via-neon-purple/20 to-neon-magenta/20" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(#00ff9f 1px, transparent 1px), linear-gradient(90deg, #00ff9f 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        <div className="relative z-10 w-full">{children}</div>
      </div>
      <Footer />
    </main>
  )
}
