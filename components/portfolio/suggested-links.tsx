import Image from 'next/image'
import { TradingLink } from '@/models/trading'

export const SuggestedLinks = ({
  links,
  selectedIds,
  onSelect,
}: {
  links: TradingLink[]
  selectedIds: string[]
  onSelect: ({ id }: { id: string }) => void
}) => {
  return (
    <ul className="mt-3 space-y-3">
      {links.map((link) => {
        const isSelected = selectedIds.includes(link.url)
        return (
          <li key={link.url} className="resume-program-item">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                {link.image ? (
                  <Image
                    src={link.image}
                    alt=""
                    width={80}
                    height={80}
                    className="h-20 w-20 shrink-0 rounded-md border border-neon-cyan/20 bg-black object-cover"
                  />
                ) : null}
                <div className="min-w-0">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="content-link"
                  >
                    {link.label}
                  </a>
                  {link.note ? <p className="mt-1 text-sm text-white/70">{link.note}</p> : null}
                </div>
              </div>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  onSelect({ id: link.url })
                }}
                className={`quiz-chip shrink-0 ${
                  isSelected
                    ? 'border-neon-green bg-neon-green/20 text-neon-green'
                    : 'border-neon-cyan/30 text-white/85'
                }`}
              >
                {isSelected ? 'Added to form' : 'Add to form'}
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
