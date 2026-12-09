'use client'

import { useState } from 'react'
import { submitSiteForm } from '@/utils/submit-site-form'

const helpListName = 'Updates when Quinn needs help'

export const HelpListSignup = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubscribe = async () => {
    if (!email.trim() || !email.includes('@')) {
      setStatus('error')
      setErrorMessage('Add an email to subscribe.')
      return
    }

    setStatus('sending')
    setErrorMessage('')
    try {
      await submitSiteForm({
        submission: {
          subject: `Help list signup from ${email.trim()}`,
          submittedAt: new Date().toISOString(),
          summary: {
            Email: email.trim(),
            List: helpListName,
          },
          raw: '',
        },
      })
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('error')
      setErrorMessage('Could not subscribe right now. Try again, or email quinndelafleur@gmail.com.')
    }
  }

  if (status === 'sent') {
    return (
      <p className="text-lg text-neon-green">
        You&apos;re on the list. I&apos;ll write when I need help.
      </p>
    )
  }

  return (
    <div className="space-y-3">
      <p className="text-lg text-white/80">
        OR join the email list for updates when Quinn needs help.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="block min-w-0 flex-1">
          <span className="sr-only">Email</span>
          <input
            className="quiz-field"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
            }}
          />
        </label>
        <button
          type="button"
          disabled={status === 'sending'}
          onClick={() => {
            void handleSubscribe()
          }}
          className="project-visit-button shrink-0 disabled:opacity-60"
        >
          {status === 'sending' ? 'Subscribing…' : 'Subscribe'}
        </button>
      </div>
      {status === 'error' ? <p className="text-sm text-red-300">{errorMessage}</p> : null}
    </div>
  )
}
