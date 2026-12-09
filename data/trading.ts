import { TradingChoice, TradingLink, TradingOfferOption } from '@/models/trading'

export const laborTasks: TradingChoice[] = [
  {
    id: 'sweeping-mopping',
    label: 'Sweeping and mopping',
    note: 'Needed once a week',
    icon: 'broom',
  },
  {
    id: 'dishes',
    label: 'Dishes',
    icon: 'dishes',
  },
  {
    id: 'walking-chloe',
    label: 'Walking Chloe',
    icon: 'dog',
  },
  {
    id: 'tidying',
    label: 'General tidying',
    icon: 'tidy',
  },
  {
    id: 'bathing-chloe',
    label: 'Bathing Chloe',
    note: 'Needed once a month',
    icon: 'bath',
  },
  {
    id: 'trash',
    label: 'Taking out the trash',
    icon: 'trash',
  },
]

export const practicalItems: TradingOfferOption[] = [
  { id: 'gin-gins', label: 'Gin Gins ginger chews' },
  { id: 'prince-of-peace-oolong', label: 'Prince of Peace oolong tea' },
  { id: 'summit-coffee', label: 'Summit Coffee light/med roast' },
]

export const teaLinks: TradingLink[] = [
  {
    label: 'Gift card to Dobra',
    url: 'https://dobrateashop.com/products/gift-card',
    note: 'I visit every time I am in Asheville!',
  },
  {
    label: 'Shakti herbal tea',
    url: 'https://dobrateashop.com/products/shakti-tea',
    note: 'Favorite herbal from Dobra',
  },
  {
    label: 'Dobra oolong',
    url: 'https://dobra-tea-nc.square.site/shop/oolong/3WZ7PS6AZGVEBPLAKGCBWX3P',
    note: 'Favorite type of tea',
  },
  {
    label: 'Dobra white tea',
    url: 'https://dobra-tea-nc.square.site/shop/white/BT6MLTIBP2QD2XQT453AA3MN',
    note: 'Second favorite type',
  },
  {
    label: 'Appalachian DiviniTEA rose chai',
    url: 'https://appalachiandivinitea.com/product/rose-chai-organic-tea/',
  },
]

export const gaiwanLinks: TradingLink[] = [
  {
    label: 'Pretty in Pastel gaiwan, cups, and strainer',
    url: 'https://yunnansourcing.com/collections/gaiwans/products/pretty-in-pastel-gaiwan-cups-and-strainer?variant=43534251098311',
    note: 'Full set, $44 from Yunnan Sourcing',
  },
  {
    label: 'Hawthorn branch porcelain gaiwan and cups',
    url: 'https://yunnansourcing.com/collections/gaiwans/products/hawthorn-branch-porcelain-gaiwan-and-cups?variant=32651233362023',
    note: 'Full set, $35.50 — particularly good for bringing to friends\' houses',
  },
  {
    label: 'Yue kiln celadon easy gaiwan',
    url: 'https://yunnansourcing.com/collections/gaiwans/products/yue-kiln-celadon-easy-gaiwan',
  },
]

export const trayLinks: TradingLink[] = [
  {
    label: 'Simple plastic and bamboo tea tray',
    url: 'https://teaware.house/products/simple-plastic-and-bamboo-tea-tray-white-copy?_pos=4&_sid=b6e703a30&_ss=r',
  },
  {
    label: 'Playing Guqin chestnut chaban, medium',
    url: 'https://moychay.nl/en-us/collections/tea-table/products/chaban-tea-tray-playing-guqin-chestnut-medium-95863',
  },
]

export const teaPetLinks: TradingLink[] = [
  {
    label: 'Rat tea pet',
    url: 'https://jessesteahouse.com/en-us/products/rat-tea-pet',
  },
  {
    label: 'Round dog tea pet',
    url: 'https://jessesteahouse.com/en-us/products/round-dog-tea-pet',
  },
  {
    label: 'Corgi tea pet',
    url: 'https://jessesteahouse.com/en-us/products/corgi-tea-pet',
  },
  {
    label: 'Articulated porcelain dragon tea pet',
    url: 'https://jessesteahouse.com/en-us/products/articulated-porcelain-dragon-tea-pet?variant=48248336449761',
  },
  {
    label: 'Chubby mouse tea pet',
    url: 'https://leafandsip.com/product/chubby-mouse-tea-pet/',
  },
]

export const travelSetLinks: TradingLink[] = [
  {
    label: 'Travel set with tray',
    url: 'https://www.amazon.com/REOWONU-Chinese-tea-set-traditional/dp/B0D49DGWYS',
    note: 'About $50 on Amazon',
  },
  {
    label: 'Value travel set',
    url: 'https://www.amazon.com/Portable-Chinese-Gongfu-Travel-Gaiwan/dp/B0GWMVM7WD',
    note: 'About $16 on Amazon',
  },
  {
    label: 'Lavender mist crystalline travel tea set',
    url: 'https://yunnansourcing.com/collections/gaiwans/products/lavender-mist-crystalline-ceramic-travel-tea-set',
  },
]

export const littleThings: TradingChoice[] = [
  {
    id: 'goat-cheese',
    label: 'Goat cheese',
    note: 'Plain chèvre is my favorite but I like to try new things!',
    icon: 'cheese',
  },
  {
    id: 'jam',
    label: 'Jam',
    note: 'Spicy jam is my favorite',
    icon: 'jam',
  },
  {
    id: 'sourdough',
    label: 'Sourdough anything',
    note: 'I cannot have the fructans in wheat, so I\'m usually gluten free aside from sourdough (the fermentation makes it safe for my stomach)',
    icon: 'bread',
  },
  {
    id: 'candy',
    label: 'Candy',
    note: 'Gummies are my go-to — Nerds gummy clusters, twin snakes, anything Haribo',
    icon: 'candy',
  },
  {
    id: 'specialty-soda',
    label: 'Specialty soda',
    note: 'No high fructose corn syrup — root beer and ginger ale are favorites, but I love weird flavor combinations',
    icon: 'soda',
  },
]

export const exchangeKinds: TradingOfferOption[] = [
  { id: 'household-help', label: 'Household help' },
  { id: 'handmade-goods', label: 'Handmade goods' },
  { id: 'herbal-botanical', label: 'Herbal or botanical creations' },
  { id: 'food-baked', label: 'Food or baked goods' },
  { id: 'research', label: 'Research or resource assistance' },
  { id: 'creative', label: 'Creative collaboration' },
  { id: 'skill-exchange', label: 'Skill exchange' },
  { id: 'send-gift', label: 'Just want to send a gift' },
  { id: 'something-else', label: 'Something else' },
]

export const wishlistOfferId = 'wishlist'
export const laborOfferId = 'labor'

export const tradingOfferOptions: TradingOfferOption[] = [
  { id: wishlistOfferId, label: 'Get Quinn something from his wishlist' },
  { id: laborOfferId, label: 'Labor' },
  { id: 'something-else', label: 'Something else' },
]
