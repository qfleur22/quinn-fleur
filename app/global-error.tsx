'use client'

import { useEffect } from 'react'
import { bodyFontClassName } from '@/app/fonts'
import { ErrorActions } from '@/components/portfolio/error-actions'
import { ErrorPanel } from '@/components/portfolio/error-panel'
import { ErrorPageLayout } from '@/components/portfolio/error-page-layout'
import { getErrorContent } from '@/models/error-content'
import './globals.css'

export default function GlobalError({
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
    <html lang="en">
      <body className={bodyFontClassName}>
        <ErrorPageLayout>
          <ErrorPanel
            content={content}
            detail={error.digest}
            actions={<ErrorActions showRetry onRetry={reset} />}
          />
        </ErrorPageLayout>
      </body>
    </html>
  )
}
