import { GiftsQuizSubmission } from '@/models/gifts-quiz-submission'
import { quinnEmail } from '@/data/constants'

const filledSummary = ({
  summary,
}: {
  summary: Record<string, string>
}): Array<[string, string]> => {
  return Object.entries(summary).filter(([, value]) => {
    return value.trim() !== ''
  })
}

const emailQuinn = async ({
  submission,
}: {
  submission: GiftsQuizSubmission
}): Promise<void> => {
  const formData = new FormData()
  formData.append('_subject', submission.subject)
  formData.append('_template', 'table')
  formData.append('_captcha', 'false')
  formData.append('submittedAt', submission.submittedAt)
  if (submission.visitorCopyEmail) {
    formData.append('_cc', submission.visitorCopyEmail)
  }
  filledSummary({ summary: submission.summary }).forEach(([key, value]) => {
    formData.append(key, value)
  })

  let response: Response
  try {
    response = await fetch(`https://formsubmit.co/ajax/${quinnEmail}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
      signal: AbortSignal.timeout(12000),
    })
  } catch (error) {
    if (error instanceof DOMException && (error.name === 'AbortError' || error.name === 'TimeoutError')) {
      throw new Error('Sending timed out. Try again, or email quinndelafleur@gmail.com.')
    }
    throw error
  }

  const result = (await response.json().catch(() => {
    return { success: false, message: 'Unable to send this form' }
  })) as { success?: boolean | string; message?: string }

  const isOk = response.ok && (result.success === true || result.success === 'true')
  if (!isOk) {
    throw new Error(
      result.message ??
        'Unable to email this form. Check quinndelafleur@gmail.com for a FormSubmit activation link if this is the first send from this site.',
    )
  }
}

const saveToSheet = async ({
  path,
  submission,
}: {
  path: string
  submission: GiftsQuizSubmission
}): Promise<void> => {
  const response = await fetch(path, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(submission),
    signal: AbortSignal.timeout(15000),
  })
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    return
  }
  const result = (await response.json().catch(() => {
    return { success: false }
  })) as { success?: boolean }
  if (!response.ok || result.success !== true) {
    console.error('Spreadsheet save failed')
  }
}

export const submitSiteForm = async ({
  path,
  submission,
}: {
  path?: string
  submission: GiftsQuizSubmission
}): Promise<void> => {
  await emailQuinn({ submission })
  if (!path) {
    return
  }
  try {
    await saveToSheet({ path, submission })
  } catch (error) {
    console.error(error)
  }
}
