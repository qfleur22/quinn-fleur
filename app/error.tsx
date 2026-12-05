'use client'

import { useEffect } from 'react'
import { ErrorActions } from '@/components/portfolio/error-actions'
import { ErrorPanel } from '@/components/portfolio/error-panel'
import { ErrorPageLayout } from '@/components/portfolio/error-page-layout'
import { getErrorContent } from '@/models/error-content'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  const content = getErrorContent({ key: '500' })

  return (
    <ErrorPageLayout>
      <ErrorPanel
        content={content}
        detail={error.digest}
        actions={<ErrorActions showRetry onRetry={reset} />}
      />
    </ErrorPageLayout>
  )
}
