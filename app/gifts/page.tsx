import type { Metadata } from 'next'
import { GiftsQuizLoader } from '@/components/portfolio/gifts-quiz-loader'
import { PageIntro, PageShell } from '@/components/portfolio/page-shell'

export const metadata: Metadata = {
  title: 'Gift quiz',
  description:
    'Tell Quinn what to make — herbal goods, infusions, baked treats, perfume oils, and more.',
}

export default function GiftsPage() {
  return (
    <PageShell>
      <PageIntro title="Gifts from Quinn">
        Tis the season! Want to exchange gifts? I would love to make something for you. Start with
        your name, then pick a direction. Each category unlocks the matching questions. Answers go
        to Quinn and into the gift sheet.
        <br />
        If anything is overwhelming, leave it blank. Share what you can and Quinn will handle the
        rest.
      </PageIntro>
      <GiftsQuizLoader />
      <p className="mt-10 text-center text-lg text-white/80">
        Want to know what I want? Check out the{' '}
        <a href="/trading" className="content-link">
          trading page
        </a>
        .
      </p>
    </PageShell>
  )
}
