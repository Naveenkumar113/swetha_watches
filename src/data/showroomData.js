export const SHOWROOM_INFO = {
  brandName: 'Swetha Watches',
  tamilName: 'ஸ்வேதா வாட்சஸ்',
  tamilLocationTag: 'ஸ்வேதா வாட்சஸ் - திருக்காட்டுப்பள்ளி',
  phoneDisplay: '+91 98657 15804',
  phoneRaw: '9865715804',
  telHref: 'tel:+919865715804',
  whatsappBase: 'https://wa.me/919865715804',
  landmark: 'Thirukattupalli Bus Stand',
  town: 'Thirukattupalli',
  district: 'Thanjavur District',
  state: 'Tamil Nadu',
  fullAddress:
    'Swetha Watches, Thirukattupalli Bus Stand, Thirukattupalli, Thanjavur District, Tamil Nadu',
  hours: 'Open Daily · 9:30 AM – 9:00 PM',
  areaServed: ['Thirukattupalli', 'Thanjavur', 'Budalur', 'Trichy'],
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Swetha+Watches+Thirukattupalli+Bus+Stand+Thirukattupalli+Thanjavur+Tamil+Nadu',
};

export const HERO_MECHANICAL_BACKDROP = {
  image: '/images/360_F_1480704570_AKdBcqgjW4ifbMJJRpj6OxlgYIhhLezV.jpg',
  alt: 'Intricate golden and steel mechanical watch gears inside a precision timepiece movement',
};

export const STAGE_WATCHES = [
  {
    id: 'heritage-chronograph',
    stepNumber: '01',
    title: 'Heritage Chronograph',
    specLabel: 'Chronometer Dial · Tachymeter & Steel Link',
    craftBadge: 'Mechanical & Collector Style',
    description:
      'Chocolate-brown three-register chronograph paired with a brushed steel and warm bronze bracelet. Chosen for milestone gifting, wedding occasions, and collectors across Thanjavur District.',
    counterNote: 'Complimentary bracelet link sizing at our Thirukattupalli Bus Stand counter.',
    image: '/images/watch-omega-seamaster-1957-chronometer-wallpaper-preview.jpg',
    filename: 'watch-omega-seamaster-1957-chronometer-wallpaper-preview.jpg',
    alt: 'Heritage Chronograph wristwatch with chocolate brown dial, subdials, and steel two-tone bracelet',
  },
  {
    id: 'classic-steel-everyday',
    stepNumber: '02',
    title: 'Classic Steel Everyday',
    specLabel: 'Slate Charcoal Dial · Gold-Tone Indices',
    craftBadge: 'Daily Precision Wear',
    description:
      'Engineered for clear timekeeping from morning bus commutes through busy workdays, combining bold gold-tone numerals against a slate dial and multi-link stainless bracelet.',
    counterNote: 'Backed by same-day original silver-oxide battery swaps and clasp tuning.',
    image: '/images/pexels-photo-190819.avif',
    filename: 'pexels-photo-190819.avif',
    alt: 'Classic Steel Everyday wristwatch with slate grey dial, gold numerals, and stainless steel band',
  },
  {
    id: 'precision-sport-dial',
    stepNumber: '03',
    title: 'Precision Sport Dial',
    specLabel: 'Sculpted Gold-Tone Frame · Burgundy Strap',
    craftBadge: 'Tailored Case Architecture',
    description:
      'Architectural rectangular bezel housing crisp Arabic numerals and a supple stitched burgundy strap—fitting comfortably under formal cuffs or weekend casual attire.',
    counterNote: 'Leather strap replacements and spring-pin checks fitted cleanly while you wait.',
    image: '/images/30224c37-bc6e-454e-b551-aa1796bd1161.png',
    filename: '30224c37-bc6e-454e-b551-aa1796bd1161.png',
    alt: 'Sculpted gold-tone square wristwatch with cream Arabic dial and burgundy leather strap',
  },
  {
    id: 'timeless-roman-dress',
    stepNumber: '04',
    title: 'Timeless Roman Dress Watch',
    specLabel: 'Cream Dial · Small Seconds & Suede Strap',
    craftBadge: 'Formal & Heritage Elegance',
    description:
      'Warm cream face displaying traditional Roman numerals, a dedicated 60-second subdial at six o’clock, and a tactile tan suede strap tailored for classic occasions.',
    counterNote: 'Careful crystal cleaning, seal inspection, and precision movement care in-house.',
    image: '/images/c4d4b992-cff6-466c-8a4a-7be75c5f3593.png',
    filename: 'c4d4b992-cff6-466c-8a4a-7be75c5f3593.png',
    alt: 'Timeless Roman Dress Watch with warm cream dial, small seconds subdial, and tan suede strap',
  },
];

export const WATCH_CARE_ITEMS = [
  {
    code: '01',
    title: 'Original Battery Replacement',
    detail:
      'Genuine silver-oxide and lithium cells matched accurately to your calibre, installed with dust-free terminal cleaning and caseback gasket checks.',
  },
  {
    code: '02',
    title: 'Strap & Link Sizing',
    detail:
      'Scratch-free metal chain adjustment, clasp alignment, spring-bar replacement, and fresh leather, mesh, or stainless steel strap fitting.',
  },
  {
    code: '03',
    title: 'Mechanical & Quartz Servicing',
    detail:
      'Full inspection for stopped movements, moisture fogging, crown and stem repairs, watch crystal replacement, and timing calibration.',
  },
];

export function getWhatsAppUrl(topic = 'Swetha Watches Showroom Enquiry') {
  const message = `Hello Swetha Watches (Thirukattupalli Bus Stand), I would like to enquire about ${topic}.`;
  return `${SHOWROOM_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}
