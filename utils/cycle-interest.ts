import { InterestLevel } from '@/models/interest-level'

const order: InterestLevel[] = ['none', 'love', 'maybe', 'no']

export const cycleInterest = ({ current }: { current: InterestLevel }): InterestLevel => {
  const index = order.indexOf(current)
  const nextIndex = index === -1 ? 1 : (index + 1) % order.length
  return order[nextIndex]
}

export const interestClassName = ({ level }: { level: InterestLevel }): string => {
  if (level === 'love') {
    return 'border-neon-green bg-neon-green/20 text-neon-green'
  }
  if (level === 'maybe') {
    return 'border-yellow-300 bg-yellow-300/20 text-yellow-200'
  }
  if (level === 'no') {
    return 'border-red-500 bg-red-500/20 text-red-300'
  }
  return 'border-neon-cyan/30 bg-black/40 text-white/80'
}

export const interestLabel = ({ level }: { level: InterestLevel }): string => {
  if (level === 'love') {
    return 'very interested'
  }
  if (level === 'maybe') {
    return 'somewhat interested'
  }
  if (level === 'no') {
    return 'not interested'
  }
  return 'not selected'
}
