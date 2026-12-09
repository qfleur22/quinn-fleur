import { GiftsQuizSubmission } from '@/models/gifts-quiz-submission'
import { quinnEmail } from '@/data/constants'

const readJsonResult = async ({
  response,
}: {
  response: Response
}): Promise<{ success?: boolean | string; message?: string }> => {
  return (await response.json().catch(() => {
    return { success: false, message: 'Unable to send this form' }
  })) as { success?: boolean | string; message?: string }
}

export const submitSiteForm = async ({
  submission,
}: {
  path?: string
  submission: GiftsQuizSubmission
}): Promise<void> => {
  const response = await fetch(`https://formsubmit.co/ajax/${quinnEmail}`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      _subject: submission.subject,
      _template: 'table',
      _captcha: 'false',
      submittedAt: submission.submittedAt,
      ...(submission.visitorCopyEmail ? { _cc: submission.visitorCopyEmail } : {}),
      ...submission.summary,
      raw: submission.raw,
    }),
  })

  const result = await readJsonResult({ response })
  const isOk =
    response.ok && (result.success === true || result.success === 'true')

  if (!isOk) {
    throw new Error(
      result.message ??
        'Unable to email this form. Check quinndelafleur@gmail.com for a FormSubmit activation link if this is the first send from this site.',
    )
  }
}
