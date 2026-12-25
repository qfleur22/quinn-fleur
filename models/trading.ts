export interface TradingLink {
  label: string
  url: string
  note?: string
  image?: string
}

export interface TradingChoice {
  id: string
  label: string
  note?: string
  icon: 'broom' | 'dishes' | 'dog' | 'tidy' | 'bath' | 'trash' | 'cheese' | 'jam' | 'bread' | 'candy' | 'soda'
}

export interface TradingOfferOption {
  id: string
  label: string
}

export interface NqaHelpLane {
  id: string
  label: string
}

export interface NqaTestProduct {
  id: string
  name: string
  href: string
  whyTest: string
}

export type TradingIntent = 'gift' | 'trade' | 'help'
