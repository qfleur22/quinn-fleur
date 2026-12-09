import type { ReactNode } from 'react'
import { Minus, Plus } from 'lucide-react'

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
      <summary className="expandable-summary">
        <span>{title}</span>
        <Plus className="expandable-toggle expandable-toggle-plus" aria-hidden="true" />
        <Minus className="expandable-toggle expandable-toggle-minus" aria-hidden="true" />
      </summary>
      <div className="expandable-body">{children}</div>
    </details>
  )
}
