import Link from 'next/link'

export const ThemedLink = ({
  href,
  children,
  isExternal = false,
}: {
  href: string
  children: React.ReactNode
  isExternal?: boolean
}) => {
  const isRemote =
    isExternal || href.startsWith('http') || href.startsWith('mailto:')

  if (isRemote) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="themed-link"
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className="themed-link">
      {children}
    </Link>
  )
}
