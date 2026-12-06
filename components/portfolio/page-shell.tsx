import type { ReactNode } from 'react'
import { Header } from '@/components/portfolio/header'
import { Footer } from '@/components/portfolio/footer'

export const PageShell = ({
  children,
  width = 'default',
}: {
  children: ReactNode
  width?: 'default' | 'wide' | 'full'
}) => {
  const shellClass =
    width === 'full' ? 'page-shell-full' : width === 'wide' ? 'page-shell-wide' : 'page-shell'

  return (
    <main className="min-h-screen bg-black">
      <Header />
      <div className="bg-black pt-20">
        <div className={shellClass}>{children}</div>
      </div>
      <Footer />
    </main>
  )
}

export const PageIntro = ({
  title,
  children,
}: {
  title: string
  children?: ReactNode
}) => {
  return (
    <header className="page-intro">
      <h1 className="portfolio-section-heading">{title}</h1>
      {children ? <div className="page-lead">{children}</div> : null}
    </header>
  )
}

export const ContentPanel = ({
  children,
  isFlush = false,
  className = '',
}: {
  children: ReactNode
  isFlush?: boolean
  className?: string
}) => {
  const panelClass = isFlush ? 'content-panel-flush' : 'content-panel'

  return <section className={`${panelClass} ${className}`.trim()}>{children}</section>
}
