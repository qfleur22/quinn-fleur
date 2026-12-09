import { giftsSheetWebhook } from './data/constants'

export interface SiteFormEnv {
  GIFTS_SHEET_WEBHOOK?: string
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

    return env.ASSETS.fetch(request)
  },
}
