export const subscribeHelpList = async ({ email }: { email: string }): Promise<void> => {
  const response = await fetch('/api/subscribe', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
    signal: AbortSignal.timeout(12000),
  })

  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    throw new Error(
      'The subscribe endpoint is not reachable on this host. Deploy the worker with Brevo secrets.',
    )
  }

  const result = (await response.json().catch(() => {
    return { success: false, message: 'Unable to subscribe' }
  })) as { success?: boolean; message?: string }

  if (!response.ok || result.success !== true) {
    throw new Error(result.message ?? 'Unable to subscribe')
  }
}
