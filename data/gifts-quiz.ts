import { FlavorGroup, GiftCategory, QuizOption } from '@/models/gifts-quiz'

export const giftDirections: QuizOption[] = [
  {
    id: 'exact',
    label: 'I know exactly what I want!',
    description: 'You will pick the categories and details. Quinn will follow your list closely.',
    examples: ['A specific pepper jam', 'A named cocktail kit', 'One perfume oil blend'],
  },
  {
    id: 'direction',
    label: 'I have some ideas, but get creative!',
    description: 'Share tastes and boundaries, then Quinn improvises inside that lane.',
    examples: ['Floral teas, not too sweet', 'Spicy but not ghost-pepper', 'Witchy but practical'],
  },
  {
    id: 'surprise',
    label: 'Total surprise — make me something weird and wonderful!',
    description: 'Quinn uses your likes, avoid-list, and allergies, then goes experimental.',
    examples: ['A wild syrup + spell bag combo', 'A mother infusion you can keep feeding'],
  },
]

export const giftCategories: GiftCategory[] = [
  {
    id: 'herbal-apothecary',
    label: 'Herbal remedies & apothecary goodies',
    description: 'Teas, syrups, honeys, extracts, and small-batch herbal care.',
    examples: ['Sore throat tea', 'Nervine night blend', 'Herbal honey'],
    unlocks: ['questionA', 'questionE', 'sectionA', 'sectionB', 'sectionC', 'sectionD'],
  },
  {
    id: 'alcoholic-infusions',
    label: 'Alcoholic infusions, bitters & liqueurs',
    description: 'Spirits steeped with fruit, herbs, or spice — sipping or mixing.',
    examples: ['Vanilla bourbon', 'Citrus bitters', 'Herbal liqueur'],
    unlocks: ['questionA', 'questionB', 'questionC', 'questionE', 'sectionA'],
  },
  {
    id: 'cocktail-kits',
    label: 'Cocktail or mocktail kits',
    description: 'A set of mixers, garnishes, and recipes for drinks at home.',
    examples: ['Spritz kit', 'Zero-proof highball kit', 'Bitters + syrup pairing'],
    unlocks: ['questionA', 'questionB', 'questionC', 'questionD', 'sectionC'],
  },
  {
    id: 'syrups',
    label: 'Homemade syrups',
    description: 'Rich flavored syrups for coffee, soda, cocktails, or dessert.',
    examples: ['Jalapeño rosemary', 'Miso caramel', 'Lavender vanilla'],
    unlocks: ['questionA', 'questionB', 'questionC', 'questionD', 'sectionC'],
  },
  {
    id: 'hot-sauce-jam',
    label: 'Hot sauces, jams & pepper jams',
    description: 'Sweet, hot, or both — jarred sauces and fruit-pepper conserves.',
    examples: ['Habanero peach jam', 'Smoky hot sauce', 'Mild pepper jelly'],
    unlocks: ['questionA', 'questionB', 'questionC'],
  },
  {
    id: 'baked-goods',
    label: 'Baked goods, breads & desserts',
    description: 'Fresh bread and sweets, often sourdough-based.',
    examples: ['Sourdough loaf', 'Bread pudding', 'Brownies'],
    unlocks: ['questionA', 'questionB', 'questionC', 'questionD', 'sectionF'],
  },
  {
    id: 'perfume',
    label: 'Perfume oils & aromatherapy',
    description: 'Oil-based scents for skin, pulse points, or a room ritual.',
    examples: ['Rose-cedar perfume oil', 'Bedtime aromatherapy roll-on'],
    unlocks: ['questionE', 'sectionD'],
  },
  {
    id: 'spell-bags',
    label: 'Spell bags & magical goodies',
    description: 'Small ritual gifts: sachets, oils, bundles, and correspondences.',
    examples: ['Protection sachet', 'Prosperity oil', 'Cleansing herbs'],
    unlocks: ['sectionC', 'sectionD'],
  },
  {
    id: 'herbal-teas',
    label: 'Herbal teas & tea blends',
    description: 'Loose blends for sipping, ritual, or daily comfort.',
    examples: ['Chamomile mint', 'Hibiscus citrus', 'Focus rosemary tea'],
    unlocks: ['questionA', 'questionE', 'sectionA', 'sectionB', 'sectionC', 'sectionD'],
  },
  {
    id: 'oils-salves',
    label: 'Infused oils, salves & balms',
    description: 'Topical herbal oils and balms for skin, muscles, or scent.',
    examples: ['Calendula salve', 'Warming massage oil'],
    unlocks: ['questionE', 'sectionD'],
  },
  {
    id: 'diy-kits',
    label: 'DIY kits & perpetual infusions (mothers)',
    description: 'Gifts you keep feeding — vanilla mothers, chili oil, and kits.',
    examples: ['Vanilla bean mother', 'Chili oil jar', 'Mocktail kit'],
    unlocks: ['questionA', 'questionE', 'sectionF'],
  },
  {
    id: 'surprise-me',
    label: 'Surprise me!',
    description: 'Unlocks the full quiz so Quinn has enough to get delightfully weird.',
    examples: ['Any mix of the above'],
    unlocks: [
      'questionA',
      'questionB',
      'questionC',
      'questionD',
      'questionE',
      'sectionA',
      'sectionB',
      'sectionC',
      'sectionD',
      'sectionE',
      'sectionF',
    ],
  },
]

export const flavorGroups: FlavorGroup[] = [
  {
    id: 'fruity',
    label: 'Fruity & Bright',
    items: [],
    subgroups: [
      {
        id: 'citrus',
        label: 'Citrus',
        items: [
          { id: 'lemon', label: 'Lemon' },
          { id: 'lime', label: 'Lime' },
          { id: 'orange', label: 'Orange' },
          { id: 'grapefruit', label: 'Grapefruit' },
        ],
      },
      {
        id: 'berry',
        label: 'Berry',
        items: [
          { id: 'strawberry', label: 'Strawberry' },
          { id: 'raspberry', label: 'Raspberry' },
          { id: 'blackberry', label: 'Blackberry' },
          { id: 'blueberry', label: 'Blueberry' },
        ],
      },
      {
        id: 'tropical',
        label: 'Tropical',
        items: [
          { id: 'mango', label: 'Mango' },
          { id: 'pineapple', label: 'Pineapple' },
          { id: 'passion-fruit', label: 'Passion fruit' },
          { id: 'coconut', label: 'Coconut' },
        ],
      },
      {
        id: 'orchard',
        label: 'Orchard fruits',
        items: [
          { id: 'apple', label: 'Apple' },
          { id: 'pear', label: 'Pear' },
          { id: 'peach', label: 'Peach' },
          { id: 'plum', label: 'Plum' },
        ],
      },
      {
        id: 'dark-fruit',
        label: 'Dark fruits',
        items: [
          { id: 'cherry', label: 'Cherry' },
          { id: 'fig', label: 'Fig' },
          { id: 'pomegranate', label: 'Pomegranate' },
          { id: 'blackcurrant', label: 'Blackcurrant' },
        ],
      },
      {
        id: 'tart-fruit',
        label: 'Tart fruit',
        items: [
          { id: 'cranberry', label: 'Cranberry' },
          { id: 'hibiscus-fruit', label: 'Hibiscus' },
          { id: 'sour-cherry', label: 'Sour cherry' },
        ],
      },
      {
        id: 'floral-fruit',
        label: 'Floral fruits',
        items: [
          { id: 'lychee', label: 'Lychee' },
          { id: 'elderberry', label: 'Elderberry' },
          { id: 'rose-hip', label: 'Rose hip' },
        ],
      },
    ],
  },
  {
    id: 'floral',
    label: 'Floral & Botanical',
    items: [
      { id: 'lavender', label: 'Lavender' },
      { id: 'rose', label: 'Rose' },
      { id: 'jasmine', label: 'Jasmine' },
      { id: 'elderflower', label: 'Elderflower' },
      { id: 'chamomile', label: 'Chamomile' },
      { id: 'hibiscus', label: 'Hibiscus' },
      { id: 'chrysanthemum', label: 'Chrysanthemum' },
      { id: 'violet', label: 'Violet' },
      { id: 'butterfly-pea', label: 'Butterfly pea flower' },
    ],
  },
  {
    id: 'herbal-green',
    label: 'Herbal & Green',
    items: [
      { id: 'rosemary', label: 'Rosemary' },
      { id: 'thyme', label: 'Thyme' },
      { id: 'sage', label: 'Sage' },
      { id: 'basil', label: 'Basil / holy basil' },
      { id: 'mint', label: 'Mint — peppermint or spearmint' },
      { id: 'lemon-balm', label: 'Lemon balm' },
      { id: 'lemongrass', label: 'Lemongrass' },
      { id: 'eucalyptus', label: 'Eucalyptus-like aromas' },
      { id: 'grassy', label: 'Fresh, grassy, green flavors' },
    ],
  },
  {
    id: 'warm-spiced',
    label: 'Warm & Spiced',
    items: [
      { id: 'cinnamon', label: 'Cinnamon' },
      { id: 'ginger', label: 'Ginger' },
      { id: 'cardamom', label: 'Cardamom' },
      { id: 'clove', label: 'Clove' },
      { id: 'black-pepper', label: 'Black pepper' },
      { id: 'nutmeg', label: 'Nutmeg' },
      { id: 'allspice', label: 'Allspice' },
      { id: 'star-anise', label: 'Star anise' },
      { id: 'chai', label: 'Chai spices' },
      { id: 'pumpkin-spice', label: 'Pumpkin spice' },
      { id: 'holiday-spice', label: 'Winter / holiday spices' },
    ],
  },
  {
    id: 'sweet-cozy',
    label: 'Sweet & Cozy',
    items: [
      { id: 'vanilla', label: 'Vanilla' },
      { id: 'caramel', label: 'Caramel' },
      { id: 'butterscotch', label: 'Butterscotch' },
      { id: 'maple', label: 'Maple' },
      { id: 'honey', label: 'Honey' },
      { id: 'chocolate', label: 'Chocolate / cacao' },
      { id: 'coffee', label: 'Coffee / espresso' },
      { id: 'toasted-coconut', label: 'Toasted coconut' },
      { id: 'brown-butter', label: 'Brown butter' },
      { id: 'marshmallow', label: 'Marshmallow' },
      { id: 'toasted-nuts', label: 'Toasted nuts' },
    ],
  },
  {
    id: 'savory',
    label: 'Savory & Adventurous',
    items: [
      { id: 'chili', label: 'Chili peppers' },
      { id: 'smoked', label: 'Smoked flavors' },
      { id: 'miso', label: 'Miso / umami' },
      { id: 'salted-caramel', label: 'Salted caramel' },
      { id: 'balsamic', label: 'Balsamic vinegar' },
      { id: 'black-garlic', label: 'Black garlic' },
      { id: 'peppercorn', label: 'Peppercorn' },
      { id: 'bitter-botanicals', label: 'Bitter botanicals' },
      { id: 'earthy-woody', label: 'Earthy, woody, resinous flavors' },
    ],
  },
]

export const spiceLevels: QuizOption[] = [
  {
    id: 'none',
    label: 'No spice',
    description: 'Zero heat. Flavor only.',
    examples: ['Bell pepper jam', 'Fruit jam without chile'],
  },
  {
    id: 'mild',
    label: 'Mild: just a little warmth',
    description: 'A gentle glow, not a dare.',
    examples: ['Jalapeño jelly', 'Warm ginger syrup'],
  },
  {
    id: 'medium',
    label: 'Medium: noticeable kick',
    description: 'You feel it, then you keep eating.',
    examples: ['Serrano-peach', 'Fresno hot sauce'],
  },
  {
    id: 'hot',
    label: 'Hot: bring the heat',
    description: 'Serious chile presence without wrecking the dish.',
    examples: ['Habanero jam', 'Scotch bonnet sauce'],
  },
  {
    id: 'extra',
    label: 'Extra hot: I enjoy suffering',
    description: 'Superhots welcome. Tell Quinn if you mean it.',
    examples: ['Ghost pepper', 'Reaper-level experiments'],
  },
]

export const pepperOptions = [
  'Jalapeño',
  'Serrano',
  'Fresno',
  'Habanero',
  'Scotch bonnet',
  'Ghost pepper',
]

export const sweetnessLevels: QuizOption[] = [
  {
    id: 'none',
    label: 'Not sweet at all',
    description: 'Dry, savory, or unsweetened.',
    examples: ['Unsweetened bitters', 'Savory hot sauce'],
  },
  {
    id: 'light',
    label: 'Lightly sweetened',
    description: 'Just enough sugar to round the edges.',
    examples: ['Dry-leaning syrup', 'Tart shrub'],
  },
  {
    id: 'balanced',
    label: 'Balanced sweet and tart',
    description: 'Equal pull between fruit acid and sugar.',
    examples: ['Hibiscus cordial', 'Sour cherry jam'],
  },
  {
    id: 'sweet',
    label: 'Sweet, but not overwhelming',
    description: 'Dessert-adjacent without being sticky-sweet.',
    examples: ['Vanilla liqueur', 'Pepper jam for biscuits'],
  },
  {
    id: 'very',
    label: 'Very sweet — dessert in a bottle',
    description: 'Lean all the way into candy and dessert energy.',
    examples: ['Butterscotch syrup', 'Marshmallow cordial'],
  },
]

export const bitternessLevels: QuizOption[] = [
  {
    id: 'love',
    label: 'Love them!',
    description: 'Amaro, grapefruit pith, bitter herbs — yes.',
    examples: ['Aromatic bitters', 'Campari-like profiles'],
  },
  {
    id: 'little',
    label: 'A little bitterness is nice',
    description: 'A accent, not the whole personality.',
    examples: ['Orange bitters dash', 'Mild gentian'],
  },
  {
    id: 'balanced',
    label: 'Only when balanced with sweetness',
    description: 'Bitter is welcome if sugar or fruit is there too.',
    examples: ['Sweet vermouth energy', 'Chocolate-orange'],
  },
  {
    id: 'no',
    label: 'Absolutely not',
    description: 'Skip bitter botanicals and pithy flavors.',
    examples: ['No amaro', 'No unsweetened cacao bite'],
  },
]

export const alcoholDrinkOptions: QuizOption[] = [
  {
    id: 'yes',
    label: 'Yes',
    description: 'Alcohol gifts are welcome.',
    examples: ['Liqueurs', 'Infused spirits'],
  },
  {
    id: 'sometimes',
    label: 'Sometimes',
    description: 'Occasionally — keep options light or optional.',
    examples: ['Small bottle', 'Mixer-forward kit'],
  },
  {
    id: 'no',
    label: 'No',
    description: 'Skip alcoholic gifts entirely.',
    examples: ['Mocktails', 'Syrups', 'Teas'],
  },
  {
    id: 'alcohol-free',
    label: "I'd prefer alcohol-free gifts",
    description: 'Actively prefer zero-proof.',
    examples: ['Glycerites', 'Mocktail kits', 'Herbal honeys'],
  },
]

export const alcoholInterestOptions: QuizOption[] = [
  {
    id: 'bitters',
    label: 'Bitters — concentrated botanical flavorings for drinks',
    description: 'A few dashes transform a cocktail or soda.',
    examples: ['Aromatic bitters', 'Citrus bitters'],
  },
  {
    id: 'liqueurs',
    label: 'Liqueurs — sweetened, flavored alcohol infusions',
    description: 'Sippable or mixable sweet spirits.',
    examples: ['Herbal liqueur', 'Fruit cordial with spirit'],
  },
  {
    id: 'infusions',
    label: 'Regular infusions — spirits infused with herbs, fruits, or spices',
    description: 'Spirit plus botanicals, not necessarily sweetened.',
    examples: ['Chili tequila', 'Vanilla bourbon'],
  },
  {
    id: 'cocktail-kits',
    label: 'Cocktail kits',
    description: 'Everything needed to build drinks at home.',
    examples: ['Syrup + bitters + recipe card'],
  },
  {
    id: 'mixers',
    label: 'Homemade cocktail mixers',
    description: 'Syrups, shrubs, and mixers without a full kit.',
    examples: ['Ginger syrup', 'Miso caramel mixer'],
  },
]

export const preferredAlcoholOptions = ['Vodka', 'Gin', 'Rum', 'Whiskey / bourbon', 'Tequila', 'Brandy', 'No preference']

export const alcoholGiftStyleOptions: QuizOption[] = [
  {
    id: 'recipes',
    label: 'Cocktail recipes to go with your gift',
    description: 'A card or sheet of drinks using what Quinn makes.',
    examples: ['Two signature serves'],
  },
  {
    id: 'complete-kit',
    label: 'A complete cocktail kit',
    description: 'Infusion plus mixers, garnish notes, and glassware-free how-to.',
    examples: ['Bitters, syrup, citrus note'],
  },
  {
    id: 'mocktail-kit',
    label: 'A mocktail kit',
    description: 'Zero-proof, still festive.',
    examples: ['Syrup + tea + sparkling water guide'],
  },
  {
    id: 'just-bottle',
    label: 'Just the infusion, mixer or bitters',
    description: 'One jar or bottle, no extra kit.',
    examples: ['A single 4oz bitters'],
  },
]

export const herbalInterestOptions: QuizOption[] = [
  {
    id: 'yes',
    label: 'Yes!',
    description: 'You want herbal preparations as part of the gift.',
    examples: ['Teas', 'Tinctures', 'Salves'],
  },
  {
    id: 'maybe',
    label: 'Maybe, tell me more',
    description: 'Curious — Quinn will stay gentle and explain what is in it.',
    examples: ['A simple tea', 'A topical balm'],
  },
  {
    id: 'topical-only',
    label: 'Only topical or aromatic products',
    description: 'Nothing to ingest. Oils, salves, baths, and scent only.',
    examples: ['Salve', 'Bath soak', 'Aromatherapy blend'],
  },
  {
    id: 'no',
    label: 'No thanks',
    description: 'Skip herbal remedy-style gifts.',
    examples: ['Food and perfume only'],
  },
]

export const herbalPreparationOptions: Array<QuizOption & { kind: 'ingest' | 'topical' | 'aromatic' }> = [
  {
    id: 'teas',
    label: 'Herbal teas',
    description: 'Loose leaf or bagged blends for sipping.',
    examples: ['Bedtime tea', 'Sore throat tea'],
    kind: 'ingest',
  },
  {
    id: 'syrups',
    label: 'Herbal syrups',
    description: 'Honey or sugar syrups with herbs.',
    examples: ['Elderberry syrup', 'Ginger-thyme'],
    kind: 'ingest',
  },
  {
    id: 'honey',
    label: 'Herbal honey',
    description: 'Honey infused with herbs or flowers.',
    examples: ['Lavender honey', 'Sage honey'],
    kind: 'ingest',
  },
  {
    id: 'tinctures',
    label: 'Tinctures',
    description: 'Alcohol extracts of herbs. Strong and shelf-stable.',
    examples: ['Bitters-style digestif', 'Nervine tincture'],
    kind: 'ingest',
  },
  {
    id: 'glycerites',
    label: 'Herbal glycerites (alcohol-free extracts)',
    description: 'Glycerin extracts instead of alcohol.',
    examples: ['Kid-friendly style extracts', 'Alcohol-free bitters energy'],
    kind: 'ingest',
  },
  {
    id: 'vinegar',
    label: 'Herbal vinegar infusions',
    description: 'Fire cider cousins and herbal vinegars.',
    examples: ['Rosemary vinegar', 'Spiced apple cider vinegar'],
    kind: 'ingest',
  },
  {
    id: 'oils',
    label: 'Infused oils',
    description: 'Oils steeped with herbs for skin or flavor — Quinn will match the use.',
    examples: ['Calendula oil', 'Chili oil if edible'],
    kind: 'topical',
  },
  {
    id: 'salves',
    label: 'Salves & balms (topical)',
    description: 'Solid herbal balms for skin or muscles.',
    examples: ['Lip balm', 'Massage salve'],
    kind: 'topical',
  },
  {
    id: 'bath',
    label: 'Bath soaks (topical)',
    description: 'Salts and herbs for the tub.',
    examples: ['Lavender soak', 'Sore-muscle soak'],
    kind: 'topical',
  },
  {
    id: 'aroma',
    label: 'Aromatherapy blends (aromatic)',
    description: 'Scent-only blends for a room or roller.',
    examples: ['Focus inhaler', 'Bedtime diffuser blend'],
    kind: 'aromatic',
  },
  {
    id: 'remedy-tea',
    label: 'Herbal remedy like sore throat tea',
    description: 'A targeted comfort blend, not a medical treatment.',
    examples: ['Throat soothe', 'Tummy tea'],
    kind: 'ingest',
  },
]

export const herbalIntentionOptions = [
  'Relaxation & unwinding',
  'Rest & bedtime rituals',
  'Focus & mental clarity',
  'Grounding & centering',
  'Comfort during stressful days',
  'Digestive comfort',
  'Seasonal wellness rituals',
  'Muscle comfort & massage',
  'Skin care & moisturizing',
  'Energy & motivation',
  'Emotional comfort',
  'Uncrossing & protection',
  'Custom reading',
]

export const magicInterestOptions: QuizOption[] = [
  {
    id: 'yes',
    label: 'Yes!',
    description: 'Ritual and magical gifts are a yes.',
    examples: ['Spell bags', 'Ritual oils'],
  },
  {
    id: 'curious',
    label: "I'm curious",
    description: 'Open to gentle, practical witchy gifts.',
    examples: ['A small sachet', 'Correspondence card'],
  },
  {
    id: 'practical',
    label: 'I prefer practical gifts',
    description: 'Skip overtly magical framing; keep it useful.',
    examples: ['Tea', 'Salve', 'Syrup'],
  },
  {
    id: 'no',
    label: 'No thanks',
    description: 'No magical or ritual gifts.',
    examples: ['Food and scent only'],
  },
]

export const magicIntentionOptions = [
  'Protection',
  'Cleansing / uncrossing',
  'Wealth & prosperity',
  'Abundance',
  'Love & self-love',
  'Friendship & connection',
  'Confidence & courage',
  'Creativity & inspiration',
  'Focus & clarity',
  'Rest & peace',
  'Grounding',
  'Luck & opportunity',
  'Personal growth',
  'New beginnings',
  'Health & wellness intentions',
]

export const magicGiftOptions: QuizOption[] = [
  {
    id: 'spell-bags',
    label: 'Spell bags / sachets',
    description: 'Small cloth bags of herbs, stones, and intention.',
    examples: ['Pocket protection bag'],
  },
  {
    id: 'ritual-oils',
    label: 'Ritual oils',
    description: 'Oils blended for anointing or lamp work.',
    examples: ['Prosperity oil'],
  },
  {
    id: 'perfume-oils',
    label: 'Perfume oils',
    description: 'Wearable scented oils with optional magical framing.',
    examples: ['Rose self-love oil'],
  },
  {
    id: 'bundles',
    label: 'Herbal bundles',
    description: 'Dried herb bundles for smoke or display — Quinn can skip smoke if needed.',
    examples: ['Rosemary bundle'],
  },
  {
    id: 'bath-blends',
    label: 'Herbal bath blends',
    description: 'Ritual bath herbs and salts.',
    examples: ['Cleansing bath'],
  },
  {
    id: 'correspondences',
    label: 'Personalized magical correspondences',
    description: 'A written map of plants, colors, and timing for you.',
    examples: ['A one-page correspondence sheet'],
  },
  {
    id: 'surprise-ritual',
    label: 'A surprise ritual gift',
    description: 'Quinn chooses the form from your intentions.',
    examples: ['Mystery sachet + oil'],
  },
  {
    id: 'remedy-tea',
    label: 'Herbal remedy tea',
    description: 'A tea blended with both comfort and intention.',
    examples: ['Peace tea'],
  },
  {
    id: 'custom-reading',
    label: 'Custom reading',
    description: 'A written or in-person intuitive reading, scheduled separately if needed.',
    examples: ['Card reading write-up'],
  },
]

export const scentFamilyGroups: FlavorGroup[] = [
  {
    id: 'scent-families',
    label: 'Scent families',
    items: [
      { id: 'fresh', label: 'Fresh & clean' },
      { id: 'smoky', label: 'Smoky & mysterious' },
      { id: 'sweet-fruity', label: 'Sweet & fruity' },
      { id: 'green', label: 'Green & botanical' },
    ],
    subgroups: [
      {
        id: 'floral',
        label: 'Floral',
        items: [
          { id: 'rose-scent', label: 'Rose' },
          { id: 'jasmine-scent', label: 'Jasmine' },
          { id: 'lavender-scent', label: 'Lavender' },
        ],
      },
      {
        id: 'citrus',
        label: 'Citrus',
        items: [
          { id: 'bergamot', label: 'Bergamot' },
          { id: 'lemon-scent', label: 'Lemon' },
          { id: 'orange-scent', label: 'Orange' },
        ],
      },
      {
        id: 'herbal',
        label: 'Herbal',
        items: [
          { id: 'rosemary-scent', label: 'Rosemary' },
          { id: 'mint-scent', label: 'Mint' },
          { id: 'sage-scent', label: 'Sage' },
        ],
      },
      {
        id: 'woody',
        label: 'Woody',
        items: [
          { id: 'cedar', label: 'Cedar' },
          { id: 'sandalwood', label: 'Sandalwood' },
          { id: 'pine', label: 'Pine' },
        ],
      },
      {
        id: 'earthy',
        label: 'Earthy',
        items: [
          { id: 'moss', label: 'Moss' },
          { id: 'vetiver', label: 'Vetiver' },
          { id: 'patchouli', label: 'Patchouli' },
        ],
      },
      {
        id: 'resinous',
        label: 'Resinous',
        items: [
          { id: 'frankincense', label: 'Frankincense' },
          { id: 'myrrh', label: 'Myrrh' },
        ],
      },
      {
        id: 'warm-spicy',
        label: 'Warm & spicy',
        items: [
          { id: 'cinnamon-scent', label: 'Cinnamon' },
          { id: 'clove-scent', label: 'Clove' },
          { id: 'cardamom-scent', label: 'Cardamom' },
        ],
      },
      {
        id: 'gourmand',
        label: 'Gourmand',
        items: [
          { id: 'vanilla-scent', label: 'Vanilla' },
          { id: 'caramel-scent', label: 'Caramel' },
          { id: 'chocolate-scent', label: 'Chocolate' },
        ],
      },
    ],
  },
]

export const scentMoodOptions = [
  'Soft & comforting',
  'Bright & energizing',
  'Dark & mysterious',
  'Warm & cozy',
  'Fresh & clean',
  'Romantic & floral',
  'Earthy & grounding',
  'Spicy & bold',
]

export const scentStrengthOptions: QuizOption[] = [
  {
    id: 'subtle',
    label: 'Very subtle',
    description: 'Close to the skin. People lean in to notice.',
    examples: ['Skin scent', 'Light oil'],
  },
  {
    id: 'moderate',
    label: 'Moderate',
    description: 'Present without filling a room.',
    examples: ['Daily perfume oil'],
  },
  {
    id: 'strong',
    label: 'Strong',
    description: 'Bold projection is welcome.',
    examples: ['Resin-heavy blend'],
  },
  {
    id: 'avoid',
    label: 'I avoid fragrance',
    description: 'Skip perfume and strong essential oils.',
    examples: ['Unscented salve only'],
  },
]

export const foodSoundOptions = [
  'Sourdough bread',
  'Sourdough desserts',
  'Bread pudding',
  'Cookies',
  'Cakes',
  'Brownies / blondies',
  'Pastries',
  'Fruit preserves',
  'Hot sauce',
  'Pepper jam',
  'Flavored syrups',
  'Herbal infused honey',
  'Spiced sugar',
  'Savory treats',
]

export const specialtySyrups = [
  'Jalapeño rosemary',
  'Miso caramel',
  'Pumpkin spice',
  'Winter spice',
  'Cardamom',
  'Lavender vanilla',
]

export const perpetualKitOptions: QuizOption[] = [
  {
    id: 'vanilla-mother',
    label: 'Vanilla mother',
    description: 'Vanilla beans in alcohol you can keep topping off with more spirit.',
    examples: ['Bourbon vanilla extract that never ends'],
  },
  {
    id: 'chili-oil',
    label: 'Chili oil infusion kit',
    description: 'Dried peppers in oil for homemade chili oil you can refill.',
    examples: ['Crispy chili oil starter'],
  },
  {
    id: 'cocktail-kit',
    label: 'Cocktail / mocktail kit',
    description: 'Reusable bottles and recipes so you can restock mixers.',
    examples: ['Syrup + bitters station'],
  },
  {
    id: 'something-else',
    label: 'Something else!',
    description: 'Tell Quinn in the avoid/notes fields or after submit.',
    examples: ['Kombucha SCOBY-style analog', 'Herb garden jar'],
  },
]

export const dietaryOptions = [
  'Gluten-free',
  'Dairy-free',
  'Vegan',
  'Vegetarian',
  'Nut-free',
  'Low FODMAP',
  'No alcohol',
  'No caffeine',
  'Low sugar',
  'Fragrance-sensitive',
  'Sensitive skin',
  'Other',
]

export const herbalConsultOptions: QuizOption[] = [
  {
    id: 'yes',
    label: 'Yes — please consult me first',
    description: 'Mark this if medications, conditions, or restrictions should be talked through privately before Quinn makes an ingestible herbal gift.',
    examples: ['Quinn will email you to schedule a short consult'],
  },
  {
    id: 'no',
    label: 'No consult needed',
    description: 'You are comfortable receiving herbal foods or topicals from the preferences above.',
    examples: ['Quinn will still honor your allergy list'],
  },
]

export const flavorComboPicks = [
  'Strawberry + basil',
  'Chili + mango',
  'Lavender + vanilla',
  'Rosemary + grapefruit',
  'Miso + caramel',
  'Jalapeño + rosemary',
  'Cardamom + orange',
  'Chocolate + chile',
  'Peach + habanero',
  'Mint + cacao',
]

export const plantPicks = [
  'Lavender',
  'Rose',
  'Rosemary',
  'Mint',
  'Chamomile',
  'Calendula',
  'Jasmine',
  'Mugwort',
  'Lemon balm',
  'Cedar',
]

export const giftVibePicks = ['Practical', 'Edible', 'Magical', 'Completely unexpected']
