import type { Metadata } from 'next'
import { Header } from '@/components/portfolio/header'
import { Hero } from '@/components/portfolio/hero'
import { Skills } from '@/components/portfolio/skills'
import { Projects } from '@/components/portfolio/projects'
import { Footer } from '@/components/portfolio/footer'

export const metadata: Metadata = {
  title: 'Quinn Fleur',
  description:
    'Portfolio of Quinn Fleur — full-stack web developer crafting accessible, performant web experiences.',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <Hero />
      <Skills />
      <Projects />
      <Footer />
    </main>
  )
}
