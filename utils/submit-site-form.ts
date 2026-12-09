import { GiftsQuizSubmission } from '@/models/gifts-quiz-submission'

export const submitSiteForm = async ({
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
  })

  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    throw new Error(
      'The form endpoint is not reachable yet. Redeploy so /api routes run on the worker before the 404 page.',
    )
  }

  const result = (await response.json().catch(() => {
    return { success: false, message: 'Unable to send this form' }
  })) as { success?: boolean; message?: string }

  if (!response.ok || result.success !== true) {
    throw new Error(result.message ?? 'Unable to send this form')
  }
}
