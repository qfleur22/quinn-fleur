import type { Metadata } from 'next'
import { ErrorActions } from '@/components/portfolio/error-actions'
import { ErrorPanel } from '@/components/portfolio/error-panel'
import { ErrorPageLayout } from '@/components/portfolio/error-page-layout'
import { getErrorContent } from '@/models/error-content'

export const metadata: Metadata = {
  title: 'Access denied',
  robots: { index: false, follow: false },
}

export default function ForbiddenPage() {
  const content = getErrorContent({ key: '403' })

  return (
    <ErrorPageLayout>
      <ErrorPanel content={content} actions={<ErrorActions showBack />} />
    </ErrorPageLayout>
  )
}
