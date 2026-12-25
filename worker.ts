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
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept',
    },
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

  const subject = submission.subject ?? fallbackSubject
  const submittedAt = submission.submittedAt ?? new Date().toISOString()
  const textContent = [
    `Submitted at: ${submittedAt}`,
    `Page: ${pageUrl}`,
    ...filledFields.map(([key, value]) => {
      return `${key}: ${value}`
    }),
  ].join('\n')

  const emailResult = await sendSiteFormEmail({
    env,
    subject,
    textContent,
    visitorCopyEmail: submission.visitorCopyEmail,
    pageUrl,
    submittedAt,
    filledFields,
  })
  if (!emailResult.ok) {
    console.error(emailResult.message ?? 'Unable to email this form.')
  }

  const sheetOk = await writeSheetRow({
    env,
    fallbackSubject,
    subject,
    pageUrl,
    visitorCopyEmail: submission.visitorCopyEmail ?? '',
    submittedAt,
    summary,
  })

  if (emailResult.ok || sheetOk) {
    return jsonResponse({ body: { success: true } })
  }

  return jsonResponse({
    body: {
      success: false,
      message: emailResult.message ?? 'Unable to send this form.',
    },
    status: 502,
  })
}

const writeSheetRow = async ({
  env,
  fallbackSubject,
  subject,
  pageUrl,
  visitorCopyEmail,
  submittedAt,
  summary,
}: {
  env: SiteFormEnv
  fallbackSubject: string
  subject: string
  pageUrl: string
  visitorCopyEmail: string
  submittedAt: string
  summary: Record<string, string>
}): Promise<boolean> => {
  const sheetWebhook = env.GIFTS_SHEET_WEBHOOK || giftsSheetWebhook
  if (!sheetWebhook) {
    return false
  }

  try {
    const sheetResponse = await fetch(sheetWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form: fallbackSubject,
        subject,
        pageUrl,
        visitorCopyEmail,
        formFields: [
          {
            field: 'Submitted at',
            value: submittedAt,
          },
          ...Object.entries(summary).map(([field, value]) => {
            return { field, value }
          }),
        ],
      }),
      redirect: 'manual',
      signal: AbortSignal.timeout(15000),
    })
    return sheetResponse.status >= 200 && sheetResponse.status < 400
  } catch (error) {
    console.error(error)
    return false
  }
}

const sendSiteFormEmail = async ({
  env,
  subject,
  textContent,
  visitorCopyEmail,
  pageUrl,
  submittedAt,
  filledFields,
}: {
  env: SiteFormEnv
  subject: string
  textContent: string
  visitorCopyEmail?: string
  pageUrl: string
  submittedAt: string
  filledFields: Array<[string, string]>
}): Promise<{ ok: boolean; message?: string }> => {
  if (env.BREVO_API_KEY) {
    const brevoResult = await sendBrevoFormEmail({
      apiKey: env.BREVO_API_KEY,
      subject,
      textContent,
      visitorCopyEmail,
    })
    if (brevoResult.ok) {
      return { ok: true }
    }
    console.error('Brevo form email failed', brevoResult.message)
  }

  const formBody = new URLSearchParams()
  formBody.set('_subject', subject)
  formBody.set('_template', 'table')
  formBody.set('_captcha', 'false')
  formBody.set('_url', pageUrl)
  formBody.set('submittedAt', submittedAt)
  if (visitorCopyEmail) {
    formBody.set('_cc', visitorCopyEmail)
  }
  filledFields.forEach(([key, value]) => {
    formBody.set(key, value)
  })

  try {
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
    if (emailOk) {
      return { ok: true }
    }
    return {
      ok: false,
      message:
        emailJson?.message ??
        'Unable to email this form. Confirm the FormSubmit activation email for quinndelafleur@gmail.com if this is the first send from this domain.',
    }
  } catch {
    return { ok: false, message: 'Unable to email this form.' }
  }
}

const sendBrevoFormEmail = async ({
  apiKey,
  subject,
  textContent,
  visitorCopyEmail,
}: {
  apiKey: string
  subject: string
  textContent: string
  visitorCopyEmail?: string
}): Promise<{ ok: boolean; message?: string }> => {
  const payload: {
    sender: { name: string; email: string }
    to: Array<{ email: string }>
    subject: string
    textContent: string
    cc?: Array<{ email: string }>
  } = {
    sender: { name: 'quinnfleur.com', email: quinnEmail },
    to: [{ email: quinnEmail }],
    subject,
    textContent,
  }
  if (visitorCopyEmail) {
    payload.cc = [{ email: visitorCopyEmail }]
  }

  try {
    const brevoMail = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(payload),
    })
    if (brevoMail.ok) {
      return { ok: true }
    }
    const brevoText = await brevoMail.text()
    let brevoJson: { message?: string } | null = null
    try {
      brevoJson = JSON.parse(brevoText) as { message?: string }
    } catch {
      brevoJson = null
    }
    return { ok: false, message: brevoJson?.message ?? 'Unable to email this form.' }
  } catch {
    return { ok: false, message: 'Unable to email this form.' }
  }
}

export const handleBrevoSubscribe = async ({
  request,
  env,
}: {
  request: Request
  env: SiteFormEnv
}): Promise<Response> => {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Accept',
      },
    })
  }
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
    if (request.method === 'OPTIONS' && pathname.startsWith('/api/')) {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Accept',
        },
      })
    }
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
