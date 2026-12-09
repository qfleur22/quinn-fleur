import type { ReactNode } from 'react'

export const ExpandableSection = ({
  title,
  children,
  isOpen = false,
}: {
  title: string
  children: ReactNode
  isOpen?: boolean
}) => {
  return (
    <details className="expandable-section" {...(isOpen ? { open: true } : {})}>
      <summary className="expandable-summary">{title}</summary>
      <div className="expandable-body">{children}</div>
    </details>
  )
}
