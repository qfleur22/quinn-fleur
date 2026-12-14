import { giftsSheetWebhook, quinnEmail } from './data/constants'

export interface SiteFormEnv {
  GIFTS_SHEET_WEBHOOK?: string
  BREVO_API_KEY?: string
  BREVO_LIST_ID?: string
}

interface Env extends SiteFormEnv {
  ASSETS: { fetch: (request: Request) => Promise<Response> }
}

const jsonResponse = ({
  body,
  status = 200,
}: {
  body: { success: boolean; message?: string }
  status?: number
}): Response => {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export const handleSiteForm = async ({
  request,
  env,
  pageUrl,
  fallbackSubject,
}: {
  request: Request
  env: SiteFormEnv
  pageUrl: string
  fallbackSubject: string
}): Promise<Response> => {
  if (request.method !== 'POST') {
    return jsonResponse({ body: { success: false, message: 'Method not allowed' }, status: 405 })
  }

  let submission: {
    subject?: string
    summary?: Record<string, string>
    submittedAt?: string
    raw?: string
    visitorCopyEmail?: string
  }

  try {
    submission = (await request.json()) as typeof submission
  } catch {
    return jsonResponse({ body: { success: false, message: 'Invalid form payload' }, status: 400 })
  }

  const summary = submission.summary ?? {}
  const filledFields = Object.entries(summary).filter(([, value]) => {
    return value.trim() !== ''
  })

  const formBody = new URLSearchParams()
  formBody.set('_subject', submission.subject ?? fallbackSubject)
  formBody.set('_template', 'table')
  formBody.set('_captcha', 'false')
  formBody.set('_url', pageUrl)
  formBody.set('submittedAt', submission.submittedAt ?? new Date().toISOString())
  if (submission.visitorCopyEmail) {
    formBody.set('_cc', submission.visitorCopyEmail)
  }
  filledFields.forEach(([key, value]) => {
    formBody.set(key, value)
  })

  const emailResponse = await fetch(`https://formsubmit.co/ajax/${quinnEmail}`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
    },
    body: formBody,
    signal: AbortSignal.timeout(12000),
  })
  const emailText = await emailResponse.text()
  let emailJson: { success?: boolean | string; message?: string } | null = null
  try {
    emailJson = JSON.parse(emailText) as { success?: boolean | string; message?: string }
  } catch {
    emailJson = null
  }
  const emailOk =
    emailResponse.status >= 200 &&
    emailResponse.status < 400 &&
    (emailJson ? emailJson.success === true || emailJson.success === 'true' : true)

  if (!emailOk && env.BREVO_API_KEY) {
    const textContent = filledFields
      .map(([key, value]) => {
        return `${key}: ${value}`
      })
      .join('\n')
    const brevoMail = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { name: 'quinnfleur.com', email: quinnEmail },
        to: [{ email: quinnEmail }],
        subject: submission.subject ?? fallbackSubject,
        textContent,
      }),
    })
    if (!brevoMail.ok) {
      return jsonResponse({
        body: {
          success: false,
          message: emailJson?.message ?? 'Unable to email this form.',
        },
        status: 502,
      })
    }
  } else if (!emailOk) {
    return jsonResponse({
      body: {
        success: false,
        message:
          emailJson?.message ??
          'Unable to email this form. Confirm the FormSubmit activation email for quinndelafleur@gmail.com if this is the first send from this domain.',
      },
      status: 502,
    })
  }

  const sheetWebhook = env.GIFTS_SHEET_WEBHOOK || giftsSheetWebhook
  if (sheetWebhook) {
    try {
      await fetch(sheetWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: fallbackSubject,
          subject: submission.subject ?? fallbackSubject,
          pageUrl,
          visitorCopyEmail: submission.visitorCopyEmail ?? '',
          formFields: [
            {
              field: 'Submitted at',
              value: submission.submittedAt ?? new Date().toISOString(),
            },
            ...Object.entries(summary).map(([field, value]) => {
              return { field, value }
            }),
          ],
        }),
        redirect: 'manual',
        signal: AbortSignal.timeout(15000),
      })
    } catch (error) {
      console.error(error)
    }
  }

  return jsonResponse({ body: { success: true } })
}

export const handleBrevoSubscribe = async ({
  request,
  env,
}: {
  request: Request
  env: SiteFormEnv
}): Promise<Response> => {
  if (request.method !== 'POST') {
    return jsonResponse({ body: { success: false, message: 'Method not allowed' }, status: 405 })
  }

  const apiKey = env.BREVO_API_KEY
  const listId = Number(env.BREVO_LIST_ID)
  if (!apiKey || !Number.isFinite(listId) || listId <= 0) {
    return jsonResponse({
      body: { success: false, message: 'Brevo is not configured on the worker.' },
      status: 503,
    })
  }

  let payload: { email?: string }
  try {
    payload = (await request.json()) as { email?: string }
  } catch {
    return jsonResponse({ body: { success: false, message: 'Invalid subscribe payload' }, status: 400 })
  }

  const email = payload.email?.trim() ?? ''
  if (!email || !email.includes('@')) {
    return jsonResponse({ body: { success: false, message: 'A valid email is required' }, status: 400 })
  }

  const brevoResponse = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify({
      email,
      listIds: [listId],
      updateEnabled: true,
    }),
  })

  if (brevoResponse.status === 201 || brevoResponse.status === 204) {
    return jsonResponse({ body: { success: true } })
  }

  const brevoText = await brevoResponse.text()
  let brevoJson: { message?: string; code?: string } | null = null
  try {
    brevoJson = JSON.parse(brevoText) as { message?: string; code?: string }
  } catch {
    brevoJson = null
  }

  if (brevoResponse.status === 400 && brevoJson?.code === 'duplicate_parameter') {
    const addToList = await fetch(`https://api.brevo.com/v3/contacts/lists/${listId}/contacts/add`, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify({ emails: [email] }),
    })
    if (addToList.ok || addToList.status === 204) {
      return jsonResponse({ body: { success: true } })
    }
  }

  return jsonResponse({
    body: {
      success: false,
      message: brevoJson?.message ?? 'Unable to add this email to the Brevo list.',
    },
    status: 502,
  })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const pathname = url.pathname.replace(/\/+$/, '') || '/'
    if (pathname === '/api/gifts-quiz') {
      return handleSiteForm({
        request,
        env,
        pageUrl: 'https://quinnfleur.com/gifts',
        fallbackSubject: 'Gift quiz',
      })
    }
    if (pathname === '/api/trading') {
      return handleSiteForm({
        request,
        env,
        pageUrl: 'https://quinnfleur.com/trading',
        fallbackSubject: 'Trading with Quinn',
      })
    }
    if (pathname === '/api/subscribe') {
      return handleBrevoSubscribe({ request, env })
    }

    return env.ASSETS.fetch(request)
  },
}
