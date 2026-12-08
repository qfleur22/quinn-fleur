interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> }
  GIFTS_SHEET_WEBHOOK?: string
}

const QUINN_EMAIL = 'quinndelafleur@gmail.com'
const GIFTS_PAGE_URL = 'https://quinnfleur.com/gifts'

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

const handleGiftsQuiz = async ({
  request,
  env,
}: {
  request: Request
  env: Env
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
    return jsonResponse({ body: { success: false, message: 'Invalid quiz payload' }, status: 400 })
  }

  const summary = submission.summary ?? {}
  const formBody = new URLSearchParams()
  Object.entries(summary).forEach(([key, value]) => {
    formBody.append(key, value)
  })
  formBody.append('_subject', submission.subject ?? 'Gift quiz')
  formBody.append('_template', 'table')
  formBody.append('_captcha', 'false')
  formBody.append('_honey', '')
  formBody.append('_url', GIFTS_PAGE_URL)
  formBody.append('submittedAt', submission.submittedAt ?? new Date().toISOString())
  if (submission.visitorCopyEmail) {
    formBody.append('_cc', submission.visitorCopyEmail)
  }

  const emailResponse = await fetch(`https://formsubmit.co/${QUINN_EMAIL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
      Referer: GIFTS_PAGE_URL,
    },
    body: formBody.toString(),
    redirect: 'manual',
  })

  const emailText = await emailResponse.text()
  let emailJson: { success?: string | boolean; message?: string } | null = null
  try {
    emailJson = JSON.parse(emailText) as { success?: string | boolean; message?: string }
  } catch {
    emailJson = null
  }

  const emailOk =
    emailResponse.status >= 200 &&
    emailResponse.status < 400 &&
    (emailJson
      ? emailJson.success === true || emailJson.success === 'true'
      : true)

  if (!emailOk) {
    const message =
      emailJson?.message ??
      'Unable to email the quiz answers. Confirm the FormSubmit activation email for quinndelafleur@gmail.com if this is the first send from this domain.'
    return jsonResponse({ body: { success: false, message }, status: 502 })
  }

  const sheetWebhook = env.GIFTS_SHEET_WEBHOOK
  if (sheetWebhook) {
    const sheetResponse = await fetch(sheetWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        submittedAt: submission.submittedAt,
        ...summary,
        raw: submission.raw,
      }),
    })
    if (!sheetResponse.ok) {
      return jsonResponse({
        body: {
          success: true,
          message: 'Email sent, but the spreadsheet update failed',
        },
      })
    }
  }

  return jsonResponse({ body: { success: true } })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/gifts-quiz') {
      return handleGiftsQuiz({ request, env })
    }

    return env.ASSETS.fetch(request)
  },
}
