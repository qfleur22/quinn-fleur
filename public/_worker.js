const QUINN_EMAIL = 'quinndelafleur@gmail.com'

const jsonResponse = ({ body, status = 200 }) => {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

const handleSiteForm = async ({ request, env, pageUrl, fallbackSubject }) => {
  if (request.method !== 'POST') {
    return jsonResponse({ body: { success: false, message: 'Method not allowed' }, status: 405 })
  }

  let submission
  try {
    submission = await request.json()
  } catch {
    return jsonResponse({ body: { success: false, message: 'Invalid form payload' }, status: 400 })
  }

  const summary = submission.summary ?? {}
  const formBody = new URLSearchParams()
  Object.entries(summary).forEach(([key, value]) => {
    formBody.append(key, String(value ?? ''))
  })
  formBody.append('_subject', submission.subject ?? fallbackSubject)
  formBody.append('_template', 'table')
  formBody.append('_captcha', 'false')
  formBody.append('_honey', '')
  formBody.append('_url', pageUrl)
  formBody.append('submittedAt', submission.submittedAt ?? new Date().toISOString())
  if (submission.visitorCopyEmail) {
    formBody.append('_cc', submission.visitorCopyEmail)
  }

  const emailResponse = await fetch(`https://formsubmit.co/ajax/${QUINN_EMAIL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      _subject: submission.subject ?? fallbackSubject,
      _template: 'table',
      _captcha: 'false',
      submittedAt: submission.submittedAt ?? new Date().toISOString(),
      ...summary,
    }),
  })

  const emailText = await emailResponse.text()
  let emailJson = null
  try {
    emailJson = JSON.parse(emailText)
  } catch {
    emailJson = null
  }

  const emailOk =
    emailResponse.status >= 200 &&
    emailResponse.status < 400 &&
    (emailJson ? emailJson.success === true || emailJson.success === 'true' : true)

  if (!emailOk) {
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
  async fetch(request, env) {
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

    if (env && env.ASSETS) {
      return env.ASSETS.fetch(request)
    }

    return new Response('Not found', { status: 404 })
  },
}
