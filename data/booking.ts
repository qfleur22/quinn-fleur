import { HangKindOption, BookingLocation } from '@/models/booking'

export const hangKinds: HangKindOption[] = [
  {
    id: 'breakfast',
    label: 'Breakfast, coffee, or tea',
    hours: '10:00am – 12:00pm, any day',
    description: 'A slow morning at a cafe or tea shop.',
  },
  {
    id: 'lunch',
    label: 'Lunch',
    hours: '11:00am – 2:00pm, any day',
    description: 'A midday meal anywhere that works for both of you.',
  },
  {
    id: 'hang',
    label: 'Dinner or hang session',
    hours: 'Weekdays 2:00pm – 11:00pm · Weekends 11:00am – 11:00pm',
    description: 'Dinner, a long hang, or weekend time together.',
  },
]

export const bookingDurations = [
  { minutes: 30, label: '30 minutes' },
  { minutes: 45, label: '45 minutes' },
  { minutes: 60, label: '1 hour' },
  { minutes: 90, label: '1.5 hours' },
  { minutes: 120, label: '2 hours' },
]

export const bookingLocations: BookingLocation[] = [
  {
    id: 'summit-coffee',
    label: 'Summit Coffee',
    detail: 'Plaza Midwood cafe — great for breakfast, coffee, or a working hang.',
    hangKinds: ['breakfast', 'lunch', 'hang'],
  },
  {
    id: 'hemp-and-tea',
    label: 'Hemp & Tea on Plaza',
    detail: 'Tea-focused spot on Plaza Midwood for coffee, tea, or a gentle sit.',
    hangKinds: ['breakfast', 'lunch', 'hang'],
  },
  {
    id: 'quinns-place',
    label: "Quinn's place",
    detail: 'Best for weekend hangs, dinner, or a longer session at home.',
    hangKinds: ['hang'],
  },
  {
    id: 'hatties',
    label: "Hattie's",
    detail: 'Weekend hang or dinner energy — easy, social, and close by.',
    hangKinds: ['hang'],
  },
]
