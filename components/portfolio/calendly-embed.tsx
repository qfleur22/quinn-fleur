'use client'

import { useEffect } from 'react'
import '@/models/calendly'

const calendlyUrl =
  process.env.NEXT_PUBLIC_CALENDLY_URL ?? 'https://calendly.com/quinndelafleur'

export const CalendlyEmbed = () => {
  useEffect(() => {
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
  }, [])

  return (
    <div className="calendly-embed">
      <div
        className="calendly-inline-widget"
        data-url={`${calendlyUrl}?hide_gdpr_banner=1&embed_domain=quinnfleur.com&embed_type=Inline`}
        style={{ minWidth: '100%', width: '100%', height: '1100px' }}
      />
    </div>
  )
}
