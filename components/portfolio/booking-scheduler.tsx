'use client'

import { useEffect, useMemo, useState } from 'react'
import { bookingDurations, bookingLocations, hangKinds } from '@/data/booking'
import { HangKind } from '@/models/booking'
import '@/models/calendly'

const calendlyBaseUrl =
  process.env.NEXT_PUBLIC_CALENDLY_URL ?? 'https://calendly.com/quinndelafleur'

export const BookingScheduler = () => {
  const [hangKind, setHangKind] = useState<HangKind | ''>('')
  const [duration, setDuration] = useState(60)
  const [locationId, setLocationId] = useState('')
  const [customLocation, setCustomLocation] = useState('')
  const [guestName, setGuestName] = useState('')
  const [guestEmail, setGuestEmail] = useState('')

  const suggestedLocations = bookingLocations.filter((location) => {
    return hangKind !== '' && location.hangKinds.includes(hangKind)
  })

  const selectedLocationLabel = useMemo(() => {
    if (locationId === 'other') {
      return customLocation.trim()
    }
    return bookingLocations.find((location) => location.id === locationId)?.label ?? ''
  }, [customLocation, locationId])

  const selectedHang = hangKinds.find((kind) => kind.id === hangKind)
  const selectedDuration = bookingDurations.find((entry) => entry.minutes === duration)

  const calendlyUrl = useMemo(() => {
    if (!hangKind || !selectedLocationLabel || !selectedHang || !selectedDuration) {
      return ''
    }

    const params = new URLSearchParams({
      hide_gdpr_banner: '1',
      name: guestName,
      email: guestEmail,
      a1: selectedHang.label,
      a2: selectedDuration.label,
      a3: selectedLocationLabel,
    })

    return `${calendlyBaseUrl}?${params.toString()}`
  }, [guestEmail, guestName, hangKind, selectedDuration, selectedHang, selectedLocationLabel])

  useEffect(() => {
    if (!calendlyUrl) {
      return
    }

    const existing = document.querySelector('script[data-calendly="true"]')
    if (existing) {
      window.Calendly?.initInlineWidgets()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    script.setAttribute('data-calendly', 'true')
    document.body.appendChild(script)
  }, [calendlyUrl])

  return (
    <div className="space-y-8">
      <section className="quiz-card space-y-4">
        <h2 className="text-2xl font-bold text-neon-green">What kind of time?</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {hangKinds.map((kind) => {
            const isSelected = hangKind === kind.id
            return (
              <button
                key={kind.id}
                type="button"
                onClick={() => {
                  setHangKind(kind.id)
                  setLocationId('')
                }}
                aria-pressed={isSelected}
                className={`rounded-lg border p-4 text-left transition ${
                  isSelected
                    ? 'border-neon-green bg-neon-green/15'
                    : 'border-neon-cyan/30 hover:border-neon-cyan'
                }`}
              >
                <p className="font-semibold text-white">{kind.label}</p>
                <p className="mt-2 text-sm text-neon-cyan">{kind.hours}</p>
                <p className="mt-2 text-sm text-white/70">{kind.description}</p>
              </button>
            )
          })}
        </div>
      </section>

      {hangKind ? (
        <section className="quiz-card space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">How long?</h2>
          <div className="flex flex-wrap gap-2">
            {bookingDurations.map((entry) => {
              const isSelected = duration === entry.minutes
              return (
                <button
                  key={entry.minutes}
                  type="button"
                  onClick={() => {
                    setDuration(entry.minutes)
                  }}
                  aria-pressed={isSelected}
                  className={`quiz-chip ${
                    isSelected
                      ? 'border-neon-green bg-neon-green/20 text-neon-green'
                      : 'border-neon-cyan/30 text-white/85'
                  }`}
                >
                  {entry.label}
                </button>
              )
            })}
          </div>
        </section>
      ) : null}

      {hangKind ? (
        <section className="quiz-card space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">Where should we meet?</h2>
          <p className="text-white/70">
            Suggestions change with the kind of hang. You can also name another spot.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {suggestedLocations.map((location) => {
              const isSelected = locationId === location.id
              return (
                <button
                  key={location.id}
                  type="button"
                  onClick={() => {
                    setLocationId(location.id)
                  }}
                  aria-pressed={isSelected}
                  className={`rounded-lg border p-4 text-left transition ${
                    isSelected
                      ? 'border-neon-green bg-neon-green/15'
                      : 'border-neon-cyan/30 hover:border-neon-cyan'
                  }`}
                >
                  <p className="font-semibold text-white">{location.label}</p>
                  <p className="mt-1 text-sm text-white/70">{location.detail}</p>
                </button>
              )
            })}
            <button
              type="button"
              onClick={() => {
                setLocationId('other')
              }}
              aria-pressed={locationId === 'other'}
              className={`rounded-lg border p-4 text-left transition ${
                locationId === 'other'
                  ? 'border-neon-green bg-neon-green/15'
                  : 'border-neon-cyan/30 hover:border-neon-cyan'
              }`}
            >
              <p className="font-semibold text-white">Somewhere else</p>
              <p className="mt-1 text-sm text-white/70">Name a cafe, park, or neighborhood.</p>
            </button>
          </div>
          {locationId === 'other' ? (
            <label className="block">
              <span className="mb-1.5 block text-sm uppercase tracking-wide text-neon-cyan">
                Location
              </span>
              <input
                className="quiz-field"
                value={customLocation}
                onChange={(event) => {
                  setCustomLocation(event.target.value)
                }}
                placeholder="Where should Quinn meet you?"
              />
            </label>
          ) : null}
        </section>
      ) : null}

      {hangKind && selectedLocationLabel ? (
        <section className="quiz-card space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">Your details</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm uppercase tracking-wide text-neon-cyan">
                Name
              </span>
              <input
                className="quiz-field"
                value={guestName}
                autoComplete="name"
                onChange={(event) => {
                  setGuestName(event.target.value)
                }}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm uppercase tracking-wide text-neon-cyan">
                Email
              </span>
              <input
                className="quiz-field"
                type="email"
                value={guestEmail}
                autoComplete="email"
                onChange={(event) => {
                  setGuestEmail(event.target.value)
                }}
              />
            </label>
          </div>
          <p className="text-sm text-white/60">
            Calendly only shows times that are free on Quinn&apos;s calendar. Breakfast stays
            10am–12pm, lunch 11am–2pm, and dinner/hangs follow weekday 2pm–11pm or weekend
            11am–11pm once those event types are set in Calendly.
          </p>
        </section>
      ) : null}

      {calendlyUrl ? (
        <section className="quiz-card">
          <h2 className="mb-4 text-2xl font-bold text-neon-green">Pick a time</h2>
          <div
            key={calendlyUrl}
            className="calendly-inline-widget min-h-[700px] w-full overflow-hidden rounded-lg"
            data-url={calendlyUrl}
            style={{ minWidth: '320px', height: '700px' }}
          />
        </section>
      ) : null}
    </div>
  )
}
