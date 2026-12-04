import { BookshelfNavigation } from '@/components/apothecary/bookshelf-navigation'
import { LivingRoomFooter } from '@/components/apothecary/living-room-footer'

export const ContentPageLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="wall-paper flex min-h-screen flex-col overflow-x-hidden text-black">
      <BookshelfNavigation />
      <div className="flex-1">{children}</div>
      <LivingRoomFooter />
    </div>
  )
}

export const ContentCard = ({
  title,
  children,
  wide = false,
}: {
  title: string
  children: React.ReactNode
  wide?: boolean | 'xl'
}) => {
  const widthClass = wide === 'xl' ? 'max-w-4xl' : wide ? 'max-w-3xl' : 'max-w-2xl'

  return (
    <article className={`mx-auto px-4 py-14 sm:px-6 ${widthClass}`}>
      <div className="ornate-gold p-3">
        <div className="content-card-inner">
          <h1 className="content-card-title">{title}</h1>
          <div className="content-card-prose">{children}</div>
        </div>
      </div>
    </article>
  )
}
