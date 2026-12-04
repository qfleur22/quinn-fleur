import type { Metadata } from 'next'
import { ErrorActions } from '@/components/apothecary/error-actions'
import { ErrorPanel } from '@/components/apothecary/error-panel'
import { ErrorPageLayout } from '@/components/apothecary/error-page-layout'
import { getErrorContent } from '@/models/error-content'

export const metadata: Metadata = {
  title: 'Be right back',
  robots: { index: false, follow: false },
}

export default function MaintenancePage() {
  const content = getErrorContent({ key: '503' })

  return (
    <ErrorPageLayout>
      <ErrorPanel content={content} actions={<ErrorActions />} />
    </ErrorPageLayout>
  )
}
