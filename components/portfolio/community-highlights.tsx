import { CommunityHighlight } from '@/models/community-involvement'

export const CommunityHighlights = ({ highlights }: { highlights: CommunityHighlight[] }) => {
  return (
    <ul className="resume-program-list">
      {highlights.map((highlight) => {
        const title = highlight.url ? (
          <a
            href={highlight.url}
            target="_blank"
            rel="noopener noreferrer"
            className="content-link"
          >
            {highlight.title}
          </a>
        ) : (
          <span>{highlight.title}</span>
        )

        return (
          <li key={highlight.title} className="resume-program-item">
            <p className="resume-program-title">{title}</p>
            {highlight.detail ? (
              <p className="mt-2 text-white/80">{highlight.detail}</p>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
