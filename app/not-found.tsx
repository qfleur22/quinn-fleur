import { ErrorActions } from '@/components/portfolio/error-actions'
import { ErrorPanel } from '@/components/portfolio/error-panel'
import { ErrorPageLayout } from '@/components/portfolio/error-page-layout'
import { getErrorContent } from '@/models/error-content'

export default function NotFound() {
  const content = getErrorContent({ key: '404' })

  return (
    <ErrorPageLayout>
      <ErrorPanel content={content} actions={<ErrorActions showBack />} />
    </ErrorPageLayout>
  )
}
