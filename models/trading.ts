export interface TradingLink {
  label: string
  url: string
  note?: string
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

export type TradingIntent = 'gift' | 'trade' | 'help'
