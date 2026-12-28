import type { MassageService } from './data';
import type { CoupleVoucherId } from './site-settings';

export interface FaqItem {
  question: string;
  answer: string;
  category: 'preise' | 'ablauf' | 'buchung' | 'studio';
}

export interface ServicePageConfig {
  slug:
    | 'thaimassage-dresden'
    | 'ganzkoerpermassage-dresden'
    | 'sportmassage-dresden'
    | 'oelmassage-dresden'
    | 'rueckenmassage-dresden'
    | 'kopfmassage-dresden'
    | 'paarmassage-dresden'
    | 'massage-gutschein-dresden';
  shortLabel: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  descriptionParagraphs: string[];
  suitableFor: string[];
  pressureLevel: string;
  highlights: string[];
  heroImage: string;
  heroImageAlt: string;
  bookingMode: 'single' | 'couple';
  bookingServiceId: MassageService['id'];
  pricingSource:
    | { kind: 'massage'; ids: MassageService['id'][] }
    | { kind: 'couple'; ids: CoupleVoucherId[] }
    | { kind: 'voucher' };
  comparisonNote?: {
    title: string;
    items: Array<{ label: string; text: string }>;
  };
  faqs: FaqItem[];
  relatedSlugs: ServicePageConfig['slug'][];
  startingPriceEur: number;
  sitemapPriority: number;
}

export const SERVICE_PAGES: ServicePageConfig[] = [
  {
    slug: 'thaimassage-dresden',
    shortLabel: 'Thaimassage',
    navLabel: 'Thaimassage',
    metaTitle: 'Traditionelle Thaimassage Dresden ab 59 €',
    metaDescription:
      'Traditionelle Thai-Massage in Dresden-Pieschen mit Akupressur und gezielter Dehnung. Individueller Druck für Damen & Herren. Jetzt Termin buchen!',
    eyebrow: 'Klassiker · Bürgerstraße 33, Dresden-Pieschen',
    h1: 'Traditionelle Thaimassage in Dresden-Pieschen',
    lead: 'Spürbare Entspannung durch jahrhundertealte thailändische Akupressur, rhythmische Druckpunkttechnik und sanfte Dehnungen.',
    descriptionParagraphs: [
      'Die traditionelle Thai-Massage (Nuad Thai) verbindet ruhige Atemführung mit gezieltem Handballen- und Daumendruck entlang der Energielinien sowie wohltuenden Dehnbewegungen. Anders als bei einer reinen Ölmassage wird die klassische Thaimassage traditionell bekleidet durchgeführt.',
      'Vor Beginn jeder Behandlung in unserem Studio in Dresden-Pieschen sprechen wir kurz über Ihre Wünsche und mögliche Verspannungen im Rücken, Nacken oder in den Beinen. So passen unsere erfahrenen Therapeutinnen Druckstärke und Schwerpunkte individuell auf Sie an.',
    ],
    suitableFor: [
      'Menschen mit Verspannungen durch Büroarbeit oder langes Sitzen',
      'Gäste, die eine klassische, wirkungsvolle Thai-Massage ohne Öl wünschen',
      'Alle, die Beweglichkeit fördern und tief abschalten möchten',
      'Frauen und Männer, die eine seriöse, ruhige Behandlung in Dresden suchen',
    ],
    pressureLevel: 'Mittel bis kräftig (individuell abstimmbar)',
    highlights: [
      'Ohne Öl — bequeme Studio-Kleidung auf Wunsch erhältlich',
      'Fokus auf Rücken, Schultern, Hüfte, Beine und Füße',
      'Durchgeführt ausschließlich von erfahrenen Therapeutinnen',
    ],
    heroImage: '/images/technique_hands_thaimassage_1798195824168.jpg',
    heroImageAlt:
      'Thailändische Therapeutin bei traditioneller Rücken-Akupressur im Studio Dresden-Pieschen',
    bookingMode: 'single',
    bookingServiceId: 'thaimassage',
    pricingSource: { kind: 'massage', ids: ['thaimassage'] },
    faqs: [
      {
        category: 'ablauf',
        question: 'Was sollte ich zur traditionellen Thai-Massage anziehen?',
        answer:
          'Für die klassische Thai-Massage ohne Öl empfehlen wir bequeme, lockere Kleidung. Auf Wunsch erhalten Sie direkt im Studio eine frische, luftige Kleidung für Ihre Behandlung.',
      },
      {
        category: 'preise',
        question: 'Wie lange dauert eine Thai-Massage und was kostet sie?',
        answer:
          'Sie können zwischen 60 Minuten (59 €) und 90 Minuten (79 €) wählen. Bei Verspannungen im gesamten Körper empfehlen wir 90 Minuten für besonders gründliche Lockerung.',
      },
      {
        category: 'ablauf',
        question: 'Kann ich die Stärke der Thai-Massage selbst bestimmen?',
        answer:
          'Ja, jederzeit. Wir fragen vor der Massage nach Ihrem Wunschdruck (sanft, mittel oder kräftig) und passen ihn während der Behandlung flexibel an.',
      },
    ],
    relatedSlugs: [
      'ganzkoerpermassage-dresden',
      'sportmassage-dresden',
      'oelmassage-dresden',
      'rueckenmassage-dresden',
    ],
    startingPriceEur: 59,
    sitemapPriority: 0.9,
  },
  {
    slug: 'ganzkoerpermassage-dresden',
    shortLabel: 'Ganzkörpermassage',
    navLabel: 'Ganzkörpermassage',
    metaTitle: 'Ganzkörpermassage Dresden ab 55 €',
    metaDescription:
      'Wohltuende Ganzkörpermassage in Dresden-Pieschen: klassisch mit Akupressur oder sanft mit warmem Öl. 60 & 90 Min. für Damen und Herren. Termin buchen!',
    eyebrow: 'Von Kopf bis Fuß · Dresden-Pieschen',
    h1: 'Ganzkörpermassage in Dresden – Neue Ruhe für Körper & Geist',
    lead: 'Von den Füßen bis zu den Schultern: Wählen Sie zwischen traditioneller Thai-Ganzkörpermassage, kräftiger Sportmassage oder warmer Aromaölmassage.',
    descriptionParagraphs: [
      'Eine Ganzkörpermassage in Dresden-Pieschen ist die ideale Auszeit vom hektischen Alltag. Je nach Stimmung und körperlichem Bedarf arbeiten wir mit rhythmischer Akupressur, lockernden Dehnungen oder ruhigen Streichungen mit angenehm erwärmten Naturölen.',
      'In unserer ruhigen Atmosphäre in der Bürgerstraße 33 nehmen wir uns bewusst Zeit für jede Muskelpartie — von Waden und Rücken bis zu Schultern, Nacken und Armen. Sie verlassen das Studio spürbar leichter und erholt.',
    ],
    suitableFor: [
      'Gäste, die eine umfassende Erholung für den gesamten Körper suchen',
      'Bei Stress, innerer Unruhe oder anhaltender Müdigkeit',
      'Als wohltuende Kombination aus Rücken-, Bein- und Schulterlockerung',
      'Sowohl für den ersten Massagebesuch als auch als regelmäßige Auszeit',
    ],
    pressureLevel: 'Sanft, mittel oder kräftig — frei wählbar',
    highlights: [
      'Als klassische Thaimassage (59 €), Ölmassage (55 €) oder Sportmassage (59 €)',
      '60 oder 90 Minuten ganz ohne Zeitdruck',
      'Warmes, hautpflegendes Naturöl auf Wunsch inklusive',
    ],
    heroImage: '/images/studio_real_treatment_room_1798194905158.jpg',
    heroImageAlt:
      'Ruhiger Behandlungsraum für Ganzkörpermassagen bei Thaihausmassage in Dresden-Pieschen',
    bookingMode: 'single',
    bookingServiceId: 'thai-oil',
    pricingSource: { kind: 'massage', ids: ['thai-oil', 'oil', 'thaimassage'] },
    faqs: [
      {
        category: 'preise',
        question: 'Was kostet eine Ganzkörpermassage in Dresden?',
        answer:
          'Eine 60-minütige Ganzkörpermassage kostet bei uns 55 € (Ölmassage / Thailändische Ölmassage) bzw. 59 € (klassische Thaimassage oder Sportmassage). 90 Minuten kosten 75 € bzw. 79 €.',
      },
      {
        category: 'ablauf',
        question: 'Was ist der Unterschied zwischen Thai-Massage und Ölmassage?',
        answer:
          'Die traditionelle Thai-Massage arbeitet ohne Öl mit Akupressur und Dehnung auf bekleidetem Körper. Die Ölmassage erfolgt direkt auf der Haut mit warmem Naturöl und fließenden Streichungen. Unsere Thailändische Ölmassage verbindet beide Ansätze.',
      },
    ],
    relatedSlugs: [
      'thaimassage-dresden',
      'oelmassage-dresden',
      'sportmassage-dresden',
      'paarmassage-dresden',
    ],
    startingPriceEur: 55,
    sitemapPriority: 0.9,
  },
  {
    slug: 'sportmassage-dresden',
    shortLabel: 'Sportmassage',
    navLabel: 'Sportmassage',
    metaTitle: 'Sportmassage Dresden ab 59 € | Thaihausmassage Pieschen',
    metaDescription:
      'Kräftige Thai-Sportmassage in Dresden-Pieschen ab 59 € (60 Min.). Ideal nach Lauftraining, Fitnessstudio, Radtour & anstrengendem Alltag. Jetzt buchen!',
    eyebrow: 'Regeneration & Kraft · Dresden-Pieschen',
    h1: 'Sportmassage in Dresden – Kräftige Massage für aktive Menschen',
    lead: 'Gezielte Drucktechniken und intensive thailändische Massagegriffe für spürbare Lockerung nach Sport, Training oder körperlich anstrengenden Arbeitstagen.',
    descriptionParagraphs: [
      'Ob nach dem Fitnessstudio, einer langen Fahrradtour entlang der Elbe, dem Lauftraining oder einem körperlich anstrengenden Arbeitstag – unsere Thai-Sportmassage richtet sich an Menschen, die eine kräftige und intensive Massage bevorzugen.',
      'Mit gezielten Drucktechniken und traditionellen thailändischen Massagegriffen konzentrieren wir uns auf besonders beanspruchte Muskelgruppen wie Rücken, Schultern, Hüfte, Oberschenkel und Waden. Die Intensität passen wir individuell an Ihre Wünsche an — für eine wohltuende Regenerationsmassage nach dem Training.',
    ],
    suitableFor: [
      'Läufer, Radfahrer und Fitnesssportler nach intensivem Training',
      'Aktive Menschen mit fester Muskulatur in Beinen, Rücken oder Schultern',
      'Handwerker und körperlich Berufstätige mit hoher Alltagsbelastung',
      'Alle, die eine spürbar kräftigere Thai-Sportmassage bevorzugen',
    ],
    pressureLevel: 'Kräftig & intensiv (individuell dosierbar)',
    highlights: [
      'Faires Studio-Angebot: 60 Min. 59 € · 90 Min. 79 €',
      'Gezielte Bearbeitung beanspruchter Muskelpartien & Beinmassage',
      'Ruhige Regenerationsatmosphäre direkt in Dresden-Pieschen',
    ],
    heroImage: '/images/technique_hands_thaimassage_1798195824168.jpg',
    heroImageAlt:
      'Kräftige Sportmassage und gezielte Muskel-Akupressur in Dresden-Pieschen',
    bookingMode: 'single',
    bookingServiceId: 'sport',
    pricingSource: { kind: 'massage', ids: ['sport'] },
    faqs: [
      {
        category: 'ablauf',
        question: 'Wie kräftig ist die Sportmassage bei Thaihausmassage?',
        answer:
          'Unsere Thai-Sportmassage ist deutlich intensiver als eine klassische Entspannungsmassage und ideal nach dem Sport. Sie sagen uns jederzeit, ob es an einer Stelle sanfter oder noch gezielter sein darf.',
      },
      {
        category: 'ablauf',
        question: 'Ist eine Massage auch speziell für Beine und Rücken möglich?',
        answer:
          'Ja, gerade bei Läufern und Radfahrern legen wir den Schwerpunkt auf Waden, Oberschenkel, unteren Rücken und Schultergürtel — genau dort, wo Sie es nach dem Training am meisten spüren.',
      },
      {
        category: 'preise',
        question: 'Was kostet die Sportmassage in Dresden-Pieschen?',
        answer:
          '60 Minuten kosten 59 € und 90 Minuten kosten 79 €. Alle Behandlungen sind seriöse, professionelle Massagen für Damen und Herren.',
      },
    ],
    relatedSlugs: [
      'thaimassage-dresden',
      'rueckenmassage-dresden',
      'ganzkoerpermassage-dresden',
      'oelmassage-dresden',
    ],
    startingPriceEur: 59,
    sitemapPriority: 0.95,
  },
  {
    slug: 'oelmassage-dresden',
    shortLabel: 'Ölmassage',
    navLabel: 'Ölmassage',
    metaTitle: 'Ölmassage Dresden ab 55 € | Warmes Aromaöl',
    metaDescription:
      'Entspannende Ölmassage & Thailändische Ölmassage in Dresden-Pieschen mit warmem Naturöl. Klarer Unterschied, sanft oder mittelkräftig. Jetzt buchen!',
    eyebrow: 'Warme Naturöle · Dresden-Pieschen',
    h1: 'Ölmassage in Dresden – Warme Aromaöle für tiefe Entspannung',
    lead: 'Sanfte Streichungen oder die Verbindung aus Thai-Akupressur und warmem Öl — wählen Sie die Ölmassage, die genau zu Ihrem Bedürfnis passt.',
    descriptionParagraphs: [
      'Bei uns in Dresden-Pieschen haben Sie die Wahl zwischen zwei klaren Ölmassage-Varianten zum selben fairen Preis (60 Min. 55 € / 90 Min. 75 €). So erhalten Sie genau die Intensität, die Ihnen guttut.',
      'Beide Behandlungen nutzen angenehm erwärmte, hautpflegende Naturöle mit dezentem Duft — ideal für gestresste Haut, innere Ruhe und tiefe Muskelentspannung in einem ruhigen, warm beleuchteten Behandlungsraum.',
    ],
    comparisonNote: {
      title: 'Der Unterschied auf einen Blick',
      items: [
        {
          label: 'Thailändische Ölmassage (55 € / 75 €)',
          text: 'Verbindet gezielte thailändische Druckpunkttechniken und tiefe Streichungen mit warmem Aromaöl — ideal bei leichten Verspannungen (mittlerer Druck).',
        },
        {
          label: 'Klassische Entspannungs-Ölmassage (55 € / 75 €)',
          text: 'Sanfte, gleichmäßige und fließende Streichungen mit pflegendem Öl zum Abschalten und Auftanken (sanfter bis mittlerer Druck).',
        },
      ],
    },
    suitableFor: [
      'Menschen, die sanfte Berührung und warme Öle lieben',
      'Zum Abschalten nach langen, stressigen Arbeitswochen',
      'Für trockene oder beanspruchte Haut dank natürlicher Pflegeöle',
      'Als wohltuende Einzel- oder Paarmassage buchbar',
    ],
    pressureLevel: 'Sanft (Ölmassage) bis mittel (Thailändische Ölmassage)',
    highlights: [
      'Klare Wahl zwischen fließender Entspannung und Thai-Akupressur mit Öl',
      'Erwärmte Naturöle mit dezenten Düften (z. B. Jasmin, Sesam, Lemongrass)',
      '60 Min. 55 € · 90 Min. 75 €',
    ],
    heroImage: '/images/technique_hands_oil_massage_1798195826707.jpg',
    heroImageAlt:
      'Thailändische Masseurin bei einer warmen Ölmassage am Rücken in Dresden-Pieschen',
    bookingMode: 'single',
    bookingServiceId: 'thai-oil',
    pricingSource: { kind: 'massage', ids: ['thai-oil', 'oil'] },
    faqs: [
      {
        category: 'ablauf',
        question: 'Was ist der Unterschied zwischen Thailändischer Ölmassage und Ölmassage?',
        answer:
          'Die Thailändische Ölmassage kombiniert kräftigere thailändische Druckpunkte mit warmem Öl gegen Verspannungen. Die klassische Ölmassage ist noch ruhiger und sanfter mit langen, fließenden Streichungen für pure Entspannung.',
      },
      {
        category: 'preise',
        question: 'Sind beide Ölmassagen gleich teuer?',
        answer:
          'Ja, beide Varianten kosten 55 € für 60 Minuten und 75 € für 90 Minuten. Sie können Ihren Favoriten direkt vor Ort im Vorgespräch festlegen.',
      },
    ],
    relatedSlugs: [
      'ganzkoerpermassage-dresden',
      'paarmassage-dresden',
      'rueckenmassage-dresden',
      'thaimassage-dresden',
    ],
    startingPriceEur: 55,
    sitemapPriority: 0.9,
  },
  {
    slug: 'rueckenmassage-dresden',
    shortLabel: 'Rücken & Nacken',
    navLabel: 'Rücken- & Nackenmassage',
    metaTitle: 'Rückenmassage & Nackenmassage Dresden ab 35 €',
    metaDescription:
      'Gezielte Rücken- und Nackenmassage in Dresden-Pieschen ab 35 € (30 Min.) oder 55 € (60 Min.). Löst Verspannungen an Schultern & Rücken. Jetzt buchen!',
    eyebrow: 'Gezielte Hilfe · Dresden-Pieschen',
    h1: 'Rücken- & Nackenmassage in Dresden – Verspannungen gezielt lösen',
    lead: 'Ob Bildschirmarbeit, Autofahren oder Stress im Alltag: Wir konzentrieren uns gezielt auf Ihren oberen Rücken, die Schulterblätter und den Nacken.',
    descriptionParagraphs: [
      'Viele unserer Gäste in Dresden-Pieschen kommen mit ziehenden Verspannungen zwischen den Schulterblättern, einem steifen Nacken oder Müdigkeit im unteren Rücken. Unsere kombinierte Rücken- und Nackenmassage setzt genau an diesen Punkten an.',
      'In 30 Minuten lösen wir akute Belastungen effektiv — ideal auch in der Mittagspause oder nach Feierabend. Mit 60 Minuten bleibt zusätzlich genügend Zeit für die tieferen Rückenmuskeln, Arme und den oberen Nackenbereich.',
    ],
    suitableFor: [
      'Menschen mit sitzender Tätigkeit im Büro oder Homeoffice',
      'Bei festem Nacken, verspannten Schultern oder müdem Rücken',
      'Als kompakte 30-Minuten-Auszeit zwischendurch',
      'Lässt sich wunderbar mit einer Kopfmassage kombinieren',
    ],
    pressureLevel: 'Mittel bis kräftig (behutsam im Nackenbereich)',
    highlights: [
      'Kompakt & wirksam: 30 Min. 35 € · intensiv 60 Min. 55 €',
      'Auf Wunsch mit warmem Kräuter- oder Aromaöl',
      'Auch als 30-Minuten-Paarmassage (70 €) buchbar',
    ],
    heroImage: '/images/technique_hands_neck_head_1798195955384.jpg',
    heroImageAlt:
      'Gezielte Rücken- und Nackenmassage bei Thaihausmassage in Dresden-Pieschen',
    bookingMode: 'single',
    bookingServiceId: 'neck-back',
    pricingSource: { kind: 'massage', ids: ['neck-back'] },
    faqs: [
      {
        category: 'ablauf',
        question: 'Welche Massage eignet sich am besten bei Nacken- und Rückenverspannungen?',
        answer:
          'Unsere gezielte Nacken- & Rückenmassage konzentriert sich direkt auf Schultern, Schulterblätter, Nacken und Lendenbereich. Für eine kürzere Behandlung reichen 30 Minuten (35 €); bei stärkeren Verspannungen empfehlen wir 60 Minuten (55 €).',
      },
      {
        category: 'buchung',
        question: 'Kann ich kurzfristig einen Termin für 30 Minuten buchen?',
        answer:
          'Sehr gerne — rufen Sie uns einfach unter 0351 / 27806674 an oder senden Sie eine Terminanfrage. Gerade für 30-Minuten-Behandlungen finden wir oft auch kurzfristig einen freien Platz.',
      },
    ],
    relatedSlugs: [
      'kopfmassage-dresden',
      'sportmassage-dresden',
      'thaimassage-dresden',
      'oelmassage-dresden',
    ],
    startingPriceEur: 35,
    sitemapPriority: 0.9,
  },
  {
    slug: 'kopfmassage-dresden',
    shortLabel: 'Kopf & Gesicht',
    navLabel: 'Kopfmassage',
    metaTitle: 'Kopfmassage & Gesichtsmassage Dresden 35 €',
    metaDescription:
      'Beruhigende Gesichts- und Kopfmassage in Dresden-Pieschen (30 Min., 35 €). Wohltuende Druckpunkte für Schläfen, Stirn und Kopfhaut. Jetzt buchen!',
    eyebrow: 'Ruhe für den Kopf · Dresden-Pieschen',
    h1: 'Gesichts- & Kopfmassage in Dresden – Tiefe Ruhe in 30 Minuten',
    lead: 'Sanfte Druckpunktmassage für Gesicht, Kiefer, Schläfen und Kopfhaut — ideal zum Abschalten nach anstrengenden Tagen voller Termine.',
    descriptionParagraphs: [
      'Stress und Konzentration zeigen sich häufig zuerst im Kiefer, an den Schläfen und in der Kopfhaut. Unsere beruhigende Gesichts- und Kopfmassage schenkt Ihnen eine ruhige Pause für den Kopf und löst feine Spannungen mit langsamen, präzisen Griffen.',
      'Die 30-minütige Behandlung eignet sich hervorragend als kurze Auszeit zwischendurch oder in Verbindung mit einer Rücken- und Nackenmassage.',
    ],
    suitableFor: [
      'Bei mentaler Erschöpfung, Kopfanspannung oder viel Bildschirmzeit',
      'Für alle, die in kurzer Zeit tief zur Ruhe kommen möchten',
      'Als sanfte Ergänzung nach einer Rücken- oder Thaimassage',
    ],
    pressureLevel: 'Sanft bis leicht mittel',
    highlights: [
      '30 Minuten intensive Kopf- & Schläfenentspannung für 35 €',
      'Beruhigende Atmosphäre mit dezentem Kerzenlicht',
      'Angenehm leicht auch ohne langen Terminaufwand',
    ],
    heroImage: '/images/technique_hands_neck_head_1798195955384.jpg',
    heroImageAlt:
      'Beruhigende Kopf- und Schläfenmassage im Studio Thaihausmassage Dresden-Pieschen',
    bookingMode: 'single',
    bookingServiceId: 'face-head',
    pricingSource: { kind: 'massage', ids: ['face-head'] },
    faqs: [
      {
        category: 'ablauf',
        question: 'Wie wird die Gesichts- und Kopfmassage durchgeführt?',
        answer:
          'Mit ruhigen, sanften Druckpunkten an Kopfhaut, Schläfen, Stirn, Kiefergelenk und oberem Nackenansatz. Sie müssen dafür nicht komplett umziehen.',
      },
      {
        category: 'preise',
        question: 'Wie lange dauert die Kopfmassage und was kostet sie?',
        answer:
          'Die Behandlung dauert 30 Minuten und kostet 35 €. Gerne können Sie sie auch direkt mit einer 30-minütigen Rücken- & Nackenmassage kombinieren.',
      },
    ],
    relatedSlugs: [
      'rueckenmassage-dresden',
      'oelmassage-dresden',
      'ganzkoerpermassage-dresden',
    ],
    startingPriceEur: 35,
    sitemapPriority: 0.75,
  },
  {
    slug: 'paarmassage-dresden',
    shortLabel: 'Paarmassage',
    navLabel: 'Paarmassage',
    metaTitle: 'Paarmassage Dresden-Pieschen ab 70 €',
    metaDescription:
      'Gemeinsame Paarmassage in Dresden-Pieschen: 30, 60 oder 90 Min. für Paare, Freunde oder Familie in ruhiger Atmosphäre. Jetzt Termin buchen!',
    eyebrow: 'Zeit zu zweit · Dresden-Pieschen',
    h1: 'Paarmassage in Dresden – Gemeinsam entspannen in ruhiger Atmosphäre',
    lead: 'Gönnen Sie sich eine bewusste Auszeit zu zweit — für Paare, beste Freunde oder als besonderes gemeinsames Erlebnis in der Bürgerstraße 33.',
    descriptionParagraphs: [
      'Eine Paarmassage bei Thaihausmassage Dresden-Pieschen ist ein ruhiges, persönliches Geschenk an Sie beide. Ob zum Jahrestag, Geburtstag oder einfach zwischendurch: Sie wählen jeweils Ihre bevorzugte Druckstärke, während unsere Therapeutinnen parallel auf Sie eingehen.',
      'Zur Auswahl stehen unsere kompakte 30-minütige Nacken- & Rückenmassage zu zweit sowie die entspannende Thailändische Ölmassage für 60 oder 90 Minuten.',
    ],
    suitableFor: [
      'Paare, die sich eine gemeinsame Pause vom Alltag schenken möchten',
      'Geburtstage, Jahrestage oder kleine Überraschungen zu zweit',
      'Freundinnen, Freunde oder Familienmitglieder (Damen & Herren)',
    ],
    pressureLevel: 'Für jede Person individuell abstimmbar',
    highlights: [
      'Paar Nacken- & Rückenmassage (30 Min.): 70 €',
      'Paar Thailändische Ölmassage (60 Min.): 110 € · (90 Min.): 150 €',
      'Ruhige Abstimmung per Telefon oder Terminanfrage',
    ],
    heroImage: '/images/studio_real_doorway_arch_1798194923550.jpg',
    heroImageAlt:
      'Stimmungsvoller Eingangsbereich von Thaihausmassage Dresden für Paarmassagen',
    bookingMode: 'couple',
    bookingServiceId: 'thai-oil',
    pricingSource: {
      kind: 'couple',
      ids: ['couple-neck-30', 'couple-oil-60', 'couple-oil-90'],
    },
    faqs: [
      {
        category: 'buchung',
        question: 'Bieten Sie Paarmassagen in Dresden-Pieschen an?',
        answer:
          'Ja, sehr gerne. Sie können zwischen 30 Minuten Nacken- & Rückenmassage (70 €) sowie 60 oder 90 Minuten Thailändischer Ölmassage (110 € / 150 €) für zwei Personen wählen.',
      },
      {
        category: 'ablauf',
        question: 'Können beide Personen eine unterschiedliche Druckstärke wählen?',
        answer:
          'Selbstverständlich — vor der Behandlung sprechen wir kurz mit beiden Gästen, sodass jeder genau den gewünschten Druck (sanft, mittel oder kräftig) erhält.',
      },
    ],
    relatedSlugs: [
      'massage-gutschein-dresden',
      'oelmassage-dresden',
      'ganzkoerpermassage-dresden',
    ],
    startingPriceEur: 70,
    sitemapPriority: 0.85,
  },
  {
    slug: 'massage-gutschein-dresden',
    shortLabel: 'Gutscheine',
    navLabel: 'Geschenkgutscheine',
    metaTitle: 'Massage Gutschein Dresden | Thaihausmassage Pieschen',
    metaDescription:
      'Liebevolle Massage-Gutscheine in Dresden-Pieschen ab 35 €. Ideal für Geburtstage, Weihnachten & Paare. Direkt im Studio abholen oder anfragen!',
    eyebrow: 'Sinnvoll verschenken · Dresden-Pieschen',
    h1: 'Massage-Gutschein in Dresden – Echte Erholung verschenken',
    lead: 'Ob Geburtstag, Jubiläum, Muttertag oder einfach ein Dankeschön: Ein liebevoll gestalteter Thaihausmassage-Gutschein passt immer.',
    descriptionParagraphs: [
      'Schenken Sie Zeit zum Durchatmen statt Dingen, die verstauben. Unsere Geschenkgutscheine erhalten Sie für jede Einzelbehandlung ab 35 €, für Paarmassagen ab 70 € oder als frei wählbaren Wertgutschein direkt bei uns im Studio in der Bürgerstraße 33.',
      'Rufen Sie uns vor der Abholung gerne kurz an oder senden Sie eine kurze Anfrage — so legen wir Ihren Gutschein bereits fertig für Sie bereit.',
    ],
    suitableFor: [
      'Geburtstage, Weihnachten, Jahrestage & Muttertag',
      'Als Dankeschön für Partner, Eltern, Freunde oder Kolleginnen',
      'Für alle Massagen ab 35 € oder gemeinsame Paarmassagen ab 70 €',
    ],
    pressureLevel: 'Frei wählbar durch die beschenkte Person',
    highlights: [
      'Ab 35 € für Einzelmassagen oder ab 70 € für Paarmassagen',
      'Persönliche Abholung in der Bürgerstraße 33 (Mo–Sa 09–19 Uhr)',
      'Gerne kombinierbar mit Kerzen oder Ölen aus der Studio-Boutique',
    ],
    heroImage: '/images/shop_candles_lemongrass_1798197151229.jpg',
    heroImageAlt:
      'Handgegossene Lemongrass-Kerzen und Geschenkideen bei Thaihausmassage Dresden',
    bookingMode: 'couple',
    bookingServiceId: 'thaimassage',
    pricingSource: { kind: 'voucher' },
    faqs: [
      {
        category: 'buchung',
        question: 'Wo kann ich einen Massage-Gutschein kaufen?',
        answer:
          'Gutscheine können Sie persönlich bei uns im Studio in der Bürgerstraße 33 in Dresden-Pieschen während unserer Öffnungszeiten (Mo–Sa 09:00–19:00 Uhr) abholen. Rufen Sie kurz vorher an, damit wir ihn direkt bereitlegen.',
      },
      {
        category: 'preise',
        question: 'Welche Beträge oder Behandlungen sind als Gutschein möglich?',
        answer:
          'Alle unsere Behandlungen (ab 35 € für 30 Min., ab 55 € für 60 Min. und ab 75 € für 90 Min.) sowie Paarmassagen (ab 70 €) oder individuelle Wertgutscheine.',
      },
    ],
    relatedSlugs: [
      'paarmassage-dresden',
      'thaimassage-dresden',
      'oelmassage-dresden',
      'sportmassage-dresden',
    ],
    startingPriceEur: 35,
    sitemapPriority: 0.85,
  },
];

export function getServicePageBySlug(slug: string): ServicePageConfig | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}

export const ALL_STUDIO_FAQS: FaqItem[] = [
  {
    category: 'preise',
    question: 'Was kostet eine Thai-Massage in Dresden?',
    answer:
      'Eine traditionelle Thai-Massage kostet bei uns 59 € für 60 Minuten und 79 € für 90 Minuten. Alle Preise verstehen sich fair und transparent — inklusive kurzem Vorgespräch zur gewünschten Druckstärke.',
  },
  {
    category: 'preise',
    question: 'Was kostet eine Ganzkörpermassage in Dresden?',
    answer:
      'Eine 60-minütige Ganzkörpermassage bieten wir ab 55 € (Ölmassage / Thailändische Ölmassage) bzw. 59 € (klassische Thaimassage oder Sportmassage) an. Für 90 Minuten liegen die Preise bei 75 € bzw. 79 €.',
  },
  {
    category: 'ablauf',
    question: 'Was ist der Unterschied zwischen Thai-Massage und Ölmassage?',
    answer:
      'Die traditionelle Thai-Massage wird bekleidet und ohne Öl mit Akupressur und gezielten Dehnungen durchgeführt. Bei der Ölmassage arbeiten wir direkt auf der Haut mit warmem Naturöl und ruhigen Streichungen. Die Thailändische Ölmassage verbindet beide Ansätze.',
  },
  {
    category: 'ablauf',
    question: 'Welche Massage eignet sich bei Verspannungen?',
    answer:
      'Bei gezielten Nacken- und Schulterverspannungen empfehlen wir unsere Nacken- & Rückenmassage (30 Min. 35 € / 60 Min. 55 €). Bei tiefer sitzenden Verspannungen im ganzen Körper eignen sich die klassische Thaimassage oder unsere kräftige Sportmassage.',
  },
  {
    category: 'ablauf',
    question: 'Wie lange dauert eine Thai-Massage?',
    answer:
      'Die meisten Gäste buchen 60 Minuten für eine ausgewogene Behandlung. Wer tiefer abschalten oder mehrere Muskelpartien gründlich lockern lassen möchte, wählt 90 Minuten. Für Nacken, Rücken oder Kopf bieten wir auch 30 Minuten an.',
  },
  {
    category: 'ablauf',
    question: 'Was sollte ich zur Thai-Massage anziehen?',
    answer:
      'Für die traditionelle Thai-Massage ohne Öl ist bequeme, lockere Kleidung angenehm. Auf Wunsch erhalten Sie direkt im Studio eine frische, luftige Kleidung. Bei Ölmassagen sorgen wir mit sauberen Handtüchern für Ihre Privatsphäre.',
  },
  {
    category: 'buchung',
    question: 'Kann ich kurzfristig einen Termin buchen?',
    answer:
      'Ja, nach Verfügbarkeit vergeben wir sehr gerne auch kurzfristige Termine am selben Tag. Rufen Sie uns dafür am schnellsten unter 0351 / 27806674 an oder senden Sie eine kurze Anfrage.',
  },
  {
    category: 'buchung',
    question: 'Bieten Sie auch Paarmassagen an?',
    answer:
      'Ja — wir bieten Paarmassagen für 30 Minuten (Nacken- & Rückenmassage, 70 €) sowie 60 oder 90 Minuten (Thailändische Ölmassage, 110 € / 150 €) an. Beide Personen können ihre Wunschstärke unabhängig wählen.',
  },
  {
    category: 'buchung',
    question: 'Kann ich einen Massage-Gutschein kaufen?',
    answer:
      'Ja, liebevoll gestaltete Geschenkgutscheine erhalten Sie für alle Einzelmassagen ab 35 €, für Paarmassagen ab 70 € oder als Wunschbetrag direkt bei uns in der Bürgerstraße 33.',
  },
  {
    category: 'studio',
    question: 'Gibt es Parkplätze in der Nähe?',
    answer:
      'In der Bürgerstraße und den umliegenden Seitenstraßen in Dresden-Pieschen finden Sie in der Regel öffentliche Parkmöglichkeiten. Mit den öffentlichen Verkehrsmitteln erreichen Sie uns bequem über Tram 13 (Bürgerstraße), Tram 4 & 9 (Oschatzer Straße / Rathaus Pieschen) sowie S1 (Bahnhof Pieschen).',
  },
  {
    category: 'preise',
    question: 'Kann ich mit Karte bezahlen?',
    answer:
      'Am sichersten ist die Barzahlung direkt vor Ort im Studio. Bitte fragen Sie bei Ihrer Terminbuchung kurz nach, falls Sie eine bestimmte Zahlungsart bevorzugen.',
  },
  {
    category: 'buchung',
    question: 'Haben Sie samstags geöffnet?',
    answer:
      'Ja, wir sind Montag bis Samstag durchgehend von 09:00 bis 19:00 Uhr für Sie da. Sonntagstermine vergeben wir nach persönlicher Vereinbarung.',
  },
  {
    category: 'ablauf',
    question: 'Kann ich die Stärke der Massage selbst bestimmen?',
    answer:
      'Ja, absolut. Ob sanft zum Abschalten, mittel oder kräftig — wir sprechen vor Beginn mit Ihnen und passen den Druck während der gesamten Behandlung flexibel an Ihr Empfinden an.',
  },
  {
    category: 'studio',
    question: 'Sind Haustiere im Studio?',
    answer:
      'Ja, in unserem ruhigen Studio leben unsere freundlichen Studio-Katzen, und unser Aquarium sorgt für eine entspannte Atmosphäre. Falls Sie eine Katzenallergie haben, geben Sie uns bitte vorab kurz Bescheid. Ruhige Hunde sind nach Absprache ebenfalls willkommen.',
  },
];

export const HOMEPAGE_FAQ_INDEXES = [0, 1, 2, 3, 5, 7, 9, 13];
