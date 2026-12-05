import type { Metadata } from 'next'
import { Header } from '@/components/portfolio/header'
import { Footer } from '@/components/portfolio/footer'
import { BookingScheduler } from '@/components/portfolio/booking-scheduler'

export const metadata: Metadata = {
  title: 'Book time with Quinn',
  description:
    'Book breakfast, lunch, dinner, or a hang with Quinn Fleur. Calendly only offers times that are free on my calendar.',
}

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <div className="bg-black pt-20">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-gradient md:text-5xl">Book time with Quinn</h1>
            <p className="mx-auto max-w-2xl text-lg text-white/75">
              Breakfast, coffee, or tea from 10am–12pm. Lunch anytime 11am–2pm. Dinner or a hang
              2pm–11pm on weekdays, or 11am–11pm on weekends. Choose a length and a place, then pick a
              slot. Calendly hides anything that conflicts with my live calendar.
            </p>
          </div>
          <BookingScheduler />
        </div>
      </div>
      <Footer />
    </main>
  )
}
