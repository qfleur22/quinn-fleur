import type { Metadata } from 'next'
import { ContentCard, ContentPageLayout } from '@/components/apothecary/content-page-layout'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Writing from the Neuroqueer Apothecary — coming soon.',
}

export default function BlogPage() {
  return (
    <ContentPageLayout>
      <ContentCard title="Blog">
        <p>
          This book is still being bound. I&apos;m gathering essays and notes, and they&apos;ll
          live here when they&apos;re ready to leave the desk.
        </p>
        <p className="font-script text-2xl text-room-teal">Check back soon.</p>
      </ContentCard>
    </ContentPageLayout>
  )
}
