export interface ErrorContent {
  code: string
  title: string
  message: string
}

export const errorContents = {
  '403': {
    code: '403',
    title: 'Access denied',
    message: 'You do not have permission to view this page.',
  },
  '404': {
    code: '404',
    title: 'Page not found',
    message: 'That URL is not on this site. Head home or go back to the last page.',
  },
  '500': {
    code: '500',
    title: 'Something went wrong',
    message: 'An unexpected error happened while loading this page.',
  },
  '503': {
    code: '503',
    title: 'Be right back',
    message: 'The site is temporarily unavailable. Please try again in a little while.',
  },
} as const satisfies Record<string, ErrorContent>

export type ErrorContentKey = keyof typeof errorContents

export function getErrorContent({ key }: { key: ErrorContentKey }): ErrorContent {
  return errorContents[key]
}
