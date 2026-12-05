import type { ReactNode } from 'react'
import type { ErrorContent } from '@/models/error-content'

export const ErrorPanel = ({
  content,
  detail,
  actions,
}: {
  content: ErrorContent
  detail?: string
  actions?: ReactNode
}) => {
  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="skill-card text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-neon-cyan">{content.title}</p>
        <p className="mt-3 text-6xl font-bold text-gradient sm:text-7xl">{content.code}</p>
        <p className="mt-4 text-lg leading-relaxed text-white/80">{content.message}</p>
        {detail ? (
          <p className="mt-2 font-mono text-xs text-white/40">Ref: {detail}</p>
        ) : null}
        {actions ? (
          <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>
        ) : null}
      </div>
    </div>
  )
}
