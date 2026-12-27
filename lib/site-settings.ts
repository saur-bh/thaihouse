import type { MassageService, ShopProduct } from './data';

export type CoupleVoucherId =
  | 'couple-neck-30'
  | 'couple-oil-60'
  | 'couple-oil-90';

export interface PriceOptionSetting {
  minutes: number;
  priceEur: number;
}

export interface StudioCalendarSettings {
  enabled: boolean;
  calendarId: string;
  appointmentScheduleUrl: string;
  embedUrl: string;
  showAvailabilityInModal: boolean;
  timezone: string;
}

export type BannerTone = 'offer' | 'notice' | 'holiday';

export interface StudioBannerSettings {
  enabled: boolean;
  tone: BannerTone;
  title: string;
  message: string;
  linkLabel: string;
  linkUrl: string;
  dismissible: boolean;
}

export interface StudioSettings {
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    whatsappNumber: string;
    whatsappEnabled: boolean;
    onlineBookingEnabled: boolean;
    onlineBookingUrl: string;
    instagramHandle: string;
    instagramUrl: string;
    mapsUrl: string;
  };
  calendar: StudioCalendarSettings;
  banner: StudioBannerSettings;
  pricing: {
    pricesConfirmed: boolean;
    massages: Record<MassageService['id'], PriceOptionSetting[]>;
    coupleVouchers: Record<CoupleVoucherId, PriceOptionSetting>;
    shopProducts: Record<ShopProduct['id'], number>;
  };
  updatedAt: string;
}

export const DEFAULT_STUDIO_SETTINGS: StudioSettings = {
  contact: {
    phoneDisplay: '0351 / 27806674',
    phoneHref: 'tel:+4935127806674',
    whatsappDisplay: '0176 / 46195584',
    whatsappNumber: '4917646195584',
    whatsappEnabled: false,
    onlineBookingEnabled: false,
    onlineBookingUrl: '',
    instagramHandle: '@thaihausmassage.dresden',
    instagramUrl: 'https://instagram.com',
    mapsUrl: 'https://maps.google.com/?q=B%C3%BCrgerstra%C3%9Fe+33,+01127+Dresden',
  },
  calendar: {
    enabled: true,
    calendarId: 'thaihausemassage33@gmail.com',
    appointmentScheduleUrl: '',
    embedUrl: '',
    showAvailabilityInModal: false,
    timezone: 'Europe/Berlin',
  },
  banner: {
    enabled: false,
    tone: 'offer',
    title: '',
    message: '',
    linkLabel: '',
    linkUrl: '',
    dismissible: true,
  },
  pricing: {
    pricesConfirmed: false,
    massages: {
      thaimassage: [
        { minutes: 60, priceEur: 59 },
        { minutes: 90, priceEur: 79 },
      ],
      'thai-oil': [
        { minutes: 60, priceEur: 55 },
        { minutes: 90, priceEur: 75 },
      ],
      oil: [
        { minutes: 60, priceEur: 55 },
        { minutes: 90, priceEur: 75 },
      ],
      sport: [
        { minutes: 60, priceEur: 59 },
        { minutes: 90, priceEur: 79 },
      ],
      'neck-back': [
        { minutes: 30, priceEur: 35 },
        { minutes: 60, priceEur: 55 },
      ],
      'face-head': [{ minutes: 30, priceEur: 35 }],
    },
    coupleVouchers: {
      'couple-neck-30': { minutes: 30, priceEur: 70 },
      'couple-oil-60': { minutes: 60, priceEur: 110 },
      'couple-oil-90': { minutes: 90, priceEur: 150 },
    },
    shopProducts: {
      'candle-lemongrass': 18,
      'oil-jasmine': 22,
      'soap-herbal': 8,
      'jewelry-thai': 0,
    },
  },
  updatedAt: '2026-12-25T00:00:00.000Z',
};

const MASSAGE_IDS: MassageService['id'][] = [
  'thaimassage',
  'thai-oil',
  'oil',
  'sport',
  'neck-back',
  'face-head',
];

const COUPLE_IDS: CoupleVoucherId[] = [
  'couple-neck-30',
  'couple-oil-60',
  'couple-oil-90',
];

const SHOP_IDS: ShopProduct['id'][] = [
  'candle-lemongrass',
  'oil-jasmine',
  'soap-herbal',
  'jewelry-thai',
];

export function sanitizeDigits(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const digits = value.replace(/[^\d]/g, '').slice(0, 20);
  return digits;
}

export function sanitizeText(value: unknown, fallback: string, maxLen = 160): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim().slice(0, maxLen);
  return trimmed;
}

export function sanitizeSafeUrl(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function sanitizeCalendarId(value: unknown): string {
  if (typeof value !== 'string') return '';
  const cleaned = value.trim().slice(0, 200).replace(/[^a-zA-Z0-9._%+\-@]/g, '');
  return cleaned.includes('@') ? cleaned : '';
}

export function sanitizeCalendarEmbedUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'calendar.google.com' &&
      parsed.pathname.startsWith('/calendar/embed')
    ) {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function sanitizeTimezone(value: unknown, fallback = 'Europe/Berlin'): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  try {
    Intl.DateTimeFormat(undefined, { timeZone: trimmed });
    return trimmed;
  } catch {
    return fallback;
  }
}

export function sanitizeBannerTone(value: unknown, fallback: BannerTone = 'offer'): BannerTone {
  if (value === 'offer' || value === 'notice' || value === 'holiday') {
    return value;
  }
  return fallback;
}

export function sanitizeBannerLinkUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim().slice(0, 300);
  if (!trimmed) return '';
  if (/^#[a-zA-Z0-9\-_]+$/.test(trimmed)) {
    return trimmed;
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  return sanitizeSafeUrl(trimmed, '');
}

export function sanitizePhoneHref(phoneDisplay: string, fallback: string): string {
  const cleaned = phoneDisplay.replace(/[^\d+]/g, '');
  if (!cleaned) return fallback;
  return `tel:${cleaned}`;
}

export function sanitizeNumber(
  value: unknown,
  fallback: number,
  min: number,
  max: number
): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.round(Math.min(max, Math.max(min, num)));
}

export function normalizeStudioSettings(input: unknown): StudioSettings {
  const d = DEFAULT_STUDIO_SETTINGS;
  const src = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const c = (src.contact && typeof src.contact === 'object'
    ? src.contact
    : {}) as Record<string, unknown>;
  const cal = (src.calendar && typeof src.calendar === 'object'
    ? src.calendar
    : {}) as Record<string, unknown>;
  const ban = (src.banner && typeof src.banner === 'object'
    ? src.banner
    : {}) as Record<string, unknown>;
  const p = (src.pricing && typeof src.pricing === 'object'
    ? src.pricing
    : {}) as Record<string, unknown>;

  const phoneDisplay = sanitizeText(c.phoneDisplay, d.contact.phoneDisplay, 40) || d.contact.phoneDisplay;
  const whatsappDisplay = sanitizeText(c.whatsappDisplay, d.contact.whatsappDisplay, 40);
  const whatsappNumber = sanitizeDigits(c.whatsappNumber, d.contact.whatsappNumber);
  const rawBookingUrl = typeof c.onlineBookingUrl === 'string' ? c.onlineBookingUrl.trim() : d.contact.onlineBookingUrl;

  const pMassages = (p.massages && typeof p.massages === 'object'
    ? p.massages
    : {}) as Record<string, unknown>;
  const pCouple = (p.coupleVouchers && typeof p.coupleVouchers === 'object'
    ? p.coupleVouchers
    : {}) as Record<string, unknown>;
  const pShop = (p.shopProducts && typeof p.shopProducts === 'object'
    ? p.shopProducts
    : {}) as Record<string, unknown>;

  const massages = {} as Record<MassageService['id'], PriceOptionSetting[]>;
  for (const id of MASSAGE_IDS) {
    const defOpts = d.pricing.massages[id];
    const incoming = Array.isArray(pMassages[id]) ? (pMassages[id] as unknown[]) : [];
    massages[id] = defOpts.map((defOpt, idx) => {
      const item = (incoming[idx] && typeof incoming[idx] === 'object'
        ? incoming[idx]
        : {}) as Record<string, unknown>;
      return {
        minutes: sanitizeNumber(item.minutes, defOpt.minutes, 10, 300),
        priceEur: sanitizeNumber(item.priceEur, defOpt.priceEur, 0, 9999),
      };
    });
  }

  const coupleVouchers = {} as Record<CoupleVoucherId, PriceOptionSetting>;
  for (const id of COUPLE_IDS) {
    const defOpt = d.pricing.coupleVouchers[id];
    const item = (pCouple[id] && typeof pCouple[id] === 'object'
      ? pCouple[id]
      : {}) as Record<string, unknown>;
    coupleVouchers[id] = {
      minutes: sanitizeNumber(item.minutes, defOpt.minutes, 10, 300),
      priceEur: sanitizeNumber(item.priceEur, defOpt.priceEur, 0, 9999),
    };
  }

  const shopProducts = {} as Record<ShopProduct['id'], number>;
  for (const id of SHOP_IDS) {
    shopProducts[id] = sanitizeNumber(pShop[id], d.pricing.shopProducts[id], 0, 9999);
  }

  return {
    contact: {
      phoneDisplay,
      phoneHref: sanitizePhoneHref(phoneDisplay, d.contact.phoneHref),
      whatsappDisplay,
      whatsappNumber,
      whatsappEnabled:
        typeof c.whatsappEnabled === 'boolean'
          ? c.whatsappEnabled
          : d.contact.whatsappEnabled,
      onlineBookingEnabled:
        typeof c.onlineBookingEnabled === 'boolean'
          ? c.onlineBookingEnabled
          : d.contact.onlineBookingEnabled,
      onlineBookingUrl: sanitizeSafeUrl(rawBookingUrl, ''),
      instagramHandle:
        sanitizeText(c.instagramHandle, d.contact.instagramHandle, 80) ||
        d.contact.instagramHandle,
      instagramUrl:
        sanitizeSafeUrl(c.instagramUrl, d.contact.instagramUrl) ||
        d.contact.instagramUrl,
      mapsUrl:
        sanitizeSafeUrl(c.mapsUrl, d.contact.mapsUrl) || d.contact.mapsUrl,
    },
    calendar: {
      enabled:
        typeof cal.enabled === 'boolean' ? cal.enabled : d.calendar.enabled,
      calendarId: sanitizeCalendarId(cal.calendarId),
      appointmentScheduleUrl: sanitizeSafeUrl(
        typeof cal.appointmentScheduleUrl === 'string'
          ? cal.appointmentScheduleUrl
          : '',
        ''
      ),
      embedUrl: sanitizeCalendarEmbedUrl(cal.embedUrl),
      showAvailabilityInModal:
        typeof cal.showAvailabilityInModal === 'boolean'
          ? cal.showAvailabilityInModal
          : d.calendar.showAvailabilityInModal,
      timezone: sanitizeTimezone(cal.timezone, d.calendar.timezone),
    },
    banner: {
      enabled:
        typeof ban.enabled === 'boolean' ? ban.enabled : d.banner.enabled,
      tone: sanitizeBannerTone(ban.tone, d.banner.tone),
      title: sanitizeText(ban.title, d.banner.title, 120),
      message: sanitizeText(ban.message, d.banner.message, 320),
      linkLabel: sanitizeText(ban.linkLabel, d.banner.linkLabel, 48),
      linkUrl: sanitizeBannerLinkUrl(ban.linkUrl),
      dismissible:
        typeof ban.dismissible === 'boolean'
          ? ban.dismissible
          : d.banner.dismissible,
    },
    pricing: {
      pricesConfirmed:
        typeof p.pricesConfirmed === 'boolean'
          ? p.pricesConfirmed
          : d.pricing.pricesConfirmed,
      massages,
      coupleVouchers,
      shopProducts,
    },
    updatedAt:
      typeof src.updatedAt === 'string' && src.updatedAt
        ? src.updatedAt
        : d.updatedAt,
  };
}

export function getEffectiveBookingUrl(settings: StudioSettings): string {
  if (settings.calendar.enabled && settings.calendar.appointmentScheduleUrl) {
    return settings.calendar.appointmentScheduleUrl;
  }
  if (settings.contact.onlineBookingEnabled && settings.contact.onlineBookingUrl) {
    return settings.contact.onlineBookingUrl;
  }
  return '';
}

export function isBookingActive(settings: StudioSettings): boolean {
  return Boolean(settings.contact.onlineBookingEnabled || settings.calendar.enabled);
}

export function buildConfiguredWhatsAppHref(
  settings: StudioSettings,
  message: string
): string {
  const num = settings.contact.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export const CALENDAR_COPY = {
  de: {
    openScheduleBtn: 'Direkt im Studio-Kalender buchen',
    downloadIcsBtn: 'Termin (.ics)',
    invitedCalendarNote: 'Kalender-Einladung richtet sich an:',
    availabilityToggleShow: 'Freie Zeiten im Kalender ansehen',
    availabilityToggleHide: 'Kalenderansicht ausblenden',
    availabilityTitle: 'Studio-Kalender Verfügbarkeit',
  },
  en: {
    openScheduleBtn: 'Book directly in studio calendar',
    downloadIcsBtn: 'Download .ics',
    invitedCalendarNote: 'Calendar invite targets:',
    availabilityToggleShow: 'View availability calendar',
    availabilityToggleHide: 'Hide availability calendar',
    availabilityTitle: 'Studio calendar availability',
  },
  th: {
    openScheduleBtn: 'จองผ่านปฏิทินของสตูดิโอโดยตรง',
    downloadIcsBtn: 'ดาวน์โหลด (.ics)',
    invitedCalendarNote: 'คำเชิญปฏิทินส่งไปที่:',
    availabilityToggleShow: 'ดูเวลาว่างในปฏิทิน',
    availabilityToggleHide: 'ซ่อนปฏิทินเวลาว่าง',
    availabilityTitle: 'ปฏิทินเวลาว่างของสตูดิโอ',
  },
  cs: {
    openScheduleBtn: 'Rezervovat přímo v kalendáři studia',
    downloadIcsBtn: 'Stáhnout (.ics)',
    invitedCalendarNote: 'Pozvánka v kalendáři směřuje na:',
    availabilityToggleShow: 'Zobrazit dostupnost v kalendáři',
    availabilityToggleHide: 'Skrýt kalendář dostupnosti',
    availabilityTitle: 'Dostupnost v kalendáři studia',
  },
} as const;

export const STATUS_COPY = {
  de: {
    whatsappPending: 'WhatsApp folgt in Kürze',
    whatsappPendingShort: 'WhatsApp folgt',
    bookingPendingNote: 'Online-Buchung in Vorbereitung — Termine aktuell gerne telefonisch.',
    bookingPendingCta: 'Termin anfragen',
    pricesProvisionalNote: 'Richtpreise (Änderungen vorbehalten — finale Preisliste folgt).',
    settingsLink: 'Einstellungen',
  },
  en: {
    whatsappPending: 'WhatsApp coming soon',
    whatsappPendingShort: 'WhatsApp soon',
    bookingPendingNote: 'Online booking is coming soon — please call us to schedule.',
    bookingPendingCta: 'Request appointment',
    pricesProvisionalNote: 'Provisional prices — final rates to be confirmed.',
    settingsLink: 'Settings',
  },
  th: {
    whatsappPending: 'WhatsApp เร็ว ๆ นี้',
    whatsappPendingShort: 'เร็ว ๆ นี้',
    bookingPendingNote: 'ระบบจองออนไลน์กำลังจะเปิดให้บริการ กรุณาโทรสอบถามนัดหมาย',
    bookingPendingCta: 'ขอนัดหมาย',
    pricesProvisionalNote: 'ราคาเบื้องต้น (อาจมีการปรับปรุงราคาอีกครั้ง)',
    settingsLink: 'ตั้งค่า',
  },
  cs: {
    whatsappPending: 'WhatsApp již brzy',
    whatsappPendingShort: 'Již brzy',
    bookingPendingNote: 'Online rezervace se připravuje — termín prosím domluvte telefonicky.',
    bookingPendingCta: 'Poptat termín',
    pricesProvisionalNote: 'Orientační ceny — finální ceník bude brzy potvrzen.',
    settingsLink: 'Nastavení',
  },
} as const;

export const PET_SHOWCASE_COPY = {
  de: {
    eyebrow: 'Tiere & Ruhe im Studio',
    title: 'Haustierfreundlich — unsere Katzen & unser Aquarium',
    description:
      'Neben unseren ruhigen Studio-Katzen sorgt unser bepflanztes Süßwasser-Aquarium mit Neonsalmlern für eine entspannte, lebendige Atmosphäre. Ruhige Hunde sind nach Absprache ebenfalls herzlich willkommen.',
    catsLabel: 'Unsere Studio-Katzen',
    catsAlt: 'Zwei ruhige Hauskatzen ruhen gemeinsam auf einem Kissen im Studio',
    fishLabel: 'Unser Aquarium',
    fishAlt: 'Bepflanztes Süßwasser-Aquarium mit Neonsalmlern und Wurzelholz im Studio',
  },
  en: {
    eyebrow: 'Calm Studio Companions',
    title: 'Pet-friendly — our studio cats & fish tank',
    description:
      'Alongside our gentle studio cats, our planted freshwater aquarium with neon tetras brings quiet, soothing life to the space. Calm dogs are also welcome by prior arrangement.',
    catsLabel: 'Our studio cats',
    catsAlt: 'Two calm domestic cats resting together on a cushion inside the studio',
    fishLabel: 'Our fish tank',
    fishAlt: 'Planted freshwater aquarium with neon tetras and driftwood inside the studio',
  },
  th: {
    eyebrow: 'ความอบอุ่นในสตูดิโอ',
    title: 'เป็นมิตรกับสัตว์เลี้ยง — น้องแมวและตู้ปลาของเรา',
    description:
      'นอกจากน้องแมวที่แสนอ่อนโยนแล้ว ตู้ปลาไม้น้ำพร้อมปลานีออนยังช่วยเติมความสงบให้กับบรรยากาศ สุนัขที่เรียบร้อยสามารถเข้ามาได้เมื่อแจ้งล่วงหน้า',
    catsLabel: 'น้องแมวประจำสตูดิโอ',
    catsAlt: 'แมวสองตัวพักผ่อนอย่างสงบบนเบาะภายในสตูดิโอ',
    fishLabel: 'ตู้ปลาของเรา',
    fishAlt: 'ตู้ปลาไม้น้ำพร้อมปลานีออนและขอนไม้ภายในสตูดิโอ',
  },
  cs: {
    eyebrow: 'Klidní společníci ve studiu',
    title: 'Přátelské ke zvířatům — naše kočky & akvárium',
    description:
      'Kromě našich klidných koček dotváří útulnou atmosféru i naše osázené akvárium s neonkami. Klidní psi jsou po předchozí domluvě také vítáni.',
    catsLabel: 'Naše kočky',
    catsAlt: 'Dvě klidné kočky odpočívající společně na polštáři ve studiu',
    fishLabel: 'Naše akvárium',
    fishAlt: 'Osázené sladkovodní akvárium s neonkami a kořenem ve studiu',
  },
} as const;


