'use client'

import { BookshelfNavigation } from '@/components/apothecary/bookshelf-navigation'
import { LivingRoomFooter } from '@/components/apothecary/living-room-footer'

export const ErrorPageLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="wall-paper flex h-[100dvh] flex-col overflow-hidden text-black">
      <div className="shrink-0">
        <BookshelfNavigation sticky={false} />
      </div>
      <main className="flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 py-2">
        {children}
      </main>
      <div className="shrink-0">
        <LivingRoomFooter compact />
      </div>
    </div>
  )
}
