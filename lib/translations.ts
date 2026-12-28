import type { Lang, MassageService, ShopProduct, StudioGalleryItem, TechniqueItem } from './data';

export interface TranslationDict {
  langLabel: string;
  nav: {
    techniques: string;
    massages: string;
    studio: string;
    shop: string;
    contact: string;
    book: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaWhatsapp: string;
    trustRating: string;
    trustHours: string;
    trustPets: string;
    trustSerious: string;
    imageAlt: string;
    imageCaption: string;
  };
  techniques: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Record<TechniqueItem['id'], { title: string; description: string; alt: string }>;
  };
  massages: {
    title: string;
    subtitle: string;
    filterLabel: string;
    filterAll: string;
    minSuffix: string;
    bookLink: string;
    whatsappLink: string;
    emptyFilter: string;
    items: Record<
      MassageService['id'],
      { name: string; description: string; whatsappText: string }
    >;
    voucher: {
      title: string;
      summary: string;
      cta: string;
      options: {
        'couple-neck-30': string;
        'couple-oil-60': string;
        'couple-oil-90': string;
      };
    };
  };
  studio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    expandHint: string;
    items: Record<
      StudioGalleryItem['id'],
      { label: string; title: string; description: string; alt?: string }
    >;
  };
  shop: {
    eyebrow: string;
    title: string;
    subtitle: string;
    reserveCta: string;
    bagButton: string;
    addedBadge: string;
    items: Record<
      ShopProduct['id'],
      { name: string; meta: string; badge: string; description: string }
    >;
    drawer: {
      title: string;
      subtitle: string;
      empty: string;
      total: string;
      pickupNote: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      submitBtn: string;
      whatsappBtn: string;
      confirmedTitle: string;
      confirmedText: string;
      clearBtn: string;
      removeItem: string;
    };
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaGoogle: string;
    ctaWhatsapp: string;
    socialEyebrow: string;
    socialTitle: string;
    socialSubtitle: string;
    instagramLabel: string;
    mapsLabel: string;
    savedBannerTitle: string;
    savedBannerClear: string;
  };
  modal: {
    title: string;
    subtitle: string;
    modeSingle: string;
    modeCouple: string;
    serviceLabel: string;
    durationLabel: string;
    dateLabel: string;
    timeLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    sundayNote: string;
    validationError: string;
    submitBtn: string;
    confirmedTitle: string;
    confirmedText: string;
    addCalendarBtn: string;
    sendWhatsappBtn: string;
    closeBtn: string;
  };
  footer: {
    contactTitle: string;
    telPrefix: string;
    whatsappPrefix: string;
    hoursTitle: string;
    hoursLine1: string;
    hoursLine2: string;
    seriousNote: string;
    imprint: string;
    privacy: string;
    copyright: string;
  };
  legal: {
    imprintTitle: string;
    imprintBody: string[];
    privacyTitle: string;
    privacyBody: string[];
    close: string;
  };
  lightbox: {
    previous: string;
    next: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationDict> = {
  de: {
    langLabel: 'Sprache wählen',
    nav: {
      techniques: 'Techniken',
      massages: 'Massagen & Preise',
      studio: 'Studio',
      shop: 'Shop',
      contact: 'Kontakt',
      book: 'Online buchen',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
    },
    hero: {
      eyebrow: 'Authentische Thai-Massage · Dresden-Pieschen',
      title: 'Authentische Thai-Massage in Dresden-Pieschen',
      subtitle:
        'Entdecken Sie traditionelle Thai-Massage, wohltuende Ganzkörpermassage, kräftige Sportmassage und entspannende Ölmassage in Dresden-Pieschen. Individuell auf Ihre Bedürfnisse abgestimmt – direkt in der Bürgerstraße 33.',
      ctaPrimary: 'Jetzt Termin buchen',
      ctaWhatsapp: 'WhatsApp Anfrage',
      trustRating: '4,9 bei Google',
      trustHours: 'Mo–Sa 09–19 Uhr',
      trustPets: 'Ab 35 €',
      trustSerious: 'Seriöse Thai-Massage',
      imageAlt: 'Authentischer Empfang von Thaihausmassage Dresden mit thailändischer Begrüßungsstatue, geschnitztem Holzmandala, Buddha-Altar und Zimmerpflanzen',
      imageCaption: 'Thaihausmassage · Bürgerstraße 33, Dresden-Pieschen',
    },
    techniques: {
      eyebrow: 'Tradition & Wirkung',
      title: 'So wirkt jede Behandlung',
      subtitle:
        'Jede Massage beginnt mit einem kurzen Gespräch über Ihre Beschwerden — ob tiefer Muskelzug oder sanfte Entspannung für Damen und Herren.',
      items: {
        acupressure: {
          title: 'Akupressur & Dehnung',
          description:
            'Traditionelle thailändische Handballen-Akupressur durch unsere erfahrenen Therapeutinnen — für Damen und Herren.',
          alt: 'Thailändische Masseurin bei traditioneller Rücken-Akupressur an einer Kundin',
        },
        'aroma-oil': {
          title: 'Warme Aromaöle',
          description:
            'Unsere Therapeutinnen massieren Damen und Herren mit angenehm erwärmtem Naturöl und ruhigen, tiefen Streichungen.',
          alt: 'Thailändische Masseurin bei einer warmen Ölmassage am Rücken eines männlichen Gastes',
        },
        'neck-head': {
          title: 'Nacken- & Kopfruhe',
          description:
            'Gezielte traditionelle Druckpunktmassage für Schultern, Nacken und Schläfen — sanft oder kräftig nach Wunsch.',
          alt: 'Thailändische Masseurin bei entspannender Nacken- und Kopfmassage einer Kundin',
        },
      },
    },
    massages: {
      title: 'Massagen & Preise',
      subtitle:
        'Transparente Preise ohne Überraschungen — wählen Sie Ihre passende Dauer.',
      filterLabel: 'Dauer filtern',
      filterAll: 'Alle',
      minSuffix: 'Min.',
      bookLink: 'Online buchen →',
      whatsappLink: 'WhatsApp',
      emptyFilter: 'Für diese Dauer sind aktuell keine Anwendungen hinterlegt.',
      items: {
        thaimassage: {
          name: 'Thaimassage',
          description:
            'Traditionelle thailändische Ganzkörpermassage mit Akupressur und Dehnung.',
          whatsappText: 'Hallo, ich möchte gerne eine Thaimassage buchen.',
        },
        'thai-oil': {
          name: 'Thailändische Ölmassage',
          description:
            'Kombiniert gezielte Thai-Akupressur mit warmem Aromaöl — ideal bei leichten Verspannungen (mittlerer Druck).',
          whatsappText: 'Hallo, ich möchte gerne eine Thailändische Ölmassage buchen.',
        },
        oil: {
          name: 'Entspannende Ölmassage',
          description:
            'Sanfte, fließende Streichungen mit warmem Naturöl für tiefe Erholung und gepflegte Haut (sanfter Druck).',
          whatsappText: 'Hallo, ich möchte gerne eine Ölmassage buchen.',
        },
        sport: {
          name: 'Sportmassage',
          description:
            'Kräftige Massage zur Lockerung beanspruchter Muskelpartien.',
          whatsappText: 'Hallo, ich möchte gerne eine Sportmassage buchen.',
        },
        'neck-back': {
          name: 'Nacken- & Rückenmassage',
          description:
            'Gezielte Linderung von Verspannungen im Schulter-, Nacken- und Rückenbereich.',
          whatsappText: 'Hallo, ich möchte gerne eine Nacken- und Rückenmassage buchen.',
        },
        'face-head': {
          name: 'Gesichts- & Kopfmassage',
          description:
            'Beruhigende Druckpunktmassage für Gesicht, Schläfen und Kopfhaut.',
          whatsappText: 'Hallo, ich möchte gerne eine Gesichts- und Kopfmassage buchen.',
        },
      },
      voucher: {
        title: 'Paar-Massagen & Geschenkgutscheine',
        summary:
          'Nacken- & Rückenmassage 30 Min. 70 € · Thailändische Ölmassage 60 Min. 110 € / 90 Min. 150 €',
        cta: 'Gutschein anfragen →',
        options: {
          'couple-neck-30': 'Paar Nacken- & Rückenmassage',
          'couple-oil-60': 'Paar Thailändische Ölmassage (60 Min.)',
          'couple-oil-90': 'Paar Thailändische Ölmassage (90 Min.)',
        },
      },
    },
    studio: {
      eyebrow: 'Über Ladda · Bürgerstraße 33',
      title: 'Unser Studio & Atmosphäre',
      subtitle:
        'Geschnitztes Teakholz, warmes Kerzenlicht und frisches Zimmergrün — ein ruhiger Rückzugsort mitten in Dresden-Pieschen.',
      expandHint: 'Foto vergrößern',
      items: {
        reception: {
          label: 'Eingang & Holzbogen',
          title: 'Eingang & Holzbogen',
          description:
            'Geschnitzter dunkler Thai-Holzbogen mit goldener Buddha-Maske, hängendem Farn und Blick auf das goldene Buddha-Gemälde.',
          alt: 'Geschnitzter dunkler Thai-Holzbogen mit goldener Buddha-Maske und hängendem Grün',
        },
        'lotus-room': {
          label: 'Behandlungsraum',
          title: 'Behandlungsraum',
          description:
            'Bodentiefe Vorhänge, petrolfarbene Liege mit Mäander-Decke, warmes Dämmerlicht und dezente Buddha-Beleuchtung.',
          alt: 'Ruhiger Behandlungsraum mit Vorhängen, petrolfarbener Massageliege und warmem Licht',
        },
        'quiet-corner': {
          label: 'Ruhe-Ecke',
          title: 'Ruhe-Ecke & Tempeldetail',
          description:
            'Elefanten-Wandbehang, Aquarium mit goldenem Buddha, kniende Begrüßungsstatue auf geschnitztem Elefanten und grüner Farn.',
          alt: 'Ruhe-Ecke mit Elefanten-Wandbehang, Aquarium, goldenem Buddha und Begrüßungsstatue',
        },
        candles: {
          label: 'Düfte & Kerzenlicht',
          title: 'Düfte & Kerzenlicht',
          description:
            'Reine Naturöle aus Lemongrass, Jasmin und Sesam sowie dezentes Bienenwachs-Kerzenlicht sorgen für wohltuende Ruhe.',
        },
        'personal-care': {
          label: 'Individueller Druck',
          title: 'Individueller Druck',
          description:
            'Vor jeder Sitzung stimmen wir Druckstärke und Schwerpunkte — sanft, mittel oder kräftig — genau auf Sie ab.',
        },
        'pet-friendly': {
          label: 'Haustierfreundlich',
          title: 'Haustierfreundlich',
          description:
            'Unsere lieben Studio-Katzen und unser ruhiges Aquarium gehören dazu — ruhige Hunde sind nach Absprache willkommen.',
        },
      },
    },
    shop: {
      eyebrow: 'Kleine Studio-Boutique',
      title: 'Für Zuhause — Kerzen, Öle, Seife & Schmuck',
      subtitle:
        'Entdecken Sie ausgewählte Düfte, Pflege und handgefertigten Schmuck direkt bei uns im Studio in der Bürgerstraße 33.',
      reserveCta: 'Im Studio vormerken →',
      bagButton: 'Merkliste',
      addedBadge: 'gemerkt',
      items: {
        'candle-lemongrass': {
          name: 'Duftkerzen Lemongrass',
          meta: 'Sojawachs · Handgegossen',
          badge: 'Sojawachs',
          description: 'Warme Sojawachskerzen mit frischem Zitronengras-Duft für ruhige Abende.',
        },
        'oil-jasmine': {
          name: 'Aromaöle Jasmin & Sesam',
          meta: 'Naturbelassen · Pflegeöl',
          badge: '100 % Natur',
          description: 'Hautpflegende Naturöle mit feinem Jasminextrakt für wohltuende Rituale.',
        },
        'soap-herbal': {
          name: 'Handgemachte Kräuterseife',
          meta: 'Ingwer & Limette',
          badge: 'Handarbeit',
          description: 'Kaltgesiedete Seifenstücke mit belebendem Kräuter- und Limettenduft.',
        },
        'jewelry-thai': {
          name: 'Handgefertigter Schmuck',
          meta: 'Messing & Natursteine',
          badge: 'Unikate',
          description: 'Feine Armreifen, Perlenketten und Ohrringe im zeitlosen thailändischen Stil.',
        },
      },
      drawer: {
        title: 'Im Studio vormerken',
        subtitle: 'Entdecken und erwerben Sie Ihre Auswahl direkt vor Ort in der Bürgerstraße 33.',
        empty: 'Noch keine Artikel auf Ihrer Merkliste.',
        total: 'Ausgewählte Stücke',
        pickupNote: 'Unverbindliche Vormerkung zur Ansicht während unserer Öffnungszeiten (Mo–Sa 09:00–19:00).',
        nameLabel: 'Ihr Name',
        namePlaceholder: 'z. B. Anna Weber',
        phoneLabel: 'Telefon oder WhatsApp',
        phonePlaceholder: 'z. B. 0176 / ...',
        submitBtn: 'Auswahl vormerken',
        whatsappBtn: 'Per WhatsApp anfragen',
        confirmedTitle: 'Auswahl vorgemerkt',
        confirmedText: 'Vielen Dank! Ihre Auswahl ist lokal gespeichert. Schauen Sie gerne im Studio vorbei, um die Stücke persönlich anzusehen.',
        clearBtn: 'Liste leeren',
        removeItem: 'Entfernen',
      },
    },
    booking: {
      eyebrow: 'Persönliche Betreuung · Mo–Sa 09:00–19:00 Uhr',
      title: 'Jetzt direkt Ihren Termin sichern',
      subtitle:
        'Schreiben Sie mir kurz per WhatsApp, rufen Sie an oder buchen Sie direkt über Google — ich nehme mir Zeit für Sie und berate Sie gerne persönlich.',
      ctaGoogle: 'Jetzt online buchen',
      ctaWhatsapp: 'WhatsApp öffnen',
      socialEyebrow: 'Community & Einblicke',
      socialTitle: 'Folgen & Bewerten',
      socialSubtitle:
        'Aktuelle Einblicke aus unserem Studio, neue Düfte und freie Last-Minute-Termine finden Sie auf Instagram und Google.',
      instagramLabel: 'Instagram · @thaihausmassage.dresden',
      mapsLabel: 'Google Maps & Bewertungen (4,9 ★)',
      savedBannerTitle: 'Ihre letzte Terminanfrage',
      savedBannerClear: 'Ausblenden',
    },
    modal: {
      title: 'Termin anfragen',
      subtitle: 'Wählen Sie Behandlung, Dauer und Ihren Wunschtermin. Wir bestätigen schnellstmöglich persönlich.',
      modeSingle: 'Einzelmassage',
      modeCouple: 'Paar / Gutschein',
      serviceLabel: 'Behandlung',
      durationLabel: 'Dauer & Preis',
      dateLabel: 'Wunschdatum',
      timeLabel: 'Uhrzeit',
      nameLabel: 'Ihr Name',
      namePlaceholder: 'Vor- und Nachname',
      contactLabel: 'Telefon oder E-Mail',
      contactPlaceholder: 'z. B. 0176 / ... oder E-Mail',
      noteLabel: 'Wünsche / Hinweis (optional)',
      notePlaceholder: 'z. B. sanfter Druck, Nackenfokus, ruhiger Hund dabei',
      sundayNote: 'Sonntagstermine vergeben wir gerne nach persönlicher Vereinbarung.',
      validationError: 'Bitte geben Sie Ihren Namen, eine Kontaktmöglichkeit sowie ein Datum an.',
      submitBtn: 'Anfrage speichern & fortfahren',
      confirmedTitle: 'Terminwunsch vorgemerkt',
      confirmedText:
        'Ihre Anfrage wurde in diesem Browser gespeichert. Für eine sofortige Bestätigung senden Sie den Termin gerne direkt per WhatsApp oder tragen Sie ihn in Ihren Google Kalender ein.',
      addCalendarBtn: 'In Google Kalender merken',
      sendWhatsappBtn: 'Per WhatsApp bestätigen',
      closeBtn: 'Schließen',
    },
    footer: {
      contactTitle: 'Kontakt & Termin',
      telPrefix: 'Tel',
      whatsappPrefix: 'WhatsApp',
      hoursTitle: 'Öffnungszeiten',
      hoursLine1: 'Mo–Sa 09:00–19:00 Uhr',
      hoursLine2: 'Sonntag nach Vereinbarung',
      seriousNote: 'Seriöse Thai-Massage (keine Erotik)',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
      copyright: '© 2026 Thaihausmassage Dresden',
    },
    legal: {
      imprintTitle: 'Impressum',
      imprintBody: [
        'Thaihausmassage Dresden',
        'Bürgerstraße 33, 01127 Dresden (Pieschen)',
        'Telefon: 0351 / 27806674 · WhatsApp: 0176 / 46195584',
        'Hinweis: Wir bieten ausschließlich seriöse, traditionelle thailändische Massage- und Entspannungsbehandlungen an (keine Erotik).',
      ],
      privacyTitle: 'Datenschutz',
      privacyBody: [
        'Der Schutz Ihrer persönlichen Daten ist uns wichtig. Ihre Angaben in diesem Browser (Terminanfragen und Shop-Reservierungen) werden ausschließlich lokal auf Ihrem Gerät gespeichert.',
        'Erst wenn Sie aktiv auf „WhatsApp öffnen“ oder „In Google Kalender merken“ klicken, verlassen Sie diese Website und übermitteln die von Ihnen vorbereitete Nachricht an den jeweiligen Dienst.',
        'Bei Fragen zur Datenverarbeitung erreichen Sie uns telefonisch unter 0351 / 27806674.',
      ],
      close: 'Schließen',
    },
    lightbox: {
      previous: 'Vorheriges Foto',
      next: 'Nächstes Foto',
      close: 'Schließen',
    },
  },
  en: {
    langLabel: 'Select language',
    nav: {
      techniques: 'Techniques',
      massages: 'Massages & Prices',
      studio: 'Studio',
      shop: 'Shop',
      contact: 'Contact',
      book: 'Book Online',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'Authentic Thai Massage · Dresden-Pieschen',
      title: 'Authentic Thai Massage in Dresden-Pieschen',
      subtitle:
        'Discover traditional Thai massage, soothing full-body massage, firm sports massage, and warm oil massage in Dresden-Pieschen. Tailored to your needs — right at Bürgerstraße 33.',
      ctaPrimary: 'Book appointment',
      ctaWhatsapp: 'WhatsApp Inquiry',
      trustRating: '4.9 on Google',
      trustHours: 'Mon–Sat 09:00–19:00',
      trustPets: 'From €35',
      trustSerious: 'Traditional Thai Massage',
      imageAlt: 'Authentic Thaihausmassage Dresden reception with traditional Thai greeting statue, carved wooden mandala, Buddha altar, and lush indoor plants',
      imageCaption: 'Thaihausmassage · Bürgerstraße 33, Dresden-Pieschen',
    },
    techniques: {
      eyebrow: 'Tradition & Effect',
      title: 'How every treatment works',
      subtitle:
        'Every massage begins with a brief consultation about your needs — whether deep muscular release or gentle calm for all guests.',
      items: {
        acupressure: {
          title: 'Acupressure & Stretching',
          description:
            'Traditional Thai palm acupressure performed by our female therapists — welcoming both women and men.',
          alt: 'Female Thai therapist performing traditional back acupressure on a female guest',
        },
        'aroma-oil': {
          title: 'Warm Aroma Oils',
          description:
            'Our female therapists massage women and men with warmed natural herbal oils and calm, flowing strokes.',
          alt: 'Female Thai therapist performing a warm oil back massage on a male guest',
        },
        'neck-head': {
          title: 'Neck & Head Calm',
          description:
            'Focused traditional pressure-point relief for shoulders, neck, and temples — tailored gently or firmly.',
          alt: 'Female Thai therapist performing a soothing neck and head massage on a female guest',
        },
      },
    },
    massages: {
      title: 'Massages & Prices',
      subtitle:
        'Transparent pricing with no surprises — choose your preferred duration.',
      filterLabel: 'Filter by duration',
      filterAll: 'All',
      minSuffix: 'min',
      bookLink: 'Book online →',
      whatsappLink: 'WhatsApp',
      emptyFilter: 'No treatments are currently listed for this duration.',
      items: {
        thaimassage: {
          name: 'Thai Massage',
          description:
            'Traditional full-body Thai massage combining acupressure and assisted stretching.',
          whatsappText: 'Hello, I would like to book a Thai Massage.',
        },
        'thai-oil': {
          name: 'Thai Oil Massage',
          description:
            'Combines focused Thai acupressure with warm aromatic oil — ideal for light tension (medium pressure).',
          whatsappText: 'Hello, I would like to book a Thai Oil Massage.',
        },
        oil: {
          name: 'Relaxing Oil Massage',
          description:
            'Gentle, flowing strokes with warm natural oil for deep calm and nourished skin (soft pressure).',
          whatsappText: 'Hello, I would like to book a Relaxing Oil Massage.',
        },
        sport: {
          name: 'Sports Massage',
          description:
            'Firm, targeted massage to loosen overworked muscles.',
          whatsappText: 'Hello, I would like to book a Sports Massage.',
        },
        'neck-back': {
          name: 'Neck & Back Massage',
          description:
            'Focused relief for tension across shoulders, neck, and back.',
          whatsappText: 'Hello, I would like to book a Neck & Back Massage.',
        },
        'face-head': {
          name: 'Face & Head Massage',
          description:
            'Calming pressure-point massage for face, temples, and scalp.',
          whatsappText: 'Hello, I would like to book a Face & Head Massage.',
        },
      },
      voucher: {
        title: 'Couples Massages & Gift Vouchers',
        summary:
          'Neck & Back Massage 30 min €70 · Thai Oil Massage 60 min €110 / 90 min €150',
        cta: 'Request voucher →',
        options: {
          'couple-neck-30': 'Couples Neck & Back Massage',
          'couple-oil-60': 'Couples Thai Oil Massage (60 min)',
          'couple-oil-90': 'Couples Thai Oil Massage (90 min)',
        },
      },
    },
    studio: {
      eyebrow: 'About Ladda · Bürgerstraße 33',
      title: 'Our Studio & Atmosphere',
      subtitle:
        'Carved teakwood, warm candlelight, and lush greenery — a quiet sanctuary in the heart of Dresden-Pieschen.',
      expandHint: 'View larger photo',
      items: {
        reception: {
          label: 'Carved Archway',
          title: 'Carved Thai Archway',
          description:
            'Intricate dark carved wooden pediment crowned with a golden Buddha mask, hanging fern garlands, and a warm Buddha diptych inside.',
          alt: 'Dark carved Thai doorway arch with golden Buddha mask and cascading green ferns',
        },
        'lotus-room': {
          label: 'Treatment Room',
          title: 'Treatment Room',
          description:
            'Floor-to-ceiling taupe curtains, teal massage bed with Greek-key throw, warm ambient glow, and sculpted Buddha wall light.',
          alt: 'Calm curtained treatment room with teal massage bed and soft amber lighting',
        },
        'quiet-corner': {
          label: 'Quiet Corner',
          title: 'Sanctuary Corner',
          description:
            'Navy elephant tapestry, softly lit aquarium with jeweled golden Buddha, kneeling greeting statue on carved wooden elephant, and trailing ivy.',
          alt: 'Tranquil corner with elephant tapestry, aquarium, golden Buddha, and greeting statue',
        },
        candles: {
          label: 'Scents & Candlelight',
          title: 'Scents & Candlelight',
          description:
            'Pure lemongrass, jasmine, and sesame oils paired with soft beeswax candlelight create effortless stillness.',
        },
        'personal-care': {
          label: 'Tailored Pressure',
          title: 'Tailored Pressure',
          description:
            'Before each session, we tailor pressure and focus areas — gentle, medium, or firm — to your body.',
        },
        'pet-friendly': {
          label: 'Pet-friendly',
          title: 'Pet-friendly',
          description:
            'Our gentle studio cats and peaceful fish tank are part of the calm atmosphere — quiet dogs are welcome by arrangement.',
        },
      },
    },
    shop: {
      eyebrow: 'Studio Boutique',
      title: 'For Home — Candles, Oils, Soap & Jewelry',
      subtitle:
        'Explore curated scents, natural body care, and handcrafted jewelry available directly at our studio on Bürgerstraße 33.',
      reserveCta: 'Ask in studio →',
      bagButton: 'Saved items',
      addedBadge: 'saved',
      items: {
        'candle-lemongrass': {
          name: 'Lemongrass Scented Candles',
          meta: 'Soy wax · Hand-poured',
          badge: 'Soy wax',
          description: 'Warm soy wax candles infused with crisp lemongrass for peaceful evenings.',
        },
        'oil-jasmine': {
          name: 'Jasmine & Sesame Oils',
          meta: 'Natural · Aromatic oil',
          badge: '100% Natural',
          description: 'Nourishing natural oils with delicate jasmine blossom for daily calm rituals.',
        },
        'soap-herbal': {
          name: 'Handmade Herbal Soap',
          meta: 'Ginger & lime',
          badge: 'Artisan',
          description: 'Small-batch cold-process bars scented with fresh ginger and lime.',
        },
        'jewelry-thai': {
          name: 'Handcrafted Jewelry',
          meta: 'Brass & natural stone',
          badge: 'Curated',
          description: 'Delicate bracelets, beaded strands, and earrings with timeless Thai detail.',
        },
      },
      drawer: {
        title: 'Studio Wishlist',
        subtitle: 'View and inquire about your favorite pieces directly at Bürgerstraße 33.',
        empty: 'No items saved yet. Browse candles, oils, soap, or jewelry.',
        total: 'Selected pieces',
        pickupNote: 'No-obligation wishlist to explore in person during opening hours (Mon–Sat 09:00–19:00).',
        nameLabel: 'Your name',
        namePlaceholder: 'e.g. Anna Weber',
        phoneLabel: 'Phone or WhatsApp',
        phonePlaceholder: 'e.g. +49 176 ...',
        submitBtn: 'Save wishlist',
        whatsappBtn: 'Ask via WhatsApp',
        confirmedTitle: 'Selection noted',
        confirmedText: 'Thank you! Your selection is saved locally. Feel free to stop by the studio to see these pieces in person.',
        clearBtn: 'Clear list',
        removeItem: 'Remove',
      },
    },
    booking: {
      eyebrow: 'Personal Care · Mon–Sat 09:00–19:00',
      title: 'Reserve your appointment today',
      subtitle:
        'Send a brief WhatsApp message, give us a call, or book directly via Google — we take the time to advise you personally.',
      ctaGoogle: 'Book online now',
      ctaWhatsapp: 'Open WhatsApp',
      socialEyebrow: 'Community & Updates',
      socialTitle: 'Follow & Review',
      socialSubtitle:
        'Find studio glimpses, seasonal scents, and last-minute openings on Instagram and Google.',
      instagramLabel: 'Instagram · @thaihausmassage.dresden',
      mapsLabel: 'Google Maps & Reviews (4.9 ★)',
      savedBannerTitle: 'Your latest appointment request',
      savedBannerClear: 'Dismiss',
    },
    modal: {
      title: 'Request an appointment',
      subtitle: 'Choose your treatment, duration, and preferred time. We will confirm personally as soon as possible.',
      modeSingle: 'Individual',
      modeCouple: 'Couple / Voucher',
      serviceLabel: 'Treatment',
      durationLabel: 'Duration & price',
      dateLabel: 'Preferred date',
      timeLabel: 'Time',
      nameLabel: 'Your name',
      namePlaceholder: 'Full name',
      contactLabel: 'Phone or email',
      contactPlaceholder: 'e.g. +49 176 ... or email',
      noteLabel: 'Notes / preferences (optional)',
      notePlaceholder: 'e.g. gentle pressure, neck focus, calm dog',
      sundayNote: 'Sunday appointments are available by personal arrangement.',
      validationError: 'Please enter your name, contact details, and preferred date.',
      submitBtn: 'Save request & continue',
      confirmedTitle: 'Appointment request noted',
      confirmedText:
        'Your request has been saved in this browser. For instant confirmation, send the details via WhatsApp or save it to your Google Calendar.',
      addCalendarBtn: 'Add to Google Calendar',
      sendWhatsappBtn: 'Confirm via WhatsApp',
      closeBtn: 'Close',
    },
    footer: {
      contactTitle: 'Contact & Booking',
      telPrefix: 'Tel',
      whatsappPrefix: 'WhatsApp',
      hoursTitle: 'Opening Hours',
      hoursLine1: 'Mon–Sat 09:00–19:00',
      hoursLine2: 'Sunday by appointment',
      seriousNote: 'Traditional Thai Massage (strictly non-erotic)',
      imprint: 'Imprint',
      privacy: 'Privacy',
      copyright: '© 2026 Thaihausmassage Dresden',
    },
    legal: {
      imprintTitle: 'Imprint',
      imprintBody: [
        'Thaihausmassage Dresden',
        'Bürgerstraße 33, 01127 Dresden (Pieschen), Germany',
        'Phone: 0351 / 27806674 · WhatsApp: 0176 / 46195584',
        'Notice: We exclusively offer professional, traditional Thai massage and relaxation treatments (strictly non-erotic).',
      ],
      privacyTitle: 'Privacy Policy',
      privacyBody: [
        'Protecting your personal data matters to us. Appointment requests and studio shop reservations entered here are stored solely inside your own browser.',
        'Only when you actively choose to open WhatsApp or Google Calendar is your prepared message handed off to that external service.',
        'For any questions, reach us directly at 0351 / 27806674.',
      ],
      close: 'Close',
    },
    lightbox: {
      previous: 'Previous photo',
      next: 'Next photo',
      close: 'Close',
    },
  },
  th: {
    langLabel: 'เลือกภาษา',
    nav: {
      techniques: 'เทคนิคการนวด',
      massages: 'นวดและราคา',
      studio: 'สตูดิโอ',
      shop: 'ร้านค้า',
      contact: 'ติดต่อ',
      book: 'จองออนไลน์',
      openMenu: 'เปิดเมนู',
      closeMenu: 'ปิดเมนู',
    },
    hero: {
      eyebrow: 'นวดไทยแท้ · เดรสเดน-พีเชน',
      title: 'นวดแผนไทยแท้ในเดรสเดน-พีเชน',
      subtitle:
        'สัมผัสนวดแผนไทย นวดผ่อนคลายทั่วตัว นวดสปอร์ต และนวดน้ำมันอุ่นที่เดรสเดน-พีเชน ปรับน้ำหนักมือตามความต้องการของคุณ ที่ Bürgerstraße 33',
      ctaPrimary: 'จองคิวตอนนี้',
      ctaWhatsapp: 'สอบถามทาง WhatsApp',
      trustRating: '4.9 บน Google',
      trustHours: 'จันทร์–เสาร์ 09:00–19:00',
      trustPets: 'เริ่มต้น 35 €',
      trustSerious: 'นวดไทยแท้เพื่อสุขภาพ',
      imageAlt: 'มุมต้อนรับแท้ของ Thaihausmassage เดรสเดน พร้อมรูปปั้นเทพพนมไหว้ มันดาลาไม้แกะสลัก หิ้งพระ และต้นไม้สีเขียว',
      imageCaption: 'Thaihausmassage · Bürgerstraße 33, Dresden-Pieschen',
    },
    techniques: {
      eyebrow: 'ศาสตร์และคุณประโยชน์',
      title: 'ผลลัพธ์จากทุกการดูแล',
      subtitle:
        'ทุกการนวดเริ่มต้นด้วยการพูดคุยสั้น ๆ เกี่ยวกับอาการของคุณ ไม่ว่าจะเป็นการคลายกล้ามเนื้อส่วนลึกหรือการผ่อนคลายอย่างอ่อนโยน',
      items: {
        acupressure: {
          title: 'กดจุดและยืดเส้น',
          description:
            'การนวดกดจุดแผนไทยโดยหมอนวดหญิงผู้ชำนาญ ต้อนรับทั้งลูกค้าหญิงและชาย',
          alt: 'หมอนวดหญิงชาวไทยกำลังนวดกดจุดหลังแผนไทยให้ลูกค้าหญิง',
        },
        'aroma-oil': {
          title: 'น้ำมันอโรมาอุ่น',
          description:
            'นวดผ่อนคลายด้วยน้ำมันสมุนไพรธรรมชาติอุ่นโดยหมอนวดหญิง สำหรับทั้งผู้หญิงและผู้ชาย',
          alt: 'หมอนวดหญิงชาวไทยกำลังนวดน้ำมันอุ่นบริเวณหลังให้ลูกค้าชาย',
        },
        'neck-head': {
          title: 'คลายบ่า คอ และศีรษะ',
          description:
            'กดจุดแผนไทยเน้นคลายความเมื่อยล้าบริเวณบ่า คอ และขมับ ปรับน้ำหนักมือได้ตามต้องการ',
          alt: 'หมอนวดหญิงชาวไทยกำลังนวดคอและศีรษะให้ลูกค้าหญิง',
        },
      },
    },
    massages: {
      title: 'นวดและราคา',
      subtitle: 'ราคาชัดเจนโปร่งใส เลือกเวลาที่เหมาะกับคุณ',
      filterLabel: 'เลือกตามระยะเวลา',
      filterAll: 'ทั้งหมด',
      minSuffix: 'นาที',
      bookLink: 'จองออนไลน์ →',
      whatsappLink: 'WhatsApp',
      emptyFilter: 'ยังไม่มีรายการสำหรับระยะเวลานี้',
      items: {
        thaimassage: {
          name: 'นวดแผนไทย',
          description: 'การนวดแผนไทยทั่วเรือนร่างด้วยการกดจุดและยืดเหยียด',
          whatsappText: 'สวัสดีค่ะ ต้องการจองนวดแผนไทย',
        },
        'thai-oil': {
          name: 'นวดน้ำมันไทย',
          description: 'ผสานการกดจุดแผนไทยกับน้ำมันอโรมาอุ่น เหมาะสำหรับคลายอาการตึง (น้ำหนักปานกลาง)',
          whatsappText: 'สวัสดีค่ะ ต้องการจองนวดน้ำมันไทย',
        },
        oil: {
          name: 'นวดน้ำมันผ่อนคลาย',
          description: 'ลูบไล้เบา ๆ อย่างนุ่มนวลด้วยน้ำมันธรรมชาติอุ่นเพื่อความผ่อนคลายลึก (น้ำหนักเบา)',
          whatsappText: 'สวัสดีค่ะ ต้องการจองนวดน้ำมันอโรมา',
        },
        sport: {
          name: 'นวดสปอร์ต',
          description: 'การนวดน้ำหนักปานกลางถึงแรงเพื่อคลายกล้ามเนื้อที่ใช้งานหนัก',
          whatsappText: 'สวัสดีค่ะ ต้องการจองนวดสปอร์ต',
        },
        'neck-back': {
          name: 'นวดคอและหลัง',
          description: 'บรรเทาอาการปวดตึงบริเวณไหล่ คอ และหลังอย่างตรงจุด',
          whatsappText: 'สวัสดีค่ะ ต้องการจองนวดคอและหลัง',
        },
        'face-head': {
          name: 'นวดหน้าและศีรษะ',
          description: 'กดจุดผ่อนคลายบริเวณใบหน้า ขมับ และหนังศีรษะ',
          whatsappText: 'สวัสดีค่ะ ต้องการจองนวดหน้าและศีรษะ',
        },
      },
      voucher: {
        title: 'นวดคู่รักและบัตรของขวัญ',
        summary:
          'นวดคอและหลัง 30 นาที 70 € · นวดน้ำมันไทย 60 นาที 110 € / 90 นาที 150 €',
        cta: 'สอบถามบัตรของขวัญ →',
        options: {
          'couple-neck-30': 'นวดคู่ คอและหลัง',
          'couple-oil-60': 'นวดคู่ น้ำมันไทย (60 นาที)',
          'couple-oil-90': 'นวดคู่ น้ำมันไทย (90 นาที)',
        },
      },
    },
    studio: {
      eyebrow: 'เกี่ยวกับ Ladda · Bürgerstraße 33',
      title: 'สตูดิโอและบรรยากาศของเรา',
      subtitle:
        'งานไม้สักแกะสลัก แสงเทียนอบอุ่น และต้นไม้สีเขียว — มุมพักใจอันเงียบสงบใจกลางเดรสเดน-พีเชน',
      expandHint: 'ดูภาพขนาดใหญ่',
      items: {
        reception: {
          label: 'ซุ้มไม้แกะสลัก',
          title: 'ซุ้มประตูไม้แกะสลักไทย',
          description: 'ซุ้มไม้แกะสลักสีเข้มประดับเศียรพระพุทธรูปสีทองและเฟิร์นห้อย มองเห็นภาพพระพุทธรูปด้านใน',
          alt: 'ซุ้มประตูไม้แกะสลักไทยพร้อมเศียรพระพุทธรูปทองคำและต้นเฟิร์น',
        },
        'lotus-room': {
          label: 'ห้องนวด',
          title: 'ห้องนวดบรรยากาศอบอุ่น',
          description: 'ผ้าม่านสีเทาอุ่น เตียงนวดสีเขียวเทอร์ควอยซ์ แสงไฟสลัว และเศียรพระพุทธรูปทองคำ',
          alt: 'ห้องนวดพร้อมผ้าม่าน เตียงนวดสีเขียวอมฟ้า และแสงไฟอบอุ่น',
        },
        'quiet-corner': {
          label: 'มุมสงบ',
          title: 'มุมพักและศิลปะไทย',
          description: 'ผ้าแขวนลายช้าง ตู้ปลากับพระพุทธรูปทอง รูปปั้นเทพพนมบนช้างไม้แกะสลัก และไม้เลื้อยสีเขียว',
          alt: 'มุมสงบพร้อมผ้าลายช้าง ตู้ปลา พระพุทธรูปทอง และรูปปั้นไหว้',
        },
        candles: {
          label: 'กลิ่นหอมและเทียน',
          title: 'กลิ่นหอมและแสงเทียน',
          description: 'น้ำมันตะไคร้ มะลิ และงาบริสุทธิ์พร้อมแสงเทียนไขผึ้งอันอ่อนโยน',
        },
        'personal-care': {
          label: 'ปรับน้ำหนักมือได้',
          title: 'น้ำหนักมือตามความต้องการ',
          description: 'เราปรับน้ำหนักมือและจุดเน้น — เบา ปานกลาง หรือแรง — ให้เหมาะกับคุณทุกครั้ง',
        },
        'pet-friendly': {
          label: 'เป็นมิตรกับสัตว์เลี้ยง',
          title: 'ต้อนรับสัตว์เลี้ยง',
          description: 'น้องแมวประจำสตูดิโอและตู้ปลาแสนสงบช่วยสร้างบรรยากาศอบอุ่น สุนัขที่เรียบร้อยเข้ามาได้เมื่อแจ้งล่วงหน้า',
        },
      },
    },
    shop: {
      eyebrow: 'บูติกเล็ก ๆ ในสตูดิโอ',
      title: 'สำหรับที่บ้าน — เทียน น้ำมัน สบู่ทำมือ และเครื่องประดับ',
      subtitle: 'เลือกชมกลิ่นหอม ผลิตภัณฑ์ดูแลผิว และเครื่องประดับทำมือได้ที่สตูดิโอ Bürgerstraße 33',
      reserveCta: 'สอบถามที่สตูดิโอ →',
      bagButton: 'รายการที่สนใจ',
      addedBadge: 'บันทึกแล้ว',
      items: {
        'candle-lemongrass': {
          name: 'เทียนหอมตะไคร้',
          meta: 'ไขถั่วเหลือง · ทำมือ',
          badge: 'ไขถั่วเหลือง',
          description: 'เทียนไขถั่วเหลืองหอมละมุนกลิ่นตะไคร้สดชื่นสำหรับช่วงเวลาพักผ่อน',
        },
        'oil-jasmine': {
          name: 'น้ำมันอโรมามะลิและงา',
          meta: 'ธรรมชาติ 100%',
          badge: 'ธรรมชาติ',
          description: 'น้ำมันงาบำรุงผิวผสานกลิ่นดอกมะลิหอมอ่อนโยน',
        },
        'soap-herbal': {
          name: 'สบู่สมุนไพรทำมือ',
          meta: 'ขิงและมะนาว',
          badge: 'งานคราฟต์',
          description: 'สบู่สมุนไพรสูตรธรรมชาติกลิ่นขิงและมะนาวสดชื่น',
        },
        'jewelry-thai': {
          name: 'เครื่องประดับทำมือ',
          meta: 'ทองเหลืองและหินธรรมชาติ',
          badge: 'คัดสรรพิเศษ',
          description: 'กำไล สร้อยลูกปัด และต่างหูงานทำมือสไตล์ไทยอันประณีต',
        },
      },
      drawer: {
        title: 'รายการที่สนใจ',
        subtitle: 'แวะชมและสอบถามสินค้าได้โดยตรงที่ Bürgerstraße 33',
        empty: 'ยังไม่ได้เลือกรายการ เลือกเทียน น้ำมัน สบู่ หรือเครื่องประดับ',
        total: 'จำนวนรายการ',
        pickupNote: 'บันทึกเพื่อแวะชมได้ที่สตูดิโอช่วงจันทร์–เสาร์ 09:00–19:00 น.',
        nameLabel: 'ชื่อของคุณ',
        namePlaceholder: 'ชื่อผู้ติดต่อ',
        phoneLabel: 'โทรศัพท์หรือ WhatsApp',
        phonePlaceholder: 'เช่น 0176 / ...',
        submitBtn: 'บันทึกรายการที่สนใจ',
        whatsappBtn: 'สอบถามทาง WhatsApp',
        confirmedTitle: 'บันทึกรายการแล้ว',
        confirmedText: 'ขอบคุณค่ะ สามารถแวะมาชมสินค้าจริงได้ที่สตูดิโอเลย',
        clearBtn: 'ล้างรายการ',
        removeItem: 'ลบ',
      },
    },
    booking: {
      eyebrow: 'ดูแลส่วนตัว · จันทร์–เสาร์ 09:00–19:00 น.',
      title: 'จองคิวเวลาของคุณวันนี้',
      subtitle:
        'ส่งข้อความสั้น ๆ ทาง WhatsApp โทรหาเรา หรือจองผ่าน Google เรายินดีให้คำปรึกษาอย่างใส่ใจ',
      ctaGoogle: 'จองออนไลน์ตอนนี้',
      ctaWhatsapp: 'เปิด WhatsApp',
      socialEyebrow: 'ข่าวสารและรีวิว',
      socialTitle: 'ติดตามและให้คะแนน',
      socialSubtitle: 'ชมภาพบรรยากาศ กลิ่นใหม่ และคิวว่างล่าสุดได้ทาง Instagram และ Google',
      instagramLabel: 'Instagram · @thaihausmassage.dresden',
      mapsLabel: 'Google Maps และรีวิว (4.9 ★)',
      savedBannerTitle: 'คำขอจองล่าสุดของคุณ',
      savedBannerClear: 'ซ่อน',
    },
    modal: {
      title: 'ขอจองคิวนวด',
      subtitle: 'เลือกประเภทการนวด ระยะเวลา และวันเวลาที่ต้องการ เราจะรีบยืนยันให้โดยเร็ว',
      modeSingle: 'นวดเดี่ยว',
      modeCouple: 'นวดคู่ / ของขวัญ',
      serviceLabel: 'ประเภทการนวด',
      durationLabel: 'ระยะเวลาและราคา',
      dateLabel: 'วันที่ต้องการ',
      timeLabel: 'เวลา',
      nameLabel: 'ชื่อของคุณ',
      namePlaceholder: 'ชื่อ - นามสกุล',
      contactLabel: 'โทรศัพท์หรืออีเมล',
      contactPlaceholder: 'เช่น 0176 / ... หรืออีเมล',
      noteLabel: 'ความต้องการเพิ่มเติม (ไม่บังคับ)',
      notePlaceholder: 'เช่น น้ำหนักเบา เน้นคอ บ่า',
      sundayNote: 'วันอาทิตย์รับนัดล่วงหน้าเป็นกรณีพิเศษ',
      validationError: 'กรุณากรอกชื่อ ข้อมูลติดต่อ และวันที่ต้องการ',
      submitBtn: 'บันทึกคำขอจอง',
      confirmedTitle: 'บันทึกคำขอจองแล้ว',
      confirmedText: 'คำขอของคุณถูกบันทึกไว้ในเบราว์เซอร์นี้ กดยืนยันผ่าน WhatsApp หรือบันทึกลง Google Calendar ได้เลย',
      addCalendarBtn: 'เพิ่มใน Google Calendar',
      sendWhatsappBtn: 'ยืนยันผ่าน WhatsApp',
      closeBtn: 'ปิด',
    },
    footer: {
      contactTitle: 'ติดต่อและจองคิว',
      telPrefix: 'โทร',
      whatsappPrefix: 'WhatsApp',
      hoursTitle: 'เวลาเปิดบริการ',
      hoursLine1: 'จันทร์–เสาร์ 09:00–19:00 น.',
      hoursLine2: 'วันอาทิตย์ตามนัดหมาย',
      seriousNote: 'นวดแผนไทยเพื่อสุขภาพเท่านั้น (ไม่มีบริการทางเพศ)',
      imprint: 'ข้อมูลติดต่อ',
      privacy: 'ความเป็นส่วนตัว',
      copyright: '© 2026 Thaihausmassage Dresden',
    },
    legal: {
      imprintTitle: 'ข้อมูลติดต่อ (Impressum)',
      imprintBody: [
        'Thaihausmassage Dresden',
        'Bürgerstraße 33, 01127 Dresden (Pieschen)',
        'โทรศัพท์: 0351 / 27806674 · WhatsApp: 0176 / 46195584',
        'หมายเหตุ: ให้บริการเฉพาะการนวดแผนไทยเพื่อสุขภาพและการผ่อนคลายอย่างสุภาพเท่านั้น',
      ],
      privacyTitle: 'นโยบายความเป็นส่วนตัว',
      privacyBody: [
        'ข้อมูลการจองและรายการสินค้าที่คุณกรอกจะถูกจัดเก็บไว้เฉพาะในเบราว์เซอร์ของคุณเท่านั้น',
        'ข้อมูลจะถูกส่งไปยัง WhatsApp หรือ Google Calendar ก็ต่อเมื่อคุณกดปุ่มเปิดบริการนั้นด้วยตนเอง',
      ],
      close: 'ปิด',
    },
    lightbox: {
      previous: 'ภาพก่อนหน้า',
      next: 'ภาพถัดไป',
      close: 'ปิด',
    },
  },
  cs: {
    langLabel: 'Vybrat jazyk',
    nav: {
      techniques: 'Techniky',
      massages: 'Masáže & Ceny',
      studio: 'Studio',
      shop: 'Obchod',
      contact: 'Kontakt',
      book: 'Rezervovat',
      openMenu: 'Otevřít menu',
      closeMenu: 'Zavřít menu',
    },
    hero: {
      eyebrow: 'Autentická thajská masáž · Drážďany-Pieschen',
      title: 'Autentická thajská masáž v Drážďanech-Pieschen',
      subtitle:
        'Objevte tradiční thajskou masáž, celotělovou masáž, intenzivní sportovní masáž a teplou olejovou masáž v Drážďanech-Pieschen. Na míru vašim potřebám — na adrese Bürgerstraße 33.',
      ctaPrimary: 'Rezervovat termín',
      ctaWhatsapp: 'Dotaz přes WhatsApp',
      trustRating: '4,9 na Google',
      trustHours: 'Po–So 09:00–19:00',
      trustPets: 'Od 35 €',
      trustSerious: 'Seriózní thajská masáž',
      imageAlt: 'Autentická recepce Thaihausmassage Drážďany s thajskou sochou, vyřezávanou mandalou, oltářem Buddhy a zelenými rostlinami',
      imageCaption: 'Thaihausmassage · Bürgerstraße 33, Drážďany-Pieschen',
    },
    techniques: {
      eyebrow: 'Tradice & účinek',
      title: 'Jak každé ošetření působí',
      subtitle:
        'Každá masáž začíná krátkým rozhovorem o vašich potřebách — ať už jde o hluboké uvolnění svalů nebo jemnou relaxaci.',
      items: {
        acupressure: {
          title: 'Akupresura & protažení',
          description:
            'Tradiční thajská akupresura prováděná zkušenými terapeutkami — pro ženy i muže.',
          alt: 'Thajská masérka při tradiční akupresuře zad u klientky',
        },
        'aroma-oil': {
          title: 'Teplé vonné oleje',
          description:
            'Naše terapeutky masírují ženy i muže příjemně zahřátým přírodním olejem a klidnými tahy.',
          alt: 'Thajská masérka při teplé olejové masáži zad u mužského hosta',
        },
        'neck-head': {
          title: 'Uvolnění šíje & hlavy',
          description:
            'Cílená tradiční akupresura ramen, krku a spánků — jemně nebo intenzivně podle přání.',
          alt: 'Thajská masérka při uvolňující masáži krku a hlavy u klientky',
        },
      },
    },
    massages: {
      title: 'Masáže & Ceny',
      subtitle: 'Transparentní ceny bez překvapení — vyberte si délku masáže.',
      filterLabel: 'Filtrovat podle délky',
      filterAll: 'Vše',
      minSuffix: 'min.',
      bookLink: 'Rezervovat →',
      whatsappLink: 'WhatsApp',
      emptyFilter: 'Pro tuto délku nejsou momentálně k dispozici žádné procedury.',
      items: {
        thaimassage: {
          name: 'Thajská masáž',
          description:
            'Tradiční celotělová thajská masáž s akupresurou a protažením.',
          whatsappText: 'Dobrý den, rád(a) bych si rezervoval(a) thajskou masáž.',
        },
        'thai-oil': {
          name: 'Thajská olejová masáž',
          description:
            'Spojuje cílenou thajskou akupresuru s teplým aromatickým olejem (střední tlak).',
          whatsappText: 'Dobrý den, rád(a) bych si rezervoval(a) thajskou olejovou masáž.',
        },
        oil: {
          name: 'Relaxační olejová masáž',
          description:
            'Jemné, plynulé tahy s teplým přírodním olejem pro hluboký odpočinek (jemný tlak).',
          whatsappText: 'Dobrý den, rád(a) bych si rezervoval(a) olejovou masáž.',
        },
        sport: {
          name: 'Sportovní masáž',
          description:
            'Intenzivní masáž k uvolnění namáhaných svalových partií.',
          whatsappText: 'Dobrý den, rád(a) bych si rezervoval(a) sportovní masáž.',
        },
        'neck-back': {
          name: 'Masáž šíje & zad',
          description:
            'Cílená úleva od napětí v oblasti ramen, krku a zad.',
          whatsappText: 'Dobrý den, rád(a) bych si rezervoval(a) masáž šíje a zad.',
        },
        'face-head': {
          name: 'Masáž obličeje & hlavy',
          description:
            'Uklidňující akupresurní masáž obličeje, spánků a pokožky hlavy.',
          whatsappText: 'Dobrý den, rád(a) bych si rezervoval(a) masáž obličeje a hlavy.',
        },
      },
      voucher: {
        title: 'Párové masáže & dárkové poukazy',
        summary:
          'Masáž šíje & zad 30 min. 70 € · Thajská olejová masáž 60 min. 110 € / 90 min. 150 €',
        cta: 'Poptat poukaz →',
        options: {
          'couple-neck-30': 'Párová masáž šíje & zad',
          'couple-oil-60': 'Párová thajská olejová (60 min.)',
          'couple-oil-90': 'Párová thajská olejová (90 min.)',
        },
      },
    },
    studio: {
      eyebrow: 'O studiu Ladda · Bürgerstraße 33',
      title: 'Naše studio & atmosféra',
      subtitle:
        'Vyřezávané teakové dřevo, teplé světlo svíček a živé rostliny — klidné útočiště uprostřed Drážďan-Pieschen.',
      expandHint: 'Zvětšit fotografii',
      items: {
        reception: {
          label: 'Vyřezávaný oblouk',
          title: 'Thajský vyřezávaný oblouk',
          description:
            'Tmavý vyřezávaný dřevěný štít se zlatou maskou Buddhy, převislými kapradinami a zlatým obrazem uvnitř.',
          alt: 'Vyřezávaný thajský oblouk se zlatou maskou Buddhy a kapradinami',
        },
        'lotus-room': {
          label: 'Masážní místnost',
          title: 'Masážní místnost',
          description:
            'Závěsy od stropu k podlaze, tyrkysové lehátko s hnědou dekou, tlumené světlo a zlatá soška Buddhy.',
          alt: 'Klidná masážní místnost se závěsy, tyrkysovým lehátkem a teplým světlem',
        },
        'quiet-corner': {
          label: 'Klidný koutek',
          title: 'Klidný koutek',
          description:
            'Tapisérie se slony, akvárium se zlatým Buddhou, klečící thajská socha na dřevěném slonu a zelený břečťan.',
          alt: 'Klidný koutek s tapisérií se slony, akváriem a zlatým Buddhou',
        },
        candles: {
          label: 'Vůně & svíčky',
          title: 'Vůně & světlo svíček',
          description:
            'Přírodní oleje z citronové trávy, jasmínu a sezamu spolu se světlem svíček navozují hluboký klid.',
        },
        'personal-care': {
          label: 'Individuální tlak',
          title: 'Individuální intenzita',
          description:
            'Před každým sezením přizpůsobíme sílu tlaku — jemný, střední nebo intenzivní — přesně pro vás.',
        },
        'pet-friendly': {
          label: 'Přátelské ke zvířatům',
          title: 'Přátelské ke zvířatům',
          description:
            'Naše milé kočky a klidné akvárium dotvářejí útulnou atmosféru — klidní psi jsou po domluvě vítáni.',
        },
      },
    },
    shop: {
      eyebrow: 'Malý butik ve studiu',
      title: 'Pro domov — svíčky, oleje, mýdlo & šperky',
      subtitle:
        'Objevte vybrané vůně, přírodní péči a ručně vyráběné šperky přímo u nás ve studiu na Bürgerstraße 33.',
      reserveCta: 'Zeptat se ve studiu →',
      bagButton: 'Oblíbené kousky',
      addedBadge: 'uloženo',
      items: {
        'candle-lemongrass': {
          name: 'Vonné svíčky Lemongrass',
          meta: 'Sójový vosk · Ručně lité',
          badge: 'Sójový vosk',
          description: 'Teplé sójové svíčky se svěží vůní citronové trávy pro klidné večery.',
        },
        'oil-jasmine': {
          name: 'Aromatické oleje Jasmín & sezam',
          meta: '100 % přírodní',
          badge: 'Přírodní',
          description: 'Vyživující přírodní oleje s jemným jasmínovým extraktem.',
        },
        'soap-herbal': {
          name: 'Ručně vyráběné mýdlo',
          meta: 'Zázvor & limetka',
          badge: 'Ruční práce',
          description: 'Bylinné mýdlo v malých sériích se svěží vůní zázvoru a limetky.',
        },
        'jewelry-thai': {
          name: 'Ručně vyráběné šperky',
          meta: 'Mosaz & přírodní kameny',
          badge: 'Originály',
          description: 'Jemné náramky, korálky a náušnice v nadčasovém thajském stylu.',
        },
      },
      drawer: {
        title: 'Výběr ve studiu',
        subtitle: 'Prohlédněte si vybrané kousky přímo na adrese Bürgerstraße 33.',
        empty: 'Zatím nemáte vybrané žádné kousky.',
        total: 'Počet položek',
        pickupNote: 'Nezávazný seznam k prohlédnutí v otevírací době (Po–So 09:00–19:00).',
        nameLabel: 'Vaše jméno',
        namePlaceholder: 'např. Anna Nováková',
        phoneLabel: 'Telefon nebo WhatsApp',
        phonePlaceholder: 'např. +49 176 ...',
        submitBtn: 'Uložit výběr',
        whatsappBtn: 'Zeptat se přes WhatsApp',
        confirmedTitle: 'Výběr uložen',
        confirmedText: 'Děkujeme! Zastavte se u nás ve studiu a prohlédněte si kousky osobně.',
        clearBtn: 'Vyprázdnit seznam',
        removeItem: 'Odebrat',
      },
    },
    booking: {
      eyebrow: 'Osobní péče · Po–So 09:00–19:00',
      title: 'Zajistěte si svůj termín ještě dnes',
      subtitle:
        'Napište nám krátce přes WhatsApp, zavolejte nebo rezervujte přímo přes Google — rádi vám osobně poradíme.',
      ctaGoogle: 'Rezervovat online',
      ctaWhatsapp: 'Otevřít WhatsApp',
      socialEyebrow: 'Komunita & novinky',
      socialTitle: 'Sledujte & hodnoťte',
      socialSubtitle:
        'Aktuální pohledy ze studia, nové vůně a volné termíny najdete na Instagramu a Google.',
      instagramLabel: 'Instagram · @thaihausmassage.dresden',
      mapsLabel: 'Google Maps & hodnocení (4,9 ★)',
      savedBannerTitle: 'Vaše poslední poptávka termínu',
      savedBannerClear: 'Skrýt',
    },
    modal: {
      title: 'Poptávka termínu',
      subtitle: 'Vyberte masáž, délku a požadovaný termín. Co nejdříve se vám ozveme.',
      modeSingle: 'Jednotlivci',
      modeCouple: 'Pár / Poukaz',
      serviceLabel: 'Masáž',
      durationLabel: 'Délka & cena',
      dateLabel: 'Datum',
      timeLabel: 'Čas',
      nameLabel: 'Vaše jméno',
      namePlaceholder: 'Jméno a příjmení',
      contactLabel: 'Telefon nebo e-mail',
      contactPlaceholder: 'např. +49 176 ... nebo e-mail',
      noteLabel: 'Poznámka (volitelné)',
      notePlaceholder: 'např. jemnější tlak, zaměření na šíji',
      sundayNote: 'Nedělní termíny nabízíme po předchozí domluvě.',
      validationError: 'Vyplňte prosím jméno, kontakt a datum.',
      submitBtn: 'Uložit poptávku',
      confirmedTitle: 'Termín poznamenán',
      confirmedText:
        'Vaše poptávka je uložena v tomto prohlížeči. Pro okamžité potvrzení ji odešlete přes WhatsApp nebo uložte do Google Kalendáře.',
      addCalendarBtn: 'Přidat do Google Kalendáře',
      sendWhatsappBtn: 'Potvrdit přes WhatsApp',
      closeBtn: 'Zavřít',
    },
    footer: {
      contactTitle: 'Kontakt & termín',
      telPrefix: 'Tel',
      whatsappPrefix: 'WhatsApp',
      hoursTitle: 'Otevírací doba',
      hoursLine1: 'Po–So 09:00–19:00',
      hoursLine2: 'Neděle dle domluvy',
      seriousNote: 'Seriózní thajská masáž (bez erotiky)',
      imprint: 'Impressum',
      privacy: 'Ochrana soukromí',
      copyright: '© 2026 Thaihausmassage Dresden',
    },
    legal: {
      imprintTitle: 'Impressum',
      imprintBody: [
        'Thaihausmassage Dresden',
        'Bürgerstraße 33, 01127 Dresden (Pieschen)',
        'Telefon: 0351 / 27806674 · WhatsApp: 0176 / 46195584',
        'Upozornění: Poskytujeme výhradně seriózní tradiční thajské masáže a relaxační procedury (bez erotiky).',
      ],
      privacyTitle: 'Ochrana osobních údajů',
      privacyBody: [
        'Vaše poptávky a rezervace zadané na této stránce se ukládají pouze lokálně ve vašem prohlížeči.',
        'Teprve po kliknutí na odkaz WhatsApp nebo Google Kalendář se připravený text předá příslušné službě.',
      ],
      close: 'Zavřít',
    },
    lightbox: {
      previous: 'Předchozí foto',
      next: 'Další foto',
      close: 'Zavřít',
    },
  },
};
