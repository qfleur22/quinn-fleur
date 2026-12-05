import type { Metadata } from 'next'
import { Header } from '@/components/portfolio/header'
import { Footer } from '@/components/portfolio/footer'
import { GiftsQuiz } from '@/components/portfolio/gifts-quiz'

export const metadata: Metadata = {
  title: 'Gift quiz',
  description:
    'Tell Quinn what to make — herbal goods, infusions, baked treats, perfume oils, and more.',
}

export default function GiftsPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <div className="bg-black pt-20">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-gradient md:text-5xl">Gifts from Quinn</h1>
            <p className="mx-auto max-w-2xl text-lg text-white/75">
              Tis' the season! Want to exchange gifts? I'd love to make something for you.
              Start with your name, then pick a direction. Each category unlocks the matching
              questions. Answers go to quinndelafleur@gmail.com and into my gift sheet.
              <br />
              If anything is overwhelming, leave it blank! Just let me know what you can and I'll handle the rest.
            </p>
          </div>
          <GiftsQuiz />
        </div>
      </div>
      <Footer />
    </main>
  )
}
