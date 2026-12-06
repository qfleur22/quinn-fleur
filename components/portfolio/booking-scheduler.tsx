import { CalendlyEmbed } from '@/components/portfolio/calendly-embed'
import { ContentPanel } from '@/components/portfolio/page-shell'
import { bookingLocations } from '@/data/booking'

export const BookingScheduler = () => {
  return (
    <div className="w-full space-y-8">
      <CalendlyEmbed />

      <ContentPanel className="space-y-4">
        <h2 className="text-2xl font-bold text-neon-green">How to use</h2>
        <p className="text-lg leading-relaxed text-white/85">
          Choose the hang type, then select the time length at the top. Choose the time you&apos;d
          like to meet and then input your information.
        </p>
        <div>
          <h3 className="mb-2 text-xl font-semibold text-neon-cyan">Location suggestions</h3>
          <ul className="space-y-1 text-lg text-white/85">
            {bookingLocations.map((location) => {
              return (
                <li key={location.id}>
                  {location.label} — {location.detail}
                </li>
              )
            })}
          </ul>
        </div>
      </ContentPanel>
    </div>
  )
}
