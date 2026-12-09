import { giftsSheetWebhook } from './data/constants'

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
  const sheetWebhook = env.GIFTS_SHEET_WEBHOOK || giftsSheetWebhook
  if (!sheetWebhook) {
    return jsonResponse({
      body: {
        success: false,
        message: 'The gift sheet webhook is not configured on the worker.',
      },
      status: 503,
    })
  }

  let sheetResponse: Response
  try {
    sheetResponse = await fetch(sheetWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        submittedAt: submission.submittedAt ?? new Date().toISOString(),
        subject: submission.subject ?? fallbackSubject,
        visitorCopyEmail: submission.visitorCopyEmail ?? '',
        pageUrl,
        ...summary,
        raw: submission.raw ?? '',
      }),
      redirect: 'manual',
      signal: AbortSignal.timeout(15000),
    })
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'TimeoutError'
    return jsonResponse({
      body: {
        success: false,
        message: timedOut
          ? 'The spreadsheet webhook timed out.'
          : 'Unable to reach the spreadsheet webhook.',
      },
      status: 502,
    })
  }

  const sheetOk = sheetResponse.status >= 200 && sheetResponse.status < 400
  if (!sheetOk) {
    return jsonResponse({
      body: {
        success: false,
        message: 'The spreadsheet webhook rejected this submission.',
      },
      status: 502,
    })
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
