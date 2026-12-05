'use client'

import Link from 'next/link'

const secondaryClass =
  'inline-flex items-center justify-center rounded-lg border border-neon-cyan/40 px-6 py-3 font-bold text-neon-cyan transition hover:border-neon-green hover:text-neon-green'

export const ErrorActions = ({
  showBack = false,
  showRetry = false,
  onRetry,
}: {
  showBack?: boolean
  showRetry?: boolean
  onRetry?: () => void
}) => {
  return (
    <>
      <Link href="/" className="project-visit-button">
        Go home
      </Link>
      {showBack ? (
        <button
          type="button"
          onClick={() => {
            window.history.back()
          }}
          className={secondaryClass}
        >
          Go back
        </button>
      ) : null}
      {showRetry && onRetry ? (
        <button type="button" onClick={onRetry} className={secondaryClass}>
          Try again
        </button>
      ) : null}
    </>
  )
}
