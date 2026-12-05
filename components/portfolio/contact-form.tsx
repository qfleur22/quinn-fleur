'use client'

import { useState } from 'react'

const MAIL_TO = 'quinndelafleur@gmail.com'

export const ContactForm = ({
  subject = 'A note from quinnfleur.com',
}: {
  subject?: string
}) => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async ({ event }: { event: React.FormEvent<HTMLFormElement> }) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name || !email || !message) {
      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${MAIL_TO}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Unable to send the note')
      }

      form.reset()
      setStatus('sent')
    } catch (error) {
      console.error(error)
      const encodedSubject = encodeURIComponent(`A note from ${name}`)
      const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)
      window.location.href = `mailto:${MAIL_TO}?subject=${encodedSubject}&body=${body}`
      setStatus('idle')
    }
  }

  if (status === 'sent') {
    return (
      <p className="rounded-lg border border-neon-green/50 bg-neon-green/10 px-4 py-6 text-center text-lg text-neon-green">
        Thanks — your message is on its way.
      </p>
    )
  }

  const fieldClassName =
    'w-full rounded-lg border border-neon-cyan/30 bg-black/50 px-3 py-2 text-white outline-none ring-neon-cyan placeholder:text-white/40 focus:ring-2'

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit({ event })
      }}
      className="space-y-5"
    >
      <input type="hidden" name="_subject" value={subject} />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

      <label className="block">
        <span className="mb-1.5 block text-sm uppercase tracking-wide text-neon-cyan">Name</span>
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          className={fieldClassName}
        />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm uppercase tracking-wide text-neon-cyan">Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          className={fieldClassName}
        />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm uppercase tracking-wide text-neon-cyan">Message</span>
        <textarea
          name="message"
          required
          rows={6}
          className={`${fieldClassName} resize-y`}
        />
      </label>

      {status === 'error' ? (
        <p className="text-sm text-neon-magenta">Please fill in every field before sending.</p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="project-visit-button disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send a message'}
      </button>
    </form>
  )
}
