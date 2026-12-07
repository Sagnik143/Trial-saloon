export const SALON_INFO = {
  name: 'ID Hair and Beauty',
  formerName: 'IB Hair',
  wordmarkPrimary: 'id.',
  wordmarkSecondary: 'HAIR & BEAUTY',
  tagline: 'Identity in Every Detail',
  industry: 'Hairdresser & Beauty Salon',
  address: {
    street: '7 Railway Ave',
    suburb: 'Railway Estate',
    state: 'QLD',
    postcode: '4810',
    country: 'Australia',
    city: 'Townsville',
    region: 'Townsville, Queensland',
    full: '7 Railway Ave, Railway Estate QLD 4810, Australia',
    short: '7 Railway Ave, Railway Estate',
  },
  phone: {
    display: '+61 7 4771 4442',
    href: 'tel:+61747714442',
  },
  rating: {
    score: '5.0',
    scale: '5',
    reviewCount: 157,
    source: 'Google reviews',
  },
  hours: {
    confirmedNote: 'Opens Wednesday at 9:00 AM',
    wednesdayOpen: '9:00 AM',
    enquiryNote: 'Please call or send an appointment enquiry for current weekly availability.',
  },
  whatsapp: {
    // Configurable international number (without + or spaces) once confirmed for production activation
    configuredNumber: '',
    isActive: false,
    defaultMessage:
      'Hello ID Hair and Beauty, I would like to enquire about an appointment.',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    id: 'balayage',
    number: '01',
    name: 'Balayage',
    subtitle: 'Sun-lit dimension & seamless grow-out',
    description:
      'Hand-painted placement tailored to your natural base, movement and skin tone—creating lived-in luminosity that softens gracefully between salon visits.',
    image: '/images/service-balayage.webp',
    imageAlt: 'Dimensional honey-blonde balayage waves in warm natural light',
    focus: 'Custom hand-painted placement',
  },
  {
    id: 'hair-colouring',
    number: '02',
    name: 'Hair colouring',
    subtitle: 'Depth, clarity & tonal balance',
    description:
      'Bespoke colour work from rich brunettes and refined coppers to tailored blondes, formulated to preserve hair integrity, lustre and natural movement.',
    image: '/images/service-colour.webp',
    imageAlt: 'Glossy espresso and warm chestnut dimensional hair colouring',
    focus: 'Tailored tonal formulation',
  },
  {
    id: 'curly-hair',
    number: '03',
    name: 'Curly hair',
    subtitle: 'Shape, hydration & natural texture',
    description:
      'Dedicated cutting and styling that honours your natural curl pattern—supporting bounce, definition and effortless day-to-day wear in Queensland warmth.',
    image: '/images/service-curly.webp',
    imageAlt: 'Defined hydrated natural curls lit by soft afternoon sunlight',
    focus: 'Curl-conscious shaping & care',
  },
  {
    id: 'blow-dry',
    number: '04',
    name: 'Blow dry',
    subtitle: 'Polished volume & lasting movement',
    description:
      'Smooth, weightless styling finished with considered brush work for soft shine, natural lift and quiet polish that carries from morning to evening.',
    image: '/images/service-blowdry.webp',
    imageAlt: 'Effortless polished salon blowout with soft natural volume',
    focus: 'Soft finish & natural movement',
  },
  {
    id: 'bridal-hair',
    number: '05',
    name: 'Bridal hair',
    subtitle: 'Timeless silhouettes for your day',
    description:
      'Modern, enduring bridal styling designed around your neckline, veil and personal sensibility—composed to feel unmistakably like you in every photograph.',
    image: '/images/service-bridal.webp',
    imageAlt: 'Sculptural modern bridal updo with soft organic tendrils',
    focus: 'Bespoke occasion styling',
  },
  {
    id: 'body-waxing',
    number: '06',
    name: 'Body waxing',
    subtitle: 'Calm, attentive beauty care',
    description:
      'Gentle, unhurried waxing treatments delivered with genuine care for skin comfort, cleanliness and quiet privacy inside our Railway Estate studio.',
    image: '/images/service-waxing.webp',
    imageAlt: 'Calm minimalist beauty ritual with warm travertine and soft linen',
    focus: 'Comfort-focused skin care',
  },
];

export const INSPIRATION_GALLERY = [
  {
    id: 'dimensional-colour',
    title: 'Dimensional hair colouring',
    caption: 'Rich tonal reflection & natural shine',
    image: '/images/gallery-colour.webp',
    alt: 'Editorial portrait showcasing glossy dimensional brunette hair colouring',
    aspect: 'tall',
  },
  {
    id: 'natural-balayage',
    title: 'Natural balayage',
    caption: 'Warm, blended ribbons of light',
    image: '/images/gallery-balayage.webp',
    alt: 'Editorial styling inspiration showing seamless natural balayage waves',
    aspect: 'landscape',
  },
  {
    id: 'curly-texture',
    title: 'Curly hair',
    caption: 'Weightless definition & bounce',
    image: '/images/gallery-curly.webp',
    alt: 'Editorial portrait celebrating natural curly hair texture',
    aspect: 'square',
  },
  {
    id: 'bridal-styling',
    title: 'Bridal styling',
    caption: 'Soft structure, modern restraint',
    image: '/images/gallery-bridal.webp',
    alt: 'Editorial bridal hair inspiration with an understated low chignon',
    aspect: 'tall',
  },
  {
    id: 'polished-blowouts',
    title: 'Polished blowouts',
    caption: 'Effortless volume & movement',
    image: '/images/gallery-blowout.webp',
    alt: 'Editorial styling inspiration of a luminous polished blow dry',
    aspect: 'square',
  },
  {
    id: 'hair-detail',
    title: 'Hair texture and detail',
    caption: 'Softness caught in natural light',
    image: '/images/gallery-texture.webp',
    alt: 'Close-up editorial study of healthy sunlit hair texture',
    aspect: 'landscape',
  },
];
