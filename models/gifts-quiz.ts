import { InterestLevel } from '@/models/interest-level'

export type QuizUnlock =
  | 'questionA'
  | 'questionB'
  | 'questionC'
  | 'questionD'
  | 'questionE'
  | 'sectionA'
  | 'sectionB'
  | 'sectionC'
  | 'sectionD'
  | 'sectionE'
  | 'sectionF'

export interface QuizOption {
  id: string
  label: string
  description: string
  examples: string[]
}

export interface GiftCategory extends QuizOption {
  unlocks: QuizUnlock[]
}

export interface FlavorItem {
  id: string
  label: string
}

export interface FlavorSubgroup {
  id: string
  label: string
  items: FlavorItem[]
}

export interface FlavorGroup {
  id: string
  label: string
  items: FlavorItem[]
  subgroups?: FlavorSubgroup[]
}

export interface GiftsQuizAnswers {
  name: string
  direction: string
  categories: string[]
  flavors: Record<string, InterestLevel>
  spiceLevel: string
  favoritePeppers: string[]
  sweetness: string
  bitterness: string
  drinksAlcohol: string
  alcoholInterests: string[]
  preferredAlcohol: string[]
  alcoholGiftStyle: string[]
  herbalInterest: string
  herbalPreparations: string[]
  herbalIntentions: string[]
  magicInterest: string
  magicIntentions: string[]
  magicGifts: string[]
  scentFamilies: Record<string, InterestLevel>
  scentMoods: string[]
  scentStrength: string
  foodSounds: string[]
  perpetualKits: string[]
  dietaryNeeds: string[]
  dietaryOther: string
  avoidIngredients: string
  herbalConsult: string
  favoriteDrink: string
  favoriteDessert: string
  flavorCombo: string
  flavorComboPicks: string[]
  lovedPlants: string
  lovedPlantPicks: string[]
  giftVibe: string
  giftVibePicks: string[]
  emailCopy: boolean
  visitorEmail: string
}
