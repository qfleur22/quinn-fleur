import type { Metadata } from 'next'
import { BookingScheduler } from '@/components/portfolio/booking-scheduler'
import { PageIntro, PageShell } from '@/components/portfolio/page-shell'

export const metadata: Metadata = {
  title: 'Book time with Quinn',
  description:
    'Book breakfast, lunch, dinner, or a hang with Quinn Fleur. Calendly only offers times that are free on the calendar.',
}

export default function BookingPage() {
  return (
    <PageShell width="full">
      <PageIntro title="Book time with Quinn">
        Pick a hang, a length, and a time. Calendly only shows slots that are free on the calendar.
      </PageIntro>
      <BookingScheduler />
    </PageShell>
  )
}
