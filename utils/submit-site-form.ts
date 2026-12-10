import { GiftsQuizSubmission } from '@/models/gifts-quiz-submission'

export const submitSiteForm = async ({
  path,
  submission,
}: {
  path?: string
  submission: GiftsQuizSubmission
}): Promise<void> => {
  if (!path) {
    throw new Error('A form endpoint is required.')
  }

  let response: Response
  try {
    response = await fetch(path, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(submission),
      signal: AbortSignal.timeout(20000),
    })
  } catch (error) {
    if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) {
      throw new Error('Sending timed out. Try again, or email quinndelafleur@gmail.com.')
    }
    throw error
  }

  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    throw new Error(
      'The form endpoint is not reachable on this host. Deploy the worker so /api routes run first.',
    )
  }

  const result = (await response.json().catch(() => {
    return { success: false, message: 'Unable to send this form' }
  })) as { success?: boolean; message?: string }

  if (!response.ok || result.success !== true) {
    throw new Error(result.message ?? 'Unable to send this form')
  }
}
