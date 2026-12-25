import { quinnEmail } from '@/data/constants'

const emailSubscribeFallback = async ({ email }: { email: string }): Promise<void> => {
  const formData = new FormData()
  formData.append('_subject', `Help list signup from ${email}`)
  formData.append('_template', 'table')
  formData.append('_captcha', 'false')
  formData.append('Email', email)
  formData.append('List', 'Updates when Quinn needs help')

  const response = await fetch(`https://formsubmit.co/ajax/${quinnEmail}`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
    signal: AbortSignal.timeout(8000),
  })
  const result = (await response.json().catch(() => {
    return { success: false }
  })) as { success?: boolean | string }
  const isOk = response.ok && (result.success === true || result.success === 'true')
  if (!isOk) {
    throw new Error('Unable to subscribe right now.')
  }
}

export const subscribeHelpList = async ({ email }: { email: string }): Promise<void> => {
  try {
    const response = await fetch('/api/subscribe', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(8000),
    })
    const contentType = response.headers.get('content-type') ?? ''
    if (contentType.includes('application/json')) {
      const result = (await response.json().catch(() => {
        return { success: false }
      })) as { success?: boolean; message?: string }
      if (response.ok && result.success === true) {
        return
      }
    }
  } catch {
    // Same-origin Worker is missing in local Next or on Pages; fall back to email.
  }

  await emailSubscribeFallback({ email })
}
