import {
  NqaHelpLane,
  NqaTestProduct,
  TradingChoice,
  TradingLink,
  TradingOfferOption,
} from '@/models/trading'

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

export const practicalLinks: TradingLink[] = [
  {
    label: 'Candles',
    url: 'https://www.spirallightcandles.com/collections/woody-and-earthy',
    note: 'Herbal, earthy, flowery — I love the Spiral brand',
    image: '/trading/spiral-candles.jpg',
  },
  {
    label: 'Gin Gins original ginger chews',
    url: 'https://www.walmart.com/ip/The-Ginger-People-GIN-GINS-Original-Ginger-Chews-1lb-Pack-of-1/825210847',
    image: '/trading/gin-gins.jpeg',
  },
  {
    label: 'Prince of Peace organic oolong tea',
    url: 'https://www.amazon.com/Prince-Peace-Organic-Oolong-Bags/dp/B0010BQB6A?th=1',
    note: '100 tea bags — my daily driver',
    image: '/trading/prince-of-peace-oolong.jpg',
  },
  {
    label: 'Starmark Everlasting chicken-flavored chew',
    url: 'https://www.chewy.com/starmark-everlasting-chicken-flavored/dp/116990',
    note: "Starmark dog chews are Chloe's favorite",
    image: '/trading/starmark.jpg',
  },
  {
    label: 'Summit Coffee Durato Bombe or another light roast',
    url: 'https://www.summitcoffee.com/shopcoffee/p/duratobombe',
    note: 'Summit has my favorite coffee, but I also like other light roasts',
    image: '/trading/summit-durato-bombe.webp',
  },
  {
    label: 'Benebone multipack durable dog chew',
    url: 'https://www.chewy.com/benebone-multipack-durable-dog-chew/dp/261030',
    note: "This link is for the multipack, but Chloe likes any that aren't round for some reason",
    image: '/trading/benebone.jpg',
  },
]

export const extraWishlistLinks: TradingLink[] = [
  {
    label: 'Linocut learning kit',
    url: 'https://www.walmart.com/ip/12-Piece-Linocut-Kit-Printmaking-4-x-6-Inch-Pink-Rubber-Carving-Blocks-Lino-Cutter-Tool-6-Blades-Brayer-Roller-Stamp-Making-Kit-Block-Printing-Craft/21620956184?classType=REGULAR&from=/search',
    note: '12-piece printmaking kit from Walmart',
    image: '/trading/linocut.png',
  },
  {
    label: 'Queen fitted sheet',
    url: 'https://www.walmart.com/ip/Utopia-Bedding-Extra-Deep-Pocket-Queen-Fitted-Sheet-Fits-21-Inch-Mattress-Hotel-Luxury-Soft-Breathable-Comfy-Shrinkage-Fade-Resistant-Easy-Care-Purpl/20189759894',
    note: 'Deep pocket — my mattress is a queen, 17 inches. Dark green or black, please!',
    image: '/trading/queen-sheet.jpeg',
  },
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
    note: '$22 gaiwan from Yunnan Sourcing',
  },
]

export const trayLinks: TradingLink[] = [
  {
    label: 'Simple plastic and bamboo tea tray',
    url: 'https://teaware.house/products/simple-plastic-and-bamboo-tea-tray-white-copy?_pos=4&_sid=b6e703a30&_ss=r',
    note: '$13 from Teaware House',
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
    note: '$13 from Jesse\'s Tea House',
  },
  {
    label: 'Round Shiba Inu tea pet',
    url: 'https://jessesteahouse.com/en-us/products/round-dog-tea-pet',
    note: '$13 from Jesse\'s Tea House',
  },
  {
    label: 'Corgi tea pet',
    url: 'https://jessesteahouse.com/en-us/products/corgi-tea-pet',
    note: '$13 from Jesse\'s Tea House',
  },
  {
    label: 'Articulated porcelain dragon tea pet',
    url: 'https://jessesteahouse.com/en-us/products/articulated-porcelain-dragon-tea-pet?variant=48248336449761',
    note: '$38 from Jesse\'s Tea House',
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
    note: '$48 from Yunnan Sourcing',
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

export const wishlistOfferId = 'wishlist'
export const laborOfferId = 'labor'
export const nqaOfferId = 'nqa-help'
export const nqaProductTestingId = 'product-testing'
export const nqaSite = 'https://neuroqueerapothecary.com'

export const nqaHelpLanes: NqaHelpLane[] = [
  { id: 'social-media', label: 'Social media help' },
  { id: 'logo-and-brand-kit', label: 'Logo and brand kit' },
  { id: 'online-business-management', label: 'Online business management' },
  { id: 'advertisement-and-seo', label: 'Advertisement and SEO help' },
  { id: 'copywriting', label: 'Copywriting/editing for existing materials' },
  { id: nqaProductTestingId, label: 'Product testing' },
]

export const nqaTestProducts: NqaTestProduct[] = [
  {
    id: 'hypermobile',
    name: 'So, You Think You’re Hypermobile?',
    href: `${nqaSite}/store/so-you-think-youre-hypermobile`,
    whyTest:
      'If your joints have always been “just flexible,” or you are trying to figure out EDS/HSD without drowning in forums, using the guide and telling Quinn where it loses you helps the next person skip that spiral.',
  },
  {
    id: 'transition',
    name: 'Transition Guide: Now What?',
    href: `${nqaSite}/transition`,
    whyTest:
      'If you are questioning, early in transition, or stuck on paperwork and next steps, a tester pass is a chance to get the guide for free and mark the places that still feel like a locked door.',
  },
  {
    id: 'anime',
    name: 'Trans+ Representation in Anime',
    href: `${nqaSite}/anime`,
    whyTest:
      'If you already argue about anime and gender at 1 a.m., reading as a tester means you get the framework and can flag missing titles, muddy language, or examples that do not land.',
  },
  {
    id: 'anime-panel',
    name: 'Trans Representation in Anime Panel Kit',
    href: `${nqaSite}/anime-panel`,
    whyTest:
      'If you want to present at a con or club, walking the slides and notes as a tester gives you a ready-made panel and shows Quinn where a first-time presenter would freeze.',
  },
  {
    id: 'anime-library',
    name: 'Anime library',
    href: `${nqaSite}/anime-library`,
    whyTest:
      'If you like cover-wall browsing, click through titles and say which notes are thin, which covers are wrong, and which shows should be there. You get a public shelf you helped shape.',
  },
  {
    id: 'diy-binder',
    name: 'How to Make Your Own Medical Binder',
    href: `${nqaSite}/diy-binder`,
    whyTest:
      'If you have more than one specialist and a pile of PDFs, trying the template will tell you whether it actually fits a real appointment bag — and you leave with a binder started.',
  },
  {
    id: 'custom-binder',
    name: 'Custom Medical Binder Creation',
    href: `${nqaSite}/custom-binder`,
    whyTest:
      'If the DIY version is too much executive function, testing the done-for-you service means you get help organizing your history and Quinn learns where the intake is too long or too vague.',
  },
  {
    id: 'care-plan',
    name: 'How to Make a Care Plan',
    href: `${nqaSite}/care-plan`,
    whyTest:
      'If you need a manual for being you — meds, pacing, people to text, what “bad day” looks like — filling it in as a tester gives you that draft and shows which prompts are unusable when you are already depleted.',
  },
  {
    id: 'care-plan-workshop',
    name: 'Care Plan Creation Workshop Kit',
    href: `${nqaSite}/care-plan-workshop`,
    whyTest:
      'If you facilitate peer groups, running a section of the kit tells Quinn whether the timing, accessibility, and prompts survive contact with actual humans. You get a workshop you can reuse.',
  },
  {
    id: 'consent',
    name: 'Know Your Rights: Bodily Autonomy, Boundaries & Consent',
    href: `${nqaSite}/consent`,
    whyTest:
      'If you want language for “no,” medical consent, or community harm without a lecture, reading as a tester gives you the primer and flags where the examples assume too much energy or too little context.',
  },
  {
    id: 'consent-workshop',
    name: 'Know Your Rights Workshop & Presentation Kit',
    href: `${nqaSite}/consent-workshop`,
    whyTest:
      'If you already hold space for consent conversations, testing the slides is practice plus feedback. Quinn finds out what a room actually needs that is not in the deck yet.',
  },
  {
    id: 'bodily-autonomy',
    name: 'Queer Sex, Consent & Bodily Autonomy',
    href: `${nqaSite}/bodily-autonomy`,
    whyTest:
      'If you want trans- and neurodivergent-informed tools for intimacy, boundaries, or “maybe later,” using the guide and worksheet as a tester lets you apply it to your own life and mark what is too clinical, too vague, or missing aftercare.',
  },
  {
    id: 'love-languages',
    name: 'Love Languages: Giving & Receiving Quizzes',
    href: `${nqaSite}/love-languages`,
    whyTest:
      'If “quality time” never quite fit, taking both quizzes as a tester gives you a map of how you give and receive care — including penguin pebbling and parallel play — and tells Quinn which questions are confusing or badly weighted.',
  },
  {
    id: 'flowchart',
    name: 'Symptom flowchart',
    href: `${nqaSite}/flowchart`,
    whyTest:
      'If you have EDS/HSD and need “what do I do right now” more than a diagnosis, clicking through as a tester checks whether the words match how people actually describe symptoms, and you get safer next-step language out of it.',
  },
]

export const tradingOfferOptions: TradingOfferOption[] = [
  { id: wishlistOfferId, label: 'Get Quinn something from his wishlist' },
  { id: laborOfferId, label: 'Labor' },
  { id: nqaOfferId, label: 'Neuroqueer Apothecary help' },
  { id: 'something-else', label: 'Something else' },
]
