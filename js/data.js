/**
 * بيانات المطعم والمنيو - مطعم سُفرة
 * يمكنك تعديل بيانات المطعم والأصناف والأسعار والإضافات وأكواد الخصم من هنا بسهولة.
 */

const RESTAURANT_CONFIG = {
  name: 'مطعم سُفرة',
  tagline: 'مأكولات شرقية ومشويات على الفحم',
  currency: 'ج.م',
  // رقم الواتساب بصيغة دولية بدون + أو مسافات (مثال مصر: 2010xxxxxxxx)
  whatsappNumber: '201000000000',
  walletNumber: '01000000000',
  walletProvider: 'فودافون كاش / إنستاباي',
  defaultTableCount: 15,
};

const PROMO_CODES = {
  WELCOME10: { type: 'percent', value: 10, label: 'خصم ترحيبي 10%' },
  SUFRA20: { type: 'percent', value: 20, label: 'خصم خاص 20%' },
  SAVE30: { type: 'fixed', value: 30, label: 'خصم 30 ج.م' },
  NEWYEAR27: { type: 'percent', value: 25, label: 'خصم رأس السنة 2027 (25%)' },
};

const CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'grills', label: 'المشويات' },
  { id: 'appetizers', label: 'المقبلات والسلطات' },
  { id: 'tagines', label: 'الطواجن والفتة' },
  { id: 'sandwiches', label: 'الساندوتشات' },
  { id: 'drinks', label: 'المشروبات' },
  { id: 'desserts', label: 'الحلويات' },
];

const CUISINES = [
  { id: 'all', label: 'كل المطابخ', icon: '🌍', desc: 'تشكيلة متنوعة من أشهى الأطباق' },
  { id: 'oriental', label: 'المطبخ الشرقي', icon: '🔥', desc: 'مشويات على الفحم وطواجن أصيلة' },
  { id: 'asian', label: 'المطبخ الآسيوي', icon: '🥢', desc: 'نودلز، ترياكي، ونكهات آسيوية' },
  { id: 'european', label: 'المطبخ الأوروبي', icon: '🍝', desc: 'باستا، بيتزا إيطالية، وستيك' },
];

const BADGE_LABELS = {
  popular: { text: 'الأكثر طلباً', className: 'badge-popular' },
  spicy: { text: 'حار', className: 'badge-spicy' },
  new: { text: 'جديد', className: 'badge-new' },
  offer: { text: 'عرض اليوم', className: 'badge-offer' },
};

const MENU_ITEMS = [
  {
    id: 'mix-grill',
    name: 'مشويات سُفرة المشكلة',
    category: 'grills',
    price: 340,
    originalPrice: 395,
    isOffer: true,
    description:
      'تشكيلة فاخرة من الكفتة المشوية، الشيش طاووق، وريش الضاني المتبلة على الفحم مع أرز بسمتي وعيش ساخن.',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    badges: ['offer', 'popular'],
    prepTime: '25 دقيقة',
    calories: '820 سعرة',
    allergens: ['سمسم (طحينة)', 'جلوتين (خبز)'],
    sizes: [
      { id: 'single', label: 'فردي (ربع كيلو)', priceDelta: 0 },
      { id: 'double', label: 'مزدوج (نصف كيلو)', priceDelta: 260 },
      { id: 'family', label: 'عائلي (كيلو)', priceDelta: 560 },
    ],
    addons: [
      { id: 'extra-kofta', name: 'سيخ كفتة إضافي', price: 75 },
      { id: 'extra-tahini', name: 'طبق طحينة كبير', price: 25 },
      { id: 'spicy-garlic', name: 'ثومية حارة', price: 20 },
      { id: 'basmati-rice', name: 'أرز بسمتي بالخلطة إضافي', price: 45 },
    ],
  },
  {
    id: 'shish-tawook',
    name: 'وجبة شيش طاووق على الفحم',
    category: 'grills',
    price: 220,
    description:
      'مكعبات صدور دجاج متبلة بالزبادي والبهارات الشرقية مشوية على الفحم، تقدم مع بطاطس محمرة وثومية.',
    image:
      'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80',
    badges: ['popular'],
    prepTime: '20 دقيقة',
    calories: '610 سعرة',
    allergens: ['ألبان (زبادي)', 'ثوم'],
    sizes: [
      { id: 'regular', label: 'عادي', priceDelta: 0 },
      { id: 'large', label: 'وجبة كبيرة', priceDelta: 65 },
    ],
    addons: [
      { id: 'cheese-sauce', name: 'صوص جبنة شيدر', price: 30 },
      { id: 'extra-fries', name: 'بطاطس محمرة إضافية', price: 35 },
      { id: 'pickles', name: 'مخلل مشكل', price: 15 },
    ],
  },
  {
    id: 'spicy-hawawshi',
    name: 'حواوشي سُفرة الحار',
    category: 'sandwiches',
    price: 115,
    originalPrice: 135,
    isOffer: true,
    description:
      'رغيف بلدي مقرمش محشو لحم مفروم متبل بالفلفل الحار والبصل والتوابل الخاصة، مشوي على الجريل.',
    image:
      'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80',
    badges: ['offer', 'spicy'],
    prepTime: '15 دقيقة',
    calories: '540 سعرة',
    allergens: ['جلوتين'],
    sizes: [
      { id: 'regular', label: 'رغيف واحد', priceDelta: 0 },
      { id: 'double', label: 'رغيفين + بطاطس', priceDelta: 105 },
    ],
    addons: [
      { id: 'mozzarella', name: 'إضافة جبنة موتزاريلا', price: 30 },
      { id: 'pastrami', name: 'إضافة بسطرمة', price: 40 },
      { id: 'tahini-cup', name: 'علبة طحينة', price: 15 },
    ],
  },
  {
    id: 'meat-fatta',
    name: 'فتة لحم موزة بالخل والثوم',
    category: 'tagines',
    price: 295,
    description:
      'أرز أبيض مصري مع خبز محمص بالسمن البلدي، صلصة طماطم بالخل والثوم، وقطع لحم موزة ذائبة.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    badges: ['new'],
    prepTime: '22 دقيقة',
    calories: '790 سعرة',
    allergens: ['جلوتين', 'ألبان (سمن بلدي)'],
    sizes: [
      { id: 'regular', label: 'فردي', priceDelta: 0 },
      { id: 'family', label: 'صينية عائلية (3 أفراد)', priceDelta: 480 },
    ],
    addons: [
      { id: 'extra-sauce', name: 'صلصة خل وثوم إضافية', price: 20 },
      { id: 'extra-bread', name: 'عيش محمص بالسمن', price: 20 },
      { id: 'orzo-soup', name: 'شوربة لسان عصفور', price: 35 },
    ],
  },
  {
    id: 'okra-tagine',
    name: 'طاجن بامية باللحم الضاني',
    category: 'tagines',
    price: 265,
    description:
      'بامية مطهوة في الفخار بالفرن مع قطع اللحم الضاني وصلصة الطماطم الطازجة والكزبرة والثوم.',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
    badges: [],
    prepTime: '25 دقيقة',
    calories: '650 سعرة',
    allergens: [],
    sizes: [
      { id: 'regular', label: 'طاجن فردي', priceDelta: 0 },
      { id: 'large', label: 'طاجن عائلي', priceDelta: 190 },
    ],
    addons: [
      { id: 'vermicelli-rice', name: 'طبق أرز بالشعرية', price: 40 },
      { id: 'baladi-salad', name: 'سلطة بلدي', price: 25 },
    ],
  },
  {
    id: 'shawarma-wrap',
    name: 'ساندوتش شاورما لحم سوري',
    category: 'sandwiches',
    price: 105,
    description:
      'شرائح لحم مشوية بتتبيلة الشاورما الأصلية داخل خبز صاج محمص مع الطحينة والبقدونس والمخلل.',
    image:
      'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80',
    badges: ['new'],
    prepTime: '12 دقيقة',
    calories: '480 سعرة',
    allergens: ['جلوتين', 'سمسم (طحينة)'],
    sizes: [
      { id: 'regular', label: 'عادي', priceDelta: 0 },
      { id: 'arabic-box', label: 'بوكس عربي مقطع + بطاطس', priceDelta: 55 },
    ],
    addons: [
      { id: 'double-meat', name: 'دبل لحم', price: 45 },
      { id: 'fries-inside', name: 'بطاطس داخل الساندوتش', price: 15 },
      { id: 'garlic-dip', name: 'علبة ثومية', price: 15 },
    ],
  },
  {
    id: 'hummus-plate',
    name: 'حمص بالطحينة وزيت الزيتون',
    category: 'appetizers',
    price: 65,
    description:
      'حمص ناعم كريمي بالطحينة والليمون مزين بزيت الزيتون البكر والسماق ويقدم مع خبز ساخن.',
    image:
      'https://images.unsplash.com/photo-1577906096429-f73c2c312435?auto=format&fit=crop&w=800&q=80',
    badges: ['popular'],
    prepTime: '8 دقائق',
    calories: '310 سعرة',
    allergens: ['سمسم (طحينة)'],
    addons: [
      { id: 'extra-bread-app', name: 'عيش لبناني إضافي', price: 15 },
      { id: 'pine-nuts', name: 'إضافة مكسرات محمصة', price: 35 },
    ],
  },
  {
    id: 'fattoush-salad',
    name: 'سلطة فتوش بدبس الرمان',
    category: 'appetizers',
    price: 75,
    description:
      'خضروات طازجة مقطعة مع خبز مقرمش وسماق وصلصة دبس الرمان الحامضة المنعشة.',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    badges: [],
    prepTime: '10 دقائق',
    calories: '240 سعرة',
    allergens: ['جلوتين (خبز محمص)'],
    addons: [
      { id: 'feta-cheese', name: 'إضافة جبنة فيتا', price: 25 },
      { id: 'pomegranate-sauce', name: 'دبس رمان إضافي', price: 15 },
    ],
  },
  {
    id: 'mint-lemon',
    name: 'عصير ليمون بالنعناع الطازج',
    category: 'drinks',
    price: 45,
    originalPrice: 55,
    isOffer: true,
    description:
      'ليمون طبيعي معصور طازجاً ومخفوق مع أوراق النعناع الأخضر والثلج المجروش.',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    badges: ['offer', 'popular'],
    prepTime: '5 دقائق',
    calories: '110 سعرة',
    allergens: [],
    sizes: [
      { id: 'medium', label: 'وسط', priceDelta: 0 },
      { id: 'large', label: 'لارج', priceDelta: 15 },
      { id: 'pitcher', label: 'إبريق عائلي', priceDelta: 75 },
    ],
    addons: [{ id: 'honey-sweet', name: 'تحلية بعسل النحل', price: 15 }],
  },
  {
    id: 'fresh-mango',
    name: 'عصير مانجو طبيعي 100%',
    category: 'drinks',
    price: 60,
    description:
      'مانجو عويس طبيعية معصورة بدون إضافات صناعية، تقدم باردة ومنعشة.',
    image:
      'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    badges: ['popular'],
    prepTime: '5 دقائق',
    calories: '160 سعرة',
    allergens: [],
    sizes: [
      { id: 'medium', label: 'وسط', priceDelta: 0 },
      { id: 'large', label: 'لارج', priceDelta: 20 },
    ],
    addons: [{ id: 'mango-pieces', name: 'قطع مانجو إضافية', price: 15 }],
  },
  {
    id: 'iced-hibiscus',
    name: 'كركديه مثلج بالنعناع',
    category: 'drinks',
    price: 40,
    description:
      'مشروب كركديه أسواني بارد ومنعش مع لمسة نعناع وثلج مجروش.',
    image:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
    badges: ['new'],
    prepTime: '4 دقائق',
    calories: '90 سعرة',
    allergens: [],
    sizes: [
      { id: 'medium', label: 'وسط', priceDelta: 0 },
      { id: 'large', label: 'لارج', priceDelta: 15 },
    ],
    addons: [{ id: 'mint-extra', name: 'نعناع طازج إضافي', price: 5 }],
  },
  {
    id: 'turkish-coffee',
    name: 'قهوة تركي بالهيل',
    category: 'drinks',
    price: 35,
    description:
      'قهوة تركي محمصة على أصولها مع لمسة حبهان (هيل) تقدم ساخنة مع قطعة شوكولاتة.',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    badges: [],
    prepTime: '6 دقائق',
    calories: '45 سعرة',
    allergens: [],
    sizes: [
      { id: 'single', label: 'فنجان', priceDelta: 0 },
      { id: 'double', label: 'دبل', priceDelta: 20 },
    ],
    addons: [{ id: 'extra-cardamom', name: 'هيل زيادة', price: 5 }],
  },
  {
    id: 'strawberry-smoothie',
    name: 'سموذي فراولة بالزبادي',
    category: 'drinks',
    price: 65,
    description:
      'فراولة طازجة مخفوقة مع زبادي كريمي وعسل نحل طبيعي.',
    image:
      'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    badges: ['new'],
    prepTime: '6 دقائق',
    calories: '210 سعرة',
    allergens: ['ألبان (زبادي)'],
    sizes: [
      { id: 'medium', label: 'وسط', priceDelta: 0 },
      { id: 'large', label: 'لارج', priceDelta: 20 },
    ],
    addons: [{ id: 'whipped-cream', name: 'كريمة مخفوقة', price: 15 }],
  },
  {
    id: 'kunafa-cream',
    name: 'كنافة بالقشطة والمكسرات',
    category: 'desserts',
    price: 95,
    description:
      'كنافة ذهبية مقرمشة محشوة قشطة طازجة ومغطاة بالشربات الخفيف والفستق الحلبي.',
    image:
      'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    badges: ['new'],
    prepTime: '10 دقائق',
    calories: '460 سعرة',
    allergens: ['ألبان', 'جلوتين', 'مكسرات (فستق)'],
    sizes: [
      { id: 'piece', label: 'قطعة فردية', priceDelta: 0 },
      { id: 'box', label: 'بوكس نصف كيلو', priceDelta: 145 },
    ],
    addons: [
      { id: 'extra-pistachio', name: 'فستق إضافي', price: 25 },
      { id: 'ice-cream-scoop', name: 'بولة آيس كريم فانيليا', price: 30 },
    ],
  },
];

const PARTY_PACKAGES = [
  {
    id: 'birthday-pack',
    name: 'باقة أعياد الميلاد والتجمعات',
    discountPercent: 15,
    pricePerPerson: 240,
    minGuests: 8,
    description:
      'تشكيلة مشويات + مقبلات + مشروب لكل فرد + تزيين مجاني للطاولة.',
  },
  {
    id: 'family-feast',
    name: 'باقة العزومة العائلية الكبرى',
    discountPercent: 20,
    pricePerPerson: 280,
    minGuests: 6,
    description:
      'مشويات سُفرة المشكلة + طواجن + سلطات + حلويات شرقية + مشروبات.',
  },
  {
    id: 'corporate-lunch',
    name: 'باقة غداء الشركات والاجتماعات',
    discountPercent: 12,
    pricePerPerson: 210,
    minGuests: 10,
    description:
      'وجبات فردية متكاملة (شيش طاووق أو شاورما) مع بطاطس ومشروب لكل فرد.',
  },
];

// إضافة أطباق آسيوية وأوروبية وتصنيف المطبخ لجميع الأصناف
const ASIAN_AND_EUROPEAN_ITEMS = [
  {
    id: 'chicken-teriyaki-noodles',
    name: 'نودلز دجاج ترياكي',
    category: 'grills',
    cuisine: 'asian',
    price: 195,
    isOffer: true,
    originalPrice: 230,
    description:
      'نودلز مقلية مع شرائح دجاج مشوية بصوص الترياكي الياباني، خضروات طازجة، وبذور السمسم المحمصة.',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    badges: ['popular', 'new'],
    prepTime: '18 دقيقة',
    calories: '590 سعرة',
    allergens: ['صويا', 'سمسم', 'جلوتين'],
    sizes: [
      { id: 'regular', label: 'عادي', priceDelta: 0 },
      { id: 'large', label: 'كبير', priceDelta: 55 },
    ],
    addons: [
      { id: 'extra-chicken', name: 'دجاج ترياكي إضافي', price: 50 },
      { id: 'spring-rolls', name: '2 سبرنج رولز خضار', price: 40 },
    ],
  },
  {
    id: 'sweet-sour-chicken',
    name: 'دجاج سويت آند ساور مع أرز مقلي',
    category: 'tagines',
    cuisine: 'asian',
    price: 210,
    description:
      'قطع دجاج مقرمشة مغلفة بصوص الأناناس الحلو والحامض مع فلفل ألوان وأرز مقلي على الطريقة الصينية.',
    image:
      'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    badges: ['new'],
    prepTime: '20 دقيقة',
    calories: '680 سعرة',
    allergens: ['صويا', 'جلوتين'],
    sizes: [
      { id: 'regular', label: 'فردي', priceDelta: 0 },
      { id: 'double', label: 'مزدوج', priceDelta: 120 },
    ],
    addons: [
      { id: 'sweet-chili', name: 'صوص سويت تشيلي', price: 20 },
    ],
  },
  {
    id: 'sushi-california-roll',
    name: 'كاليفورنيا سوشي رول (8 قطع)',
    category: 'appetizers',
    cuisine: 'asian',
    price: 240,
    description:
      'رول سوشي طازج محشو بالكابوريا، الأفوكادو، والخيار مع الكافيار البرتقالي وصوص الصويا والوسابي.',
    image:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    badges: ['popular'],
    prepTime: '15 دقيقة',
    calories: '410 سعرة',
    allergens: ['مأكولات بحرية', 'صويا', 'سمسم'],
    sizes: [
      { id: '8pcs', label: '8 قطع', priceDelta: 0 },
      { id: '16pcs', label: '16 قطعة', priceDelta: 210 },
    ],
    addons: [
      { id: 'spicy-mayo', name: 'سبايسي مايونيز', price: 20 },
    ],
  },
  {
    id: 'fettuccine-alfredo',
    name: 'فيتوتشيني ألفريدو بالدجاج والمشروم',
    category: 'tagines',
    cuisine: 'european',
    price: 215,
    description:
      'مكرونة فيتوتشيني إيطالية مطهوة في صوص الكريمة الغني بجبن البارميزان مع صدور الدجاج المشوية والمشروم.',
    image:
      'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80',
    badges: ['popular'],
    prepTime: '18 دقيقة',
    calories: '740 سعرة',
    allergens: ['ألبان', 'جلوتين'],
    sizes: [
      { id: 'regular', label: 'عادي', priceDelta: 0 },
      { id: 'large', label: 'كبير', priceDelta: 65 },
    ],
    addons: [
      { id: 'extra-parmesan', name: 'جبن بارميزان إضافي', price: 30 },
      { id: 'garlic-bread', name: 'خبز بالثوم (3 قطع)', price: 35 },
    ],
  },
  {
    id: 'margherita-pizza',
    name: 'بيتزا مارجريتا نابوليتانا',
    category: 'sandwiches',
    cuisine: 'european',
    price: 185,
    isOffer: true,
    originalPrice: 220,
    description:
      'عجينة إيطالية رقيقة مخبوزة في الفرن مع صوص الطماطم الإيطالي، جبن الموتزاريلا الطازج، وأوراق الريحان.',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    badges: ['offer', 'popular'],
    prepTime: '15 دقيقة',
    calories: '650 سعرة',
    allergens: ['جلوتين', 'ألبان'],
    sizes: [
      { id: 'medium', label: 'وسط (28 سم)', priceDelta: 0 },
      { id: 'large', label: 'كبير (34 سم)', priceDelta: 60 },
    ],
    addons: [
      { id: 'extra-mozzarella', name: 'موتزاريلا إضافية', price: 35 },
      { id: 'pepperoni', name: 'إضافة بيبروني', price: 50 },
    ],
  },
  {
    id: 'ribeye-steak',
    name: 'ستيك ريب آي مشوي بصوص الفلفل',
    category: 'grills',
    cuisine: 'european',
    price: 420,
    description:
      'قطعة لحم ريب آي فاخرة مشوية حسب اختيارك، تقدم مع بطاطس مهروسة بالزبدة وخضار سوتيه وصوص الفلفل الأسود.',
    image:
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80',
    badges: ['new'],
    prepTime: '25 دقيقة',
    calories: '790 سعرة',
    allergens: ['ألبان'],
    sizes: [
      { id: '250g', label: '250 جرام', priceDelta: 0 },
      { id: '350g', label: '350 جرام', priceDelta: 120 },
    ],
    addons: [
      { id: 'mushroom-sauce', name: 'صوص مشروم إضافي', price: 35 },
    ],
  },
  {
    id: 'tiramisu-classic',
    name: 'تيراميسو إيطالي كلاسيك',
    category: 'desserts',
    cuisine: 'european',
    price: 115,
    description:
      'طبقات بسكويت السافوياردي المنقوع بالإسبريسو مع كريمة الماسكاربوني الناعمة ورشة الكاكاو الفاخر.',
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    badges: ['popular'],
    prepTime: '5 دقائق',
    calories: '380 سعرة',
    allergens: ['ألبان', 'بيض', 'جلوتين'],
    sizes: [{ id: 'single', label: 'قطعة', priceDelta: 0 }],
    addons: [],
  },
];

MENU_ITEMS.forEach((item) => {
  if (!item.cuisine) item.cuisine = 'oriental';
});
MENU_ITEMS.push(...ASIAN_AND_EUROPEAN_ITEMS);
