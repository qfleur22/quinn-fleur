export interface CommunityHighlight {
  title: string
  detail?: string
  url?: string
}

export interface CommunityInvolvement {
  organization: string
  role: string
  period: string
  description: string
  highlights?: CommunityHighlight[]
}
