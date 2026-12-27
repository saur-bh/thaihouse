export type Lang = 'de' | 'en' | 'th' | 'cs';

export interface MassageOption {
  minutes: 30 | 60 | 90;
  priceEur: number;
}

export interface MassageService {
  id:
    | 'thaimassage'
    | 'thai-oil'
    | 'oil'
    | 'sport'
    | 'neck-back'
    | 'face-head';
  options: MassageOption[];
}

export interface TechniqueItem {
  id: 'acupressure' | 'aroma-oil' | 'neck-head';
  image: string;
}

export interface StudioGalleryItem {
  id: 'lotus-room' | 'reception' | 'quiet-corner' | 'candles' | 'personal-care' | 'pet-friendly';
  kind: 'photo' | 'atmosphere' | 'pet';
  image?: string;
  imageClassName?: string;
}

export interface ShopProduct {
  id: 'candle-lemongrass' | 'oil-jasmine' | 'soap-herbal' | 'jewelry-thai';
  priceEur: number;
  iconKey: 'flame' | 'droplets' | 'leaf' | 'sparkles';
  swatchClass: string;
  image: string;
}

export const STUDIO_CONTACT = {
  brand: 'Thaihausmassage',
  street: 'Bürgerstraße 33',
  city: '01127 Dresden',
  district: 'Dresden-Pieschen',
  phoneDisplay: '0351 / 27806674',
  phoneHref: 'tel:+4935127806674',
  whatsappDisplay: '0176 / 46195584',
  whatsappNumber: '4917646195584',
  instagramHandle: '@thaihausmassage.dresden',
  instagramUrl: 'https://instagram.com',
  mapsUrl: 'https://maps.google.com/?q=B%C3%BCrgerstra%C3%9Fe+33,+01127+Dresden',
  googleCalendarUrl: 'https://calendar.google.com',
};

export const HERO_IMAGE = '/images/hero_thaihaus_authentic_1798194871660.jpg';

export const TECHNIQUES: TechniqueItem[] = [
  {
    id: 'acupressure',
    image: '/images/technique_hands_thaimassage_1798195824168.jpg',
  },
  {
    id: 'aroma-oil',
    image: '/images/technique_hands_oil_massage_1798195826707.jpg',
  },
  {
    id: 'neck-head',
    image: '/images/technique_hands_neck_head_1798195955384.jpg',
  },
];

export const MASSAGE_SERVICES: MassageService[] = [
  {
    id: 'thaimassage',
    options: [
      { minutes: 60, priceEur: 59 },
      { minutes: 90, priceEur: 79 },
    ],
  },
  {
    id: 'thai-oil',
    options: [
      { minutes: 60, priceEur: 55 },
      { minutes: 90, priceEur: 75 },
    ],
  },
  {
    id: 'oil',
    options: [
      { minutes: 60, priceEur: 55 },
      { minutes: 90, priceEur: 75 },
    ],
  },
  {
    id: 'sport',
    options: [
      { minutes: 60, priceEur: 59 },
      { minutes: 90, priceEur: 79 },
    ],
  },
  {
    id: 'neck-back',
    options: [
      { minutes: 30, priceEur: 35 },
      { minutes: 60, priceEur: 55 },
    ],
  },
  {
    id: 'face-head',
    options: [{ minutes: 30, priceEur: 35 }],
  },
];

export const COUPLE_VOUCHER_OPTIONS: Array<{
  id: 'couple-neck-30' | 'couple-oil-60' | 'couple-oil-90';
  minutes: 30 | 60 | 90;
  priceEur: number;
}> = [
  { id: 'couple-neck-30', minutes: 30, priceEur: 70 },
  { id: 'couple-oil-60', minutes: 60, priceEur: 110 },
  { id: 'couple-oil-90', minutes: 90, priceEur: 150 },
];

export const STUDIO_GALLERY: StudioGalleryItem[] = [
  {
    id: 'reception',
    kind: 'photo',
    image: '/images/studio_real_doorway_arch_1798194923550.jpg',
    imageClassName: 'object-cover object-center',
  },
  {
    id: 'lotus-room',
    kind: 'photo',
    image: '/images/studio_real_treatment_room_1798194905158.jpg',
    imageClassName: 'object-cover object-center',
  },
  {
    id: 'quiet-corner',
    kind: 'photo',
    image: '/images/studio_real_quiet_corner_1798194905105.jpg',
    imageClassName: 'object-cover object-center',
  },
  {
    id: 'candles',
    kind: 'atmosphere',
  },
  {
    id: 'personal-care',
    kind: 'atmosphere',
  },
  {
    id: 'pet-friendly',
    kind: 'pet',
  },
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'candle-lemongrass',
    priceEur: 18,
    iconKey: 'flame',
    swatchClass: 'bg-gradient-to-br from-[#F6E6BC] via-[#EFE7D2] to-[#D8DFCA]',
    image: '/images/shop_candles_lemongrass_1798197151229.jpg',
  },
  {
    id: 'oil-jasmine',
    priceEur: 22,
    iconKey: 'droplets',
    swatchClass: 'bg-gradient-to-br from-[#E7D8B1] via-[#FAF8F4] to-[#C9D3B8]',
    image: '/images/shop_oils_jasmine_1798197142294.jpg',
  },
  {
    id: 'soap-herbal',
    priceEur: 8,
    iconKey: 'leaf',
    swatchClass: 'bg-gradient-to-br from-[#D8DFCA] via-[#E9ECE2] to-[#E6D5A8]',
    image: '/images/shop_soap_herbal_1798197138440.jpg',
  },
  {
    id: 'jewelry-thai',
    priceEur: 0,
    iconKey: 'sparkles',
    swatchClass: 'bg-gradient-to-br from-[#F6E6BC] via-[#DCE2CE] to-[#E7D8B1]',
    image: '/images/shop_jewelry_thai_1798197142363.jpg',
  },
];

export const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '12:30',
  '14:00',
  '15:30',
  '16:30',
  '17:30',
];

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleCalendarUrl(params: {
  title: string;
  date: string;
  time: string;
  durationMinutes: number;
  details: string;
  calendarId?: string;
  timezone?: string;
}): string {
  const [year, month, day] = params.date.split('-').map(Number);
  const [hour, minute] = params.time.split(':').map(Number);
  if (!year || !month || !day || Number.isNaN(hour) || Number.isNaN(minute)) {
    return STUDIO_CONTACT.googleCalendarUrl;
  }
  const start = new Date(year, month - 1, day, hour, minute);
  const end = new Date(start.getTime() + params.durationMinutes * 60 * 1000);
  const fmt = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
      d.getDate()
    ).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(
      d.getMinutes()
    ).padStart(2, '0')}00`;

  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set('text', params.title);
  url.searchParams.set('dates', `${fmt(start)}/${fmt(end)}`);
  url.searchParams.set('details', params.details);
  url.searchParams.set(
    'location',
    `${STUDIO_CONTACT.street}, ${STUDIO_CONTACT.city}`
  );
  if (params.timezone) {
    url.searchParams.set('ctz', params.timezone);
  }
  if (params.calendarId && params.calendarId.includes('@')) {
    url.searchParams.set('add', params.calendarId);
  }
  return url.toString();
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function buildBookingIcsContent(params: {
  uid: string;
  title: string;
  date: string;
  time: string;
  durationMinutes: number;
  details: string;
  calendarId?: string;
}): string {
  const [year, month, day] = params.date.split('-').map(Number);
  const [hour, minute] = params.time.split(':').map(Number);
  const fmt = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
      d.getDate()
    ).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(
      d.getMinutes()
    ).padStart(2, '0')}00`;
  const start = new Date(year || 2026, (month || 1) - 1, day || 1, hour || 10, minute || 0);
  const end = new Date(start.getTime() + params.durationMinutes * 60 * 1000);
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
  const safeCalId =
    params.calendarId && /^[a-zA-Z0-9._%+\-@]+$/.test(params.calendarId) && params.calendarId.includes('@')
      ? params.calendarId
      : '';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Thaihausmassage Dresden//Booking//DE',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${escapeIcsText(params.uid)}@thaihausmassage-dresden.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${escapeIcsText(params.title)}`,
    `DESCRIPTION:${escapeIcsText(params.details)}`,
    `LOCATION:${escapeIcsText(`${STUDIO_CONTACT.street}, ${STUDIO_CONTACT.city}`)}`,
  ];
  if (safeCalId) {
    lines.push(`ATTENDEE;CN=Thaihausmassage Dresden;RSVP=TRUE:mailto:${safeCalId}`);
  }
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return `${lines.join('\r\n')}\r\n`;
}
