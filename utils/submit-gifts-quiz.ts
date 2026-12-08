import { giftCategories, giftDirections } from '@/data/gifts-quiz'
import { GiftsQuizAnswers } from '@/models/gifts-quiz'
import { GiftsQuizSubmission } from '@/models/gifts-quiz-submission'
import { formatInterestMap } from '@/utils/gifts-unlocks'

const labelFor = ({ id, options }: { id: string; options: Array<{ id: string; label: string }> }) => {
  return options.find((option) => option.id === id)?.label ?? id
}

export const buildGiftsSummary = ({ answers }: { answers: GiftsQuizAnswers }): Record<string, string> => {
  const categoryLabels = answers.categories.map((id) => {
    return labelFor({ id, options: giftCategories })
  })

  return {
    Name: answers.name,
    Direction: labelFor({ id: answers.direction, options: giftDirections }),
    Categories: categoryLabels.join(', '),
    Flavors: formatInterestMap({ values: answers.flavors }),
    'Spice level': answers.spiceLevel,
    'Favorite peppers': answers.favoritePeppers.join(', '),
    Sweetness: answers.sweetness,
    Bitterness: answers.bitterness,
    'Drinks alcohol': answers.drinksAlcohol,
    'Alcohol interests': answers.alcoholInterests.join(', '),
    'Preferred alcohol': answers.preferredAlcohol.join(', '),
    'Alcohol gift style': answers.alcoholGiftStyle.join(', '),
    'Herbal interest': answers.herbalInterest,
    'Herbal preparations': answers.herbalPreparations.join(', '),
    'Herbal intentions': answers.herbalIntentions.join(', '),
    'Magic interest': answers.magicInterest,
    'Magic intentions': answers.magicIntentions.join(', '),
    'Magic gifts': answers.magicGifts.join(', '),
    'Scent families': formatInterestMap({ values: answers.scentFamilies }),
    'Scent moods': answers.scentMoods.join(', '),
    'Scent strength': answers.scentStrength,
    'Food sounds good': answers.foodSounds.join(', '),
    'Perpetual kits': answers.perpetualKits.join(', '),
    'Dietary needs': [...answers.dietaryNeeds, answers.dietaryOther].filter(Boolean).join(', '),
    'Avoid ingredients': answers.avoidIngredients,
    'Herbal consult': answers.herbalConsult,
    'Favorite drink': answers.favoriteDrink,
    'Favorite dessert': answers.favoriteDessert,
    'Flavor combo': [...answers.flavorComboPicks, answers.flavorCombo].filter(Boolean).join(', '),
    'Loved plants': [...answers.lovedPlantPicks, answers.lovedPlants].filter(Boolean).join(', '),
    'Gift vibe': [...answers.giftVibePicks, answers.giftVibe].filter(Boolean).join(', '),
    'Email a copy to visitor': answers.emailCopy ? answers.visitorEmail : 'No',
  }
}

export const submitGiftsQuiz = async ({
  answers,
}: {
  answers: GiftsQuizAnswers
}): Promise<void> => {
  const summary = buildGiftsSummary({ answers })
  const submission: GiftsQuizSubmission = {
    subject: `Gift quiz from ${answers.name}`,
    summary,
    submittedAt: new Date().toISOString(),
    raw: JSON.stringify(answers),
    visitorCopyEmail:
      answers.emailCopy && answers.visitorEmail ? answers.visitorEmail : undefined,
  }

  const response = await fetch('/api/gifts-quiz', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(submission),
  })

  const result = (await response.json().catch(() => {
    return { success: false, message: 'Unable to email the quiz answers' }
  })) as { success?: boolean; message?: string }

  if (!response.ok || result.success !== true) {
    throw new Error(result.message ?? 'Unable to email the quiz answers')
  }
}
