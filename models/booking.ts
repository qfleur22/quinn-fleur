export type HangKind = 'breakfast' | 'lunch' | 'hang'

export interface BookingLocation {
  id: string
  label: string
  detail: string
  hangKinds: HangKind[]
}

export interface HangKindOption {
  id: HangKind
  label: string
  hours: string
  description: string
}
