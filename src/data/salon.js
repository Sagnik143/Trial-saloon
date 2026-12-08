export const SALON_INFO = {
  name: 'ID Hair and Beauty',
  formerName: 'IB Hair',
  wordmarkPrimary: 'ID',
  wordmarkSecondary: 'HAIR & BEAUTY',
  tagline: 'Identity in Motion',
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
    searchUrl:
      'https://www.google.com/maps/search/?api=1&query=ID+Hair+and+Beauty+7+Railway+Ave+Railway+Estate+QLD+4810',
  },
  hours: {
    confirmedNote: 'Opens Wednesday at 9:00 AM',
    wednesdayOpen: '9:00 AM',
    enquiryNote: 'Please call or send an enquiry to confirm weekly hours.',
  },
  whatsapp: {
    configuredNumber: '',
    isActive: false,
    defaultMessage:
      'Hello ID Hair and Beauty, I would like to enquire about an appointment.',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    id: 'balayage',
    number: '01',
    name: 'Balayage',
    subtitle: 'Hand-painted colour & soft grow-out',
    description:
      'Placed to suit your natural base, movement and skin tone for warm, low-maintenance dimension.',
    image: '/images/service-balayage.webp',
    imageAlt: 'Dimensional honey-blonde balayage waves in warm natural light',
    focus: 'Custom colour placement',
  },
  {
    id: 'hair-colouring',
    number: '02',
    name: 'Hair colouring',
    subtitle: 'Tone, depth & healthy shine',
    description:
      'From rich brunettes and coppers to clean blondes, mixed to protect hair condition and natural movement.',
    image: '/images/service-colour.webp',
    imageAlt: 'Glossy espresso and warm chestnut dimensional hair colouring',
    focus: 'Tailored formulation',
  },
  {
    id: 'curly-hair-styling',
    number: '03',
    name: 'Curly hair styling',
    subtitle: 'Shape, hydration & natural curl',
    description:
      'Cutting and styling worked around your natural curl pattern so hair holds shape easily in Townsville humidity.',
    image: '/images/service-curly.webp',
    imageAlt: 'Defined hydrated natural curls lit by soft afternoon sunlight',
    focus: 'Curl-conscious shaping',
  },
  {
    id: 'blow-dry',
    number: '04',
    name: 'Blow dry',
    subtitle: 'Smooth volume & lasting movement',
    description:
      'Finished with round-brush work for soft shine, natural lift and polish that carries through your day.',
    image: '/images/service-blowdry.webp',
    imageAlt: 'Effortless polished salon blowout with soft natural volume',
    focus: 'Soft finish & lift',
  },
  {
    id: 'bridal-hair',
    number: '05',
    name: 'Bridal hair',
    subtitle: 'Wedding & occasion styling',
    description:
      'Modern, enduring bridal hair tailored around your dress, veil and how you feel most like yourself.',
    image: '/images/service-bridal.webp',
    imageAlt: 'Sculptural modern bridal updo with soft organic tendrils',
    focus: 'Bespoke bridal styling',
  },
  {
    id: 'body-waxing',
    number: '06',
    name: 'Body waxing',
    subtitle: 'Calm, attentive beauty care',
    description:
      'Unhurried body waxing focused on skin comfort, hygiene and quiet privacy inside our Railway Estate studio.',
    image: '/images/service-waxing.webp',
    imageAlt: 'Calm minimalist beauty ritual with warm linen',
    focus: 'Comfort-focused care',
  },
];

export const INSPIRATION_GALLERY = [
  {
    id: 'dimensional-colour',
    title: 'Dimensional hair colouring',
    caption: 'Rich tonal depth & natural shine',
    image: '/images/gallery-colour.webp',
    alt: 'Editorial portrait showcasing glossy dimensional brunette hair colouring',
  },
  {
    id: 'natural-balayage',
    title: 'Natural balayage',
    caption: 'Warm, blended ribbons of light',
    image: '/images/gallery-balayage.webp',
    alt: 'Editorial styling inspiration showing seamless natural balayage waves',
  },
  {
    id: 'curly-texture',
    title: 'Curly hair styling',
    caption: 'Weightless definition & bounce',
    image: '/images/gallery-curly.webp',
    alt: 'Editorial portrait celebrating natural curly hair texture',
  },
  {
    id: 'polished-blowouts',
    title: 'Polished blowouts',
    caption: 'Effortless volume & movement',
    image: '/images/gallery-blowout.webp',
    alt: 'Editorial styling inspiration of a luminous polished blow dry',
  },
  {
    id: 'bridal-styling',
    title: 'Bridal styling',
    caption: 'Soft structure, modern restraint',
    image: '/images/gallery-bridal.webp',
    alt: 'Editorial bridal hair inspiration with an understated low chignon',
  },
  {
    id: 'hair-detail',
    title: 'Hair texture and detail',
    caption: 'Softness caught in natural light',
    image: '/images/gallery-texture.webp',
    alt: 'Close-up editorial study of healthy sunlit hair texture',
  },
];
