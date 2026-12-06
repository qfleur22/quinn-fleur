import { BookingLocation, HangKindOption } from '@/models/booking'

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
    label: 'Summit Coffee, Plaza',
    detail: 'Preferred location.',
    hangKinds: ['breakfast', 'lunch', 'hang'],
  },
  {
    id: 'quinns-house',
    label: "Quinn's house",
    detail: 'You know the drill.',
    hangKinds: ['hang'],
  },
  {
    id: 'hemp-and-tea',
    label: 'Hemp and Tea, Plaza',
    detail: 'Preferred location.',
    hangKinds: ['breakfast', 'lunch', 'hang'],
  },
]
