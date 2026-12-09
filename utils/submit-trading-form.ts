import { GiftsQuizSubmission } from '@/models/gifts-quiz-submission'
import { submitSiteForm } from '@/utils/submit-site-form'

export const submitTradingForm = async ({
  submission,
}: {
  submission: GiftsQuizSubmission
}): Promise<void> => {
  await submitSiteForm({ path: '/api/trading', submission })
}
