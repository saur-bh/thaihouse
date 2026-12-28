import type { Lang } from './data';
import type { FaqItem } from './seo-pages';

export interface SiteI18nBundle {
  nav: {
    prices: string;
    sport: string;
    couples: string;
    vouchers: string;
    about: string;
    faq: string;
    contact: string;
    allMassagesHeading: string;
  };
  hero: {
    tagline: string;
    secondaryCta: string;
    allergyNoticePrefix: string;
    allergyNoticeLink: string;
  };
  trust: {
    priceLabel: string;
  };
  popular: {
    eyebrow: string;
    title: string;
    viewAll: string;
    moreLink: string;
    cards: Array<{
      href: string;
      title: string;
      price: string;
      desc: string;
      featured?: boolean;
    }>;
  };
  whyUs: {
    title: string;
  };
  reviews: {
    eyebrow: string;
    ratingLabel: string;
    subtitle: string;
    cta: string;
    highlights: Array<{ title: string; text: string }>;
  };
  couples: {
    title: string;
    desc: string;
    minSuffix: string;
    bookCta: string;
    detailsLink: string;
  };
  vouchers: {
    title: string;
    desc: string;
    note: string;
    cta: string;
  };
  studioIntro: {
    eyebrow: string;
    title: string;
    desc: string;
    link: string;
  };
  faqSection: {
    eyebrow: string;
    title: string;
    allLink: string;
    items: FaqItem[];
  };
  directions: {
    title: string;
    mapTitle: string;
    mapNotice: string;
    loadMap: string;
    openMaps: string;
  };
  mobileBar: {
    ariaLabel: string;
    call: string;
    directions: string;
    whatsapp: string;
    book: string;
  };
  footer: {
    massagesHeading: string;
    studioHeading: string;
    followHeading: string;
    couplesLink: string;
    vouchersLink: string;
    pricesLink: string;
    aboutLink: string;
    faqLink: string;
    contactLink: string;
    mapsLink: string;
    hoursShort: string;
    seriousLine: string;
    imprint: string;
    privacy: string;
    settings: string;
    copyright: string;
    serviceLabels: Record<string, string>;
  };
}

export const SITE_I18N: Record<Lang, SiteI18nBundle> = {
  de: {
    nav: {
      prices: 'Preise',
      sport: 'Sport',
      couples: 'Paare',
      vouchers: 'Gutscheine',
      about: 'Über uns',
      faq: 'FAQ',
      contact: 'Kontakt',
      allMassagesHeading: 'Alle Massagen',
    },
    hero: {
      tagline: 'Entspannung, die Sie spüren.',
      secondaryCta: 'Massagen & Preise',
      allergyNoticePrefix: 'Hinweis für Allergiker: Im Studio leben ruhige Katzen.',
      allergyNoticeLink: 'Mehr über unser Studio',
    },
    trust: {
      priceLabel: 'Ab 35 € · Fair & klar',
    },
    popular: {
      eyebrow: 'Beliebte Behandlungen',
      title: 'Unsere gefragtesten Massagen in Dresden',
      viewAll: 'Alle Preise ansehen',
      moreLink: 'Mehr erfahren',
      cards: [
        {
          href: '/thaimassage-dresden',
          title: 'Thaimassage',
          price: 'ab 59 €',
          desc: 'Traditionelle Akupressur & sanfte Dehnung für den ganzen Körper.',
        },
        {
          href: '/ganzkoerpermassage-dresden',
          title: 'Ganzkörpermassage',
          price: 'ab 55 €',
          desc: 'Von Kopf bis Fuß abschalten — klassisch oder mit warmem Aromaöl.',
        },
        {
          href: '/sportmassage-dresden',
          title: 'Sportmassage',
          price: 'ab 59 €',
          desc: 'Kräftige Regeneration nach Training, Radtour oder hartem Arbeitstag.',
          featured: true,
        },
        {
          href: '/rueckenmassage-dresden',
          title: 'Rücken & Nacken',
          price: 'ab 35 €',
          desc: 'Gezielte Hilfe bei Verspannungen an Schultern, Nacken und Rücken.',
        },
        {
          href: '/oelmassage-dresden',
          title: 'Ölmassage',
          price: 'ab 55 €',
          desc: 'Warmes Naturöl — sanft fließend oder kombiniert mit Thai-Akupressur.',
        },
      ],
    },
    whyUs: {
      title: 'Warum Thaihausmassage Dresden?',
    },
    reviews: {
      eyebrow: 'Kundenbewertungen',
      ratingLabel: 'Bewertung auf Google',
      subtitle:
        'Lesen Sie echte Erfahrungsberichte unserer Gäste direkt auf Google oder teilen Sie Ihren eigenen Besuch in Dresden-Pieschen.',
      cta: 'Alle Bewertungen auf Google ansehen',
      highlights: [
        {
          title: 'Ruhige Atmosphäre',
          text: 'Warmes Licht, angenehme Düfte und gepflegte Räume.',
        },
        {
          title: 'Individueller Druck',
          text: 'Von sanft bis kräftig genau auf Sie abgestimmt.',
        },
        {
          title: 'Faire Preise',
          text: 'Klare Zeiten ab 35 € direkt in der Bürgerstraße 33.',
        },
      ],
    },
    couples: {
      title: 'Paarmassagen in Dresden',
      desc: 'Gemeinsam abschalten — für Paare, Freunde oder Familie. Jeder wählt die eigene Druckstärke (sanft, mittel oder kräftig).',
      minSuffix: 'Min.',
      bookCta: 'Paarmassage buchen',
      detailsLink: 'Details',
    },
    vouchers: {
      title: 'Geschenkgutscheine',
      desc: 'Verschenken Sie echte Erholung: für Einzelmassagen ab 35 €, Paarmassagen ab 70 € oder als Wunschbetrag zur Abholung im Studio.',
      note: 'Persönlich bereitgelegt · Mo–Sa 09–19 Uhr',
      cta: 'Gutschein ansehen',
    },
    studioIntro: {
      eyebrow: 'Über Ladda & das Studio',
      title: 'Herzliche Betreuung in der Bürgerstraße 33',
      desc: 'Inhaberin Ladda Sinpichai und ihre erfahrenen Therapeutinnen empfangen Damen und Herren in ruhigen, gepflegten Räumen — seriös, aufmerksam und immer abgestimmt auf Ihre gewünschte Druckstärke.',
      link: 'Mehr über Ladda, Katzen & Aquarium',
    },
    faqSection: {
      eyebrow: 'Häufige Fragen',
      title: 'Gut zu wissen vor Ihrem Besuch',
      allLink: 'Alle 14 Fragen',
      items: [
        {
          category: 'preise',
          question: 'Was kostet eine Thai-Massage in Dresden?',
          answer:
            'Eine traditionelle Thai-Massage kostet 59 € für 60 Minuten und 79 € für 90 Minuten — inklusive kurzem Vorgespräch zur Druckstärke.',
        },
        {
          category: 'preise',
          question: 'Was kostet eine Ganzkörpermassage in Dresden?',
          answer:
            '60 Minuten kosten ab 55 € (Ölmassage / Thailändische Ölmassage) bzw. 59 € (Thaimassage / Sportmassage). 90 Minuten kosten 75 € bzw. 79 €.',
        },
        {
          category: 'ablauf',
          question: 'Was ist der Unterschied zwischen Thai-Massage und Ölmassage?',
          answer:
            'Die traditionelle Thai-Massage erfolgt bekleidet und ohne Öl mit Akupressur und Dehnung. Die Ölmassage nutzt warmes Naturöl auf der Haut. Die Thailändische Ölmassage verbindet beide Ansätze.',
        },
        {
          category: 'ablauf',
          question: 'Welche Massage eignet sich bei Verspannungen?',
          answer:
            'Für Schultern und Nacken empfehlen wir die Nacken- & Rückenmassage (30 Min. 35 € / 60 Min. 55 €). Bei tieferen Verspannungen eignen sich Thaimassage oder Sportmassage.',
        },
        {
          category: 'ablauf',
          question: 'Was sollte ich zur Thai-Massage anziehen?',
          answer:
            'Bequeme, lockere Kleidung. Auf Wunsch erhalten Sie frische Studio-Kleidung für Ihre Behandlung.',
        },
        {
          category: 'buchung',
          question: 'Bieten Sie auch Paarmassagen an?',
          answer:
            'Ja — 30 Min. Nacken- & Rückenmassage (70 €) sowie 60 oder 90 Min. Thailändische Ölmassage (110 € / 150 €) für zwei Personen.',
        },
        {
          category: 'studio',
          question: 'Gibt es Parkplätze in der Nähe?',
          answer:
            'Öffentliche Parkmöglichkeiten finden Sie in der Bürgerstraße und den Seitenstraßen. ÖPNV: Tram 13 (Bürgerstraße), Tram 4 & 9, S1 Pieschen.',
        },
        {
          category: 'studio',
          question: 'Sind Haustiere im Studio?',
          answer:
            'Ja, im Studio leben unsere ruhigen Studio-Katzen. Bei einer Katzenallergie geben Sie uns bitte kurz vorab Bescheid. Ruhige Hunde sind nach Absprache willkommen.',
        },
      ],
    },
    directions: {
      title: 'So finden Sie uns in Dresden-Pieschen',
      mapTitle: 'Bürgerstraße 33, 01127 Dresden',
      mapNotice: 'Karte wird erst nach Klick geladen (Datenschutz & schneller Seitenaufbau).',
      loadMap: 'Karte laden',
      openMaps: 'In Google Maps öffnen',
    },
    mobileBar: {
      ariaLabel: 'Schnellaktionen',
      call: 'Anrufen',
      directions: 'Anfahrt',
      whatsapp: 'WhatsApp',
      book: 'Termin buchen',
    },
    footer: {
      massagesHeading: 'Massagen',
      studioHeading: 'Angebote & Studio',
      followHeading: 'Folgen & Anfahrt',
      couplesLink: 'Paarmassage Dresden',
      vouchersLink: 'Geschenkgutscheine',
      pricesLink: 'Alle Preise',
      aboutLink: 'Über Ladda & Studio',
      faqLink: 'Häufige Fragen (FAQ)',
      contactLink: 'Kontakt & Anfahrt',
      mapsLink: 'Google Maps (4,9 ★)',
      hoursShort: 'Mo–Sa 09:00–19:00 Uhr',
      seriousLine: 'Seriöse Thai-Massage (keine Erotik). Für Damen & Herren. Hinweis für Allergiker: Im Studio leben ruhige Katzen.',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
      settings: 'Einstellungen',
      copyright: '© 2026 Thaihausmassage Dresden · Bürgerstraße 33',
      serviceLabels: {
        'thaimassage-dresden': 'Thaimassage',
        'ganzkoerpermassage-dresden': 'Ganzkörpermassage',
        'sportmassage-dresden': 'Sportmassage',
        'oelmassage-dresden': 'Ölmassage',
        'rueckenmassage-dresden': 'Rücken- & Nackenmassage',
        'kopfmassage-dresden': 'Kopfmassage',
        'paarmassage-dresden': 'Paarmassage',
        'massage-gutschein-dresden': 'Geschenkgutscheine',
      },
    },
  },
  en: {
    nav: {
      prices: 'Prices',
      sport: 'Sports',
      couples: 'Couples',
      vouchers: 'Vouchers',
      about: 'About',
      faq: 'FAQ',
      contact: 'Contact',
      allMassagesHeading: 'All massages',
    },
    hero: {
      tagline: 'Relaxation you can truly feel.',
      secondaryCta: 'Massages & Prices',
      allergyNoticePrefix: 'Allergy note: Calm studio cats live in our studio.',
      allergyNoticeLink: 'More about our studio',
    },
    trust: {
      priceLabel: 'From €35 · Clear & fair',
    },
    popular: {
      eyebrow: 'Popular Treatments',
      title: 'Our most requested massages in Dresden',
      viewAll: 'View all prices',
      moreLink: 'Learn more',
      cards: [
        {
          href: '/thaimassage-dresden',
          title: 'Thai Massage',
          price: 'from €59',
          desc: 'Traditional acupressure & gentle stretching for the whole body.',
        },
        {
          href: '/ganzkoerpermassage-dresden',
          title: 'Full-Body Massage',
          price: 'from €55',
          desc: 'Head-to-toe calm — traditional or with warm aromatic oil.',
        },
        {
          href: '/sportmassage-dresden',
          title: 'Sports Massage',
          price: 'from €59',
          desc: 'Firm recovery after workouts, cycling, or a demanding workday.',
          featured: true,
        },
        {
          href: '/rueckenmassage-dresden',
          title: 'Back & Neck',
          price: 'from €35',
          desc: 'Targeted relief for tight shoulders, neck, and back muscles.',
        },
        {
          href: '/oelmassage-dresden',
          title: 'Oil Massage',
          price: 'from €55',
          desc: 'Warm natural oil — gentle flowing strokes or Thai acupressure.',
        },
      ],
    },
    whyUs: {
      title: 'Why choose Thaihausmassage Dresden?',
    },
    reviews: {
      eyebrow: 'Customer Reviews',
      ratingLabel: 'Rating on Google',
      subtitle:
        'Read verified feedback from our guests directly on Google or share your own visit to Dresden-Pieschen.',
      cta: 'Read all reviews on Google',
      highlights: [
        {
          title: 'Calm Atmosphere',
          text: 'Warm lighting, gentle scents, and spotless treatment rooms.',
        },
        {
          title: 'Tailored Pressure',
          text: 'Soft, medium, or firm — adjusted to your comfort.',
        },
        {
          title: 'Fair Pricing',
          text: 'Clear durations starting at €35 right on Bürgerstraße 33.',
        },
      ],
    },
    couples: {
      title: 'Couples Massages in Dresden',
      desc: 'Unwind together — for couples, friends, or family. Each guest chooses their own pressure level (soft, medium, or firm).',
      minSuffix: 'min',
      bookCta: 'Book couples massage',
      detailsLink: 'Details',
    },
    vouchers: {
      title: 'Gift Vouchers',
      desc: 'Give genuine rest: single massages from €35, couples sessions from €70, or a flexible amount picked up at the studio.',
      note: 'Prepared personally · Mon–Sat 09:00–19:00',
      cta: 'View vouchers',
    },
    studioIntro: {
      eyebrow: 'About Ladda & the Studio',
      title: 'Warm personal care at Bürgerstraße 33',
      desc: 'Owner Ladda Sinpichai and her experienced female therapists welcome women and men in calm, spotless rooms — professional, attentive, and always matched to your preferred pressure.',
      link: 'More about Ladda, cats & aquarium',
    },
    faqSection: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Good to know before your visit',
      allLink: 'All 14 questions',
      items: [
        {
          category: 'preise',
          question: 'How much does a Thai massage cost in Dresden?',
          answer:
            'A traditional Thai massage is €59 for 60 minutes and €79 for 90 minutes — including a brief consultation on your preferred pressure.',
        },
        {
          category: 'preise',
          question: 'How much is a full-body massage?',
          answer:
            '60 minutes start at €55 (Oil / Thai Oil Massage) or €59 (traditional Thai / Sports Massage). 90 minutes are €75 or €79.',
        },
        {
          category: 'ablauf',
          question: 'What is the difference between Thai massage and oil massage?',
          answer:
            'Traditional Thai massage is performed clothed and oil-free with acupressure and stretching. Oil massage uses warm natural oil directly on the skin. Thai Oil Massage combines both.',
        },
        {
          category: 'ablauf',
          question: 'Which massage helps best with muscle tension?',
          answer:
            'For shoulders and neck we recommend the Back & Neck Massage (30 min €35 / 60 min €55). For deeper tension across the body, try Thai or Sports Massage.',
        },
        {
          category: 'ablauf',
          question: 'What should I wear to a Thai massage?',
          answer:
            'Comfortable, loose clothing. Fresh studio attire is also available on request.',
        },
        {
          category: 'buchung',
          question: 'Do you offer couples massages?',
          answer:
            'Yes — 30 min Back & Neck (€70) as well as 60 or 90 min Thai Oil Massage (€110 / €150) for two guests.',
        },
        {
          category: 'studio',
          question: 'Is parking available nearby?',
          answer:
            'Public street parking is available on Bürgerstraße and nearby side streets. Transit: Tram 13 (Bürgerstraße), Tram 4 & 9, S1 Pieschen.',
        },
        {
          category: 'studio',
          question: 'Are there pets in the studio?',
          answer:
            'Yes, calm studio cats live on-site. If you have a cat allergy, please let us know in advance. Calm dogs are welcome by prior arrangement.',
        },
      ],
    },
    directions: {
      title: 'How to find us in Dresden-Pieschen',
      mapTitle: 'Bürgerstraße 33, 01127 Dresden',
      mapNotice: 'Map loads only after you click (privacy & faster loading).',
      loadMap: 'Load map',
      openMaps: 'Open in Google Maps',
    },
    mobileBar: {
      ariaLabel: 'Quick actions',
      call: 'Call',
      directions: 'Directions',
      whatsapp: 'WhatsApp',
      book: 'Book',
    },
    footer: {
      massagesHeading: 'Massages',
      studioHeading: 'Offers & Studio',
      followHeading: 'Follow & Directions',
      couplesLink: 'Couples Massage Dresden',
      vouchersLink: 'Gift Vouchers',
      pricesLink: 'All Prices',
      aboutLink: 'About Ladda & Studio',
      faqLink: 'FAQ',
      contactLink: 'Contact & Directions',
      mapsLink: 'Google Maps (4.9 ★)',
      hoursShort: 'Mon–Sat 09:00–19:00',
      seriousLine: 'Professional Thai massage (non-erotic). Women & men welcome. Allergy note: Calm cats live in the studio.',
      imprint: 'Imprint',
      privacy: 'Privacy',
      settings: 'Settings',
      copyright: '© 2026 Thaihausmassage Dresden · Bürgerstraße 33',
      serviceLabels: {
        'thaimassage-dresden': 'Thai Massage',
        'ganzkoerpermassage-dresden': 'Full-Body Massage',
        'sportmassage-dresden': 'Sports Massage',
        'oelmassage-dresden': 'Oil Massage',
        'rueckenmassage-dresden': 'Back & Neck Massage',
        'kopfmassage-dresden': 'Head Massage',
        'paarmassage-dresden': 'Couples Massage',
        'massage-gutschein-dresden': 'Gift Vouchers',
      },
    },
  },
  th: {
    nav: {
      prices: 'ราคา',
      sport: 'สปอร์ต',
      couples: 'นวดคู่',
      vouchers: 'คูปอง',
      about: 'เกี่ยวกับเรา',
      faq: 'คำถาม',
      contact: 'ติดต่อ',
      allMassagesHeading: 'บริการนวดทั้งหมด',
    },
    hero: {
      tagline: 'ความผ่อนคลายที่คุณสัมผัสได้จริง',
      secondaryCta: 'บริการและราคา',
      allergyNoticePrefix: 'หมายเหตุสำหรับผู้แพ้ขนสัตว์: มีน้องแมวที่แสนสงบอยู่ในสตูดิโอ',
      allergyNoticeLink: 'รู้จักสตูดิโอของเรา',
    },
    trust: {
      priceLabel: 'เริ่มต้น 35 € · ราคาชัดเจน',
    },
    popular: {
      eyebrow: 'บริการยอดนิยม',
      title: 'การนวดที่ลูกค้าเลือกมากที่สุดในเดรสเดน',
      viewAll: 'ดูราคาทั้งหมด',
      moreLink: 'ดูรายละเอียด',
      cards: [
        {
          href: '/thaimassage-dresden',
          title: 'นวดแผนไทย',
          price: 'เริ่มต้น 59 €',
          desc: 'กดจุดและยืดเหยียดแบบไทยแท้เพื่อผ่อนคลายทั้งร่างกาย',
        },
        {
          href: '/ganzkoerpermassage-dresden',
          title: 'นวดทั้งตัว',
          price: 'เริ่มต้น 55 €',
          desc: 'ผ่อนคลายตั้งแต่ศีรษะจรดเท้า แบบไทยหรือน้ำมันอโรมาอุ่น',
        },
        {
          href: '/sportmassage-dresden',
          title: 'นวดสปอร์ต',
          price: 'เริ่มต้น 59 €',
          desc: 'เน้นคลายกล้ามเนื้อส่วนลึกหลังออกกำลังกายหรือทำงานหนัก',
          featured: true,
        },
        {
          href: '/rueckenmassage-dresden',
          title: 'นวดคอ บ่า หลัง',
          price: 'เริ่มต้น 35 €',
          desc: 'บรรเทาอาการตึงเมื่อยบริเวณไหล่ ต้นคอ และแผ่นหลังอย่างตรงจุด',
        },
        {
          href: '/oelmassage-dresden',
          title: 'นวดน้ำมัน',
          price: 'เริ่มต้น 55 €',
          desc: 'น้ำมันธรรมชาติอุ่น เลือกได้ทั้งแบบนุ่มนวลหรือผสมกดจุดไทย',
        },
      ],
    },
    whyUs: {
      title: 'ทำไมต้อง Thaihausmassage เดรสเดน?',
    },
    reviews: {
      eyebrow: 'รีวิวจากลูกค้า',
      ratingLabel: 'คะแนนบน Google',
      subtitle:
        'อ่านความคิดเห็นจริงจากลูกค้าของเราบน Google หรือร่วมแบ่งปันประสบการณ์ของคุณที่สาขา Dresden-Pieschen',
      cta: 'ดูรีวิวทั้งหมดบน Google',
      highlights: [
        {
          title: 'บรรยากาศสงบ',
          text: 'แสงไฟอบอุ่น กลิ่นหอมละมุน และห้องนวดสะอาดเรียบร้อย',
        },
        {
          title: 'ปรับน้ำหนักมือได้',
          text: 'เบาสบาย ปานกลาง หรือหนักแน่น ตามความต้องการของคุณ',
        },
        {
          title: 'ราคายุติธรรม',
          text: 'ระยะเวลาและราคาชัดเจน เริ่มต้น 35 € ที่ Bürgerstraße 33',
        },
      ],
    },
    couples: {
      title: 'นวดคู่ในเดรสเดน',
      desc: 'พักผ่อนร่วมกันสำหรับคู่รัก เพื่อน หรือครอบครัว แต่ละท่านเลือกน้ำหนักมือได้ตามต้องการ',
      minSuffix: 'นาที',
      bookCta: 'จองนวดคู่',
      detailsLink: 'รายละเอียด',
    },
    vouchers: {
      title: 'บัตรของขวัญ',
      desc: 'มอบเวลาแห่งการพักผ่อน นวดเดี่ยวเริ่มต้น 35 € นวดคู่เริ่มต้น 70 € หรือระบุมูลค่าได้ รับได้ที่สตูดิโอ',
      note: 'เตรียมให้อย่างใส่ใจ · จันทร์–เสาร์ 09:00–19:00',
      cta: 'ดูบัตรของขวัญ',
    },
    studioIntro: {
      eyebrow: 'เกี่ยวกับคุณลัดดา & สตูดิโอ',
      title: 'การดูแลอย่างอบอุ่นที่ Bürgerstraße 33',
      desc: 'คุณลัดดา สินพิชัย และทีมหมอนวดหญิงผู้มีประสบการณ์ ต้อนรับทั้งลูกค้าหญิงและชายในบรรยากาศสงบ เป็นส่วนตัว และปรับน้ำหนักมือให้เหมาะกับคุณเสมอ',
      link: 'รู้จักคุณลัดดา น้องแมว และตู้ปลา',
    },
    faqSection: {
      eyebrow: 'คำถามที่พบบ่อย',
      title: 'ข้อมูลควรรู้ก่อนเข้ารับบริการ',
      allLink: 'ดูทั้งหมด 14 ข้อ',
      items: [
        {
          category: 'preise',
          question: 'นวดแผนไทยในเดรสเดนราคาเท่าไร?',
          answer: 'นวดแผนไทย 60 นาที ราคา 59 € และ 90 นาที ราคา 79 € พร้อมพูดคุยเลือกน้ำหนักมือก่อนเริ่มนวด',
        },
        {
          category: 'preise',
          question: 'นวดทั้งตัวราคาเท่าไร?',
          answer: '60 นาที เริ่มต้น 55 € (นวดน้ำมัน / นวดน้ำมันไทย) หรือ 59 € (นวดไทย / นวดสปอร์ต) และ 90 นาที ราคา 75 € หรือ 79 €',
        },
        {
          category: 'ablauf',
          question: 'นวดแผนไทยกับนวดน้ำมันต่างกันอย่างไร?',
          answer: 'นวดแผนไทยสวมชุดและไม่ใช้น้ำมัน เน้นกดจุดและยืดเส้น ส่วนนวดน้ำมันใช้น้ำมันอุ่นทาลงบนผิว นวดน้ำมันไทยผสานทั้งสองศาสตร์เข้าด้วยกัน',
        },
        {
          category: 'ablauf',
          question: 'มีอาการตึงเมื่อยควรเลือกนวดแบบไหน?',
          answer: 'สำหรับคอบ่าไหล่แนะนำนวดคอและหลัง (30 นาที 35 € / 60 นาที 55 €) หากตึงลึกทั่วตัวแนะนำนวดไทยหรือนวดสปอร์ต',
        },
        {
          category: 'ablauf',
          question: 'ควรแต่งกายอย่างไรเมื่อมานวดแผนไทย?',
          answer: 'เสื้อผ้าที่สวมใส่สบาย หรือขอรับชุดสำหรับนวดที่สะอาดจากทางสตูดิโอได้',
        },
        {
          category: 'buchung',
          question: 'มีบริการนวดคู่หรือไม่?',
          answer: 'มีบริการนวดคอและหลัง 30 นาที (70 €) และนวดน้ำมันไทย 60 หรือ 90 นาที (110 € / 150 €) สำหรับสองท่าน',
        },
        {
          category: 'studio',
          question: 'มีที่จอดรถใกล้เคียงหรือไม่?',
          answer: 'สามารถจอดรถริมถนนบริเวณ Bürgerstraße และซอยใกล้เคียงได้ หรือเดินทางด้วยรถรางสาย 13, 4, 9 และ S1',
        },
        {
          category: 'studio',
          question: 'มีสัตว์เลี้ยงในสตูดิโอหรือไม่?',
          answer: 'มีน้องแมวที่แสนสงบอยู่ในสตูดิโอ หากแพ้ขนแมวกรุณาแจ้งล่วงหน้า และสุนัขที่เรียบร้อยสามารถเข้ามาได้เมื่อแจ้งก่อน',
        },
      ],
    },
    directions: {
      title: 'การเดินทางมายัง Dresden-Pieschen',
      mapTitle: 'Bürgerstraße 33, 01127 Dresden',
      mapNotice: 'แผนที่จะโหลดเมื่อคลิกเท่านั้น เพื่อความเป็นส่วนตัวและความรวดเร็ว',
      loadMap: 'โหลดแผนที่',
      openMaps: 'เปิดใน Google Maps',
    },
    mobileBar: {
      ariaLabel: 'เมนูด่วน',
      call: 'โทร',
      directions: 'แผนที่',
      whatsapp: 'WhatsApp',
      book: 'จองคิว',
    },
    footer: {
      massagesHeading: 'บริการนวด',
      studioHeading: 'โปรโมชัน & สตูดิโอ',
      followHeading: 'ติดตาม & แผนที่',
      couplesLink: 'นวดคู่เดรสเดน',
      vouchersLink: 'บัตรของขวัญ',
      pricesLink: 'ราคาทั้งหมด',
      aboutLink: 'เกี่ยวกับคุณลัดดา & สตูดิโอ',
      faqLink: 'คำถามที่พบบ่อย',
      contactLink: 'ติดต่อ & แผนที่',
      mapsLink: 'Google Maps (4.9 ★)',
      hoursShort: 'จันทร์–เสาร์ 09:00–19:00 น.',
      seriousLine: 'นวดไทยเพื่อสุขภาพ (ไม่มีบริการแอบแฝง) ต้อนรับทั้งหญิงและชาย หมายเหตุ: มีน้องแมวในสตูดิโอ',
      imprint: 'ข้อมูลทางกฎหมาย',
      privacy: 'ความเป็นส่วนตัว',
      settings: 'ตั้งค่า',
      copyright: '© 2026 Thaihausmassage Dresden · Bürgerstraße 33',
      serviceLabels: {
        'thaimassage-dresden': 'นวดแผนไทย',
        'ganzkoerpermassage-dresden': 'นวดทั้งตัว',
        'sportmassage-dresden': 'นวดสปอร์ต',
        'oelmassage-dresden': 'นวดน้ำมัน',
        'rueckenmassage-dresden': 'นวดคอและหลัง',
        'kopfmassage-dresden': 'นวดศีรษะ',
        'paarmassage-dresden': 'นวดคู่',
        'massage-gutschein-dresden': 'บัตรของขวัญ',
      },
    },
  },
  cs: {
    nav: {
      prices: 'Ceník',
      sport: 'Sport',
      couples: 'Páry',
      vouchers: 'Poukazy',
      about: 'O nás',
      faq: 'FAQ',
      contact: 'Kontakt',
      allMassagesHeading: 'Všechny masáže',
    },
    hero: {
      tagline: 'Relaxace, kterou skutečně ucítíte.',
      secondaryCta: 'Masáže & Ceník',
      allergyNoticePrefix: 'Upozornění pro alergiky: Ve studiu žijí klidné kočky.',
      allergyNoticeLink: 'Více o našem studiu',
    },
    trust: {
      priceLabel: 'Od 35 € · Férové ceny',
    },
    popular: {
      eyebrow: 'Oblíbené procedury',
      title: 'Naše nejžádanější masáže v Drážďanech',
      viewAll: 'Zobrazit celý ceník',
      moreLink: 'Více informací',
      cards: [
        {
          href: '/thaimassage-dresden',
          title: 'Thajská masáž',
          price: 'od 59 €',
          desc: 'Tradiční akupresura a jemné protažení celého těla.',
        },
        {
          href: '/ganzkoerpermassage-dresden',
          title: 'Celotělová masáž',
          price: 'od 55 €',
          desc: 'Od hlavy až k patě — klasicky nebo s teplým vonným olejem.',
        },
        {
          href: '/sportmassage-dresden',
          title: 'Sportovní masáž',
          price: 'od 59 €',
          desc: 'Intenzivní regenerace po tréninku, kole či náročném dni.',
          featured: true,
        },
        {
          href: '/rueckenmassage-dresden',
          title: 'Záda & šíje',
          price: 'od 35 €',
          desc: 'Cílená úleva při ztuhlosti ramen, krku a zad.',
        },
        {
          href: '/oelmassage-dresden',
          title: 'Olejová masáž',
          price: 'od 55 €',
          desc: 'Teplý přírodní olej — jemné tahy nebo thajská akupresura.',
        },
      ],
    },
    whyUs: {
      title: 'Proč Thaihausmassage Drážďany?',
    },
    reviews: {
      eyebrow: 'Hodnocení zákazníků',
      ratingLabel: 'Hodnocení na Google',
      subtitle:
        'Přečtěte si skutečné recenze našich hostů přímo na Google nebo se podělte o svou návštěvu v Drážďanech-Pieschen.',
      cta: 'Zobrazit recenze na Google',
      highlights: [
        {
          title: 'Klidná atmosféra',
          text: 'Teplé světlo, jemné vůně a čisté prostředí.',
        },
        {
          title: 'Síla tlaku na míru',
          text: 'Od jemné po intenzivní přesně podle vašeho přání.',
        },
        {
          title: 'Férové ceny',
          text: 'Jasné časy od 35 € přímo na Bürgerstraße 33.',
        },
      ],
    },
    couples: {
      title: 'Párové masáže v Drážďanech',
      desc: 'Odpočiňte si společně — pro páry, přátele i rodinu. Každý si zvolí vlastní sílu tlaku.',
      minSuffix: 'min.',
      bookCta: 'Rezervovat párovou',
      detailsLink: 'Detail',
    },
    vouchers: {
      title: 'Dárkové poukazy',
      desc: 'Darujte opravdový odpočinek: jednotlivé masáže od 35 €, párové od 70 € nebo libovolnou částku k vyzvednutí ve studiu.',
      note: 'Osobní vyzvednutí · Po–So 09:00–19:00',
      cta: 'Zobrazit poukazy',
    },
    studioIntro: {
      eyebrow: 'O Laddě & studiu',
      title: 'Srdečná péče na Bürgerstraße 33',
      desc: 'Majitelka Ladda Sinpichai a její zkušené terapeutky vítají ženy i muže v klidných, čistých prostorách — profesionálně a vždy podle vašich potřeb.',
      link: 'Více o Laddě, kočkách & akváriu',
    },
    faqSection: {
      eyebrow: 'Časté dotazy',
      title: 'Co je dobré vědět před návštěvou',
      allLink: 'Všech 14 dotazů',
      items: [
        {
          category: 'preise',
          question: 'Kolik stojí thajská masáž v Drážďanech?',
          answer: 'Tradiční thajská masáž stojí 59 € za 60 minut a 79 € za 90 minut včetně krátké konzultace.',
        },
        {
          category: 'preise',
          question: 'Kolik stojí celotělová masáž?',
          answer: '60 minut stojí od 55 € (olejová / thajská olejová) nebo 59 € (thajská / sportovní). 90 minut 75 € či 79 €.',
        },
        {
          category: 'ablauf',
          question: 'Jaký je rozdíl mezi thajskou a olejovou masáží?',
          answer: 'Tradiční thajská masáž probíhá v oblečení bez oleje s akupresurou a protažením. Olejová používá teplý přírodní olej přímo na pokožku. Thajská olejová spojuje oba přístupy.',
        },
        {
          category: 'ablauf',
          question: 'Která masáž pomáhá při ztuhlých svalech?',
          answer: 'Pro ramena a krk doporučujeme masáž šíje a zad (30 min 35 € / 60 min 55 €). Pro hlubší napětí thajskou či sportovní masáž.',
        },
        {
          category: 'ablauf',
          question: 'Co si mám obléci na thajskou masáž?',
          answer: 'Pohodlné volné oblečení. Na přání zapůjčíme čisté studiové oblečení.',
        },
        {
          category: 'buchung',
          question: 'Nabízíte také párové masáže?',
          answer: 'Ano — 30 min šíje a zad (70 €) a 60 nebo 90 min thajská olejová masáž (110 € / 150 €) pro dvě osoby.',
        },
        {
          category: 'studio',
          question: 'Je v okolí parkování?',
          answer: 'Veřejné parkování je možné na Bürgerstraße a v přilehlých ulicích. MHD: tramvaj 13, 4, 9 a S1 Pieschen.',
        },
        {
          category: 'studio',
          question: 'Jsou ve studiu domácí mazlíčci?',
          answer: 'Ano, ve studiu žijí klidné kočky. Při alergii nás prosím informujte předem. Klidní psi jsou po domluvě vítáni.',
        },
      ],
    },
    directions: {
      title: 'Jak nás najdete v Drážďanech-Pieschen',
      mapTitle: 'Bürgerstraße 33, 01127 Dresden',
      mapNotice: 'Mapa se načte až po kliknutí (soukromí a rychlé načítání).',
      loadMap: 'Načíst mapu',
      openMaps: 'Otevřít v Google Maps',
    },
    mobileBar: {
      ariaLabel: 'Rychlé akce',
      call: 'Volat',
      directions: 'Trasa',
      whatsapp: 'WhatsApp',
      book: 'Rezervovat',
    },
    footer: {
      massagesHeading: 'Masáže',
      studioHeading: 'Nabídka & Studio',
      followHeading: 'Sledovat & Trasa',
      couplesLink: 'Párová masáž Drážďany',
      vouchersLink: 'Dárkové poukazy',
      pricesLink: 'Všechny ceny',
      aboutLink: 'O Laddě & studiu',
      faqLink: 'Časté dotazy (FAQ)',
      contactLink: 'Kontakt & Trasa',
      mapsLink: 'Google Maps (4,9 ★)',
      hoursShort: 'Po–So 09:00–19:00',
      seriousLine: 'Seriózní thajská masáž (bez erotiky). Pro ženy i muže. Upozornění: Ve studiu žijí kočky.',
      imprint: 'Impressum',
      privacy: 'Soukromí',
      settings: 'Nastavení',
      copyright: '© 2026 Thaihausmassage Dresden · Bürgerstraße 33',
      serviceLabels: {
        'thaimassage-dresden': 'Thajská masáž',
        'ganzkoerpermassage-dresden': 'Celotělová masáž',
        'sportmassage-dresden': 'Sportovní masáž',
        'oelmassage-dresden': 'Olejová masáž',
        'rueckenmassage-dresden': 'Masáž zad a šíje',
        'kopfmassage-dresden': 'Masáž hlavy',
        'paarmassage-dresden': 'Párová masáž',
        'massage-gutschein-dresden': 'Dárkové poukazy',
      },
    },
  },
};
