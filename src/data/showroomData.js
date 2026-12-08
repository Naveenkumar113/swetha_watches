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
  alt: 'Close-up of golden and steel watch movement gears at Swetha Watches',
};

export const STAGE_WATCHES = [
  {
    id: 'classic-wristwatch',
    stepLabel: '1 / 4',
    title: 'Classic Wristwatch',
    subtitle: 'Brown Dial · Steel & Bronze Link Band',
    occasionTag: 'Wedding & Gift Favorite',
    description:
      'A classic timepiece with a warm brown dial and sturdy metal bracelet—popular with families in Thirukattupalli for weddings, anniversaries, and special gifts.',
    counterNote: 'Complimentary bracelet sizing at our Thirukattupalli Bus Stand counter.',
    image: '/images/watch-omega-seamaster-1957-chronometer-wallpaper-preview.jpg',
    filename: 'watch-omega-seamaster-1957-chronometer-wallpaper-preview.jpg',
    alt: 'Classic wristwatch with brown dial and steel bracelet at Swetha Watches Thirukattupalli',
  },
  {
    id: 'everyday-steel-watch',
    stepLabel: '2 / 4',
    title: 'Everyday Steel Watch',
    subtitle: 'Grey Dial · Gold-Tone Numbers & Steel Band',
    occasionTag: 'Daily Office & Travel',
    description:
      'Easy to read at a glance from morning travel through busy workdays, featuring bold gold-tone numbers and a comfortable stainless steel strap.',
    counterNote: 'Backed by quick original battery changes and strap link adjustments.',
    image: '/images/pexels-photo-190819.avif',
    filename: 'pexels-photo-190819.avif',
    alt: 'Everyday stainless steel watch with grey dial and gold-tone hour numbers',
  },
  {
    id: 'sports-chronograph',
    stepLabel: '3 / 4',
    title: 'Sports Chronograph',
    subtitle: 'Gold-Tone Square Case · Burgundy Leather Strap',
    occasionTag: 'Smart Casual Wear',
    description:
      'Distinct square gold-tone watch with crisp black numbers on a cream dial and a soft burgundy leather strap that sits comfortably on the wrist.',
    counterNote: 'Fresh leather straps and pin replacements fitted while you wait.',
    image: '/images/30224c37-bc6e-454e-b551-aa1796bd1161.png',
    filename: '30224c37-bc6e-454e-b551-aa1796bd1161.png',
    alt: 'Gold-tone square wristwatch with cream dial and burgundy leather strap',
  },
  {
    id: 'dress-watch',
    stepLabel: '4 / 4',
    title: 'Dress Watch',
    subtitle: 'Cream Dial · Roman Numerals & Tan Suede Strap',
    occasionTag: 'Formal & Festive Wear',
    description:
      'Clean cream dial with classic Roman numerals, a small seconds hand, and a soft tan strap crafted for traditional functions and formal outfits.',
    counterNote: 'Watch glass replacement, cleaning, and regular servicing available in-store.',
    image: '/images/c4d4b992-cff6-466c-8a4a-7be75c5f3593.png',
    filename: 'c4d4b992-cff6-466c-8a4a-7be75c5f3593.png',
    alt: 'Dress watch with cream Roman numeral dial and tan suede strap',
  },
];

export const WATCH_CARE_ITEMS = [
  {
    code: '01',
    title: 'Battery Change',
    detail:
      'Original silver-oxide and lithium watch batteries fitted cleanly while you wait, along with dust cleaning and back-seal checks.',
  },
  {
    code: '02',
    title: 'Strap & Link Adjustment',
    detail:
      'Metal chain link sizing, pin and clasp repair, and fresh leather, mesh, or stainless steel straps fitted neatly to your wrist.',
  },
  {
    code: '03',
    title: 'Watch Servicing',
    detail:
      'Careful repair for stopped watches, moisture fogging, crown and stem issues, broken watch glass, and quartz or mechanical servicing.',
  },
];

export function getWhatsAppUrl(topic = 'Swetha Watches Enquiry') {
  const message = `Hello Swetha Watches (Thirukattupalli Bus Stand), I would like to enquire about ${topic}.`;
  return `${SHOWROOM_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}
