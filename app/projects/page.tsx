import type { Metadata } from 'next'
import { FeaturedProjectGrid } from '@/components/portfolio/featured-project-grid'
import { PageIntro, PageShell } from '@/components/portfolio/page-shell'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Featured work by Quinn Fleur, including Neuroqueer Apothecary, DBT Coping Skills, and T4TCLT.',
}

export default function ProjectsPage() {
  return (
    <PageShell width="wide">
      <PageIntro title="Featured Projects">
        Selected web work focused on community resources, accessibility, and care tools.
      </PageIntro>
      <FeaturedProjectGrid />
    </PageShell>
  )
}
