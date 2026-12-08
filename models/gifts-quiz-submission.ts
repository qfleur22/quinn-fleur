export interface GiftsQuizSubmission {
  subject: string
  summary: Record<string, string>
  submittedAt: string
  raw: string
  visitorCopyEmail?: string
}
