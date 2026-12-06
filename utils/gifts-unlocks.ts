import { giftCategories } from '@/data/gifts-quiz'
import { QuizUnlock } from '@/models/gifts-quiz'

export const getQuizUnlocks = ({
  categoryIds,
}: {
  categoryIds: string[]
}): Record<QuizUnlock, boolean> => {
  const unlocked: Record<QuizUnlock, boolean> = {
    questionA: false,
    questionB: false,
    questionC: false,
    questionD: false,
    questionE: false,
    sectionA: false,
    sectionB: false,
    sectionC: false,
    sectionD: false,
    sectionE: false,
    sectionF: false,
  }

  categoryIds.forEach((categoryId) => {
    const category = giftCategories.find((entry) => {
      return entry.id === categoryId
    })
    if (!category) {
      return
    }
    category.unlocks.forEach((unlock) => {
      unlocked[unlock] = true
    })
  })

  const wantsFood =
    categoryIds.includes('baked-goods') ||
    categoryIds.includes('hot-sauce-jam') ||
    categoryIds.includes('syrups') ||
    categoryIds.includes('surprise-me')
  if (wantsFood) {
    unlocked.sectionE = true
  }

  return unlocked
}

export const formatInterestMap = ({
  values,
}: {
  values: Record<string, string>
}): string => {
  return Object.entries(values)
    .filter(([, level]) => {
      return level && level !== 'none'
    })
    .map(([id, level]) => {
      return `${id}: ${level}`
    })
    .join(', ')
}
