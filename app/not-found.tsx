import { ErrorActions } from '@/components/apothecary/error-actions'
import { ErrorPanel } from '@/components/apothecary/error-panel'
import { ErrorPageLayout } from '@/components/apothecary/error-page-layout'
import { getErrorContent } from '@/models/error-content'

export default function NotFound() {
  const content = getErrorContent({ key: '404' })

  return (
    <ErrorPageLayout>
      <ErrorPanel content={content} actions={<ErrorActions showBack />} />
    </ErrorPageLayout>
  )
}
