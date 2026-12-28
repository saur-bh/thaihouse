'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Cat,
  Clock,
  Flower2,
  Gift,
  Heart,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import {
  HERO_IMAGE,
  MASSAGE_SERVICES,
  SHOP_PRODUCTS,
  STUDIO_CONTACT,
  STUDIO_GALLERY,
  TECHNIQUES,
  type Lang,
  type MassageService,
  type ShopProduct,
} from '@/lib/data';
import {
  CALENDAR_COPY,
  STATUS_COPY,
  buildConfiguredWhatsAppHref,
  getEffectiveBookingUrl,
  isBookingActive,
  normalizeStudioSettings,
  type StudioSettings,
} from '@/lib/site-settings';
import { LOCAL_AREA_COPY } from '@/lib/seo';
import { ALL_STUDIO_FAQS, HOMEPAGE_FAQ_INDEXES } from '@/lib/seo-pages';
import { TRANSLATIONS } from '@/lib/translations';
import BookingModal, { type BookingRecord } from './BookingModal';
import ShopReservationDrawer from './ShopReservationDrawer';
import LightboxModal, { type LightboxPhoto } from './LightboxModal';
import LegalModal from './LegalModal';
import {
  FaqAccordion,
  LazyMapCard,
  MobileStickyBar,
  SiteFooter,
} from './SiteChrome';

type DurationFilter = 'all' | '30' | '60' | '90';

const LANGS: Lang[] = ['de', 'en', 'th', 'cs'];
const STORAGE_LANG = 'thaihaus_lang';
const STORAGE_CART = 'thaihaus_shop_cart';
const STORAGE_BOOKING = 'thaihaus_last_booking';
const STORAGE_SETTINGS_CACHE = 'thaihaus_studio_settings_cache';

const EMPTY_CART: Record<ShopProduct['id'], number> = {
  'candle-lemongrass': 0,
  'oil-jasmine': 0,
  'soap-herbal': 0,
  'jewelry-thai': 0,
};

const MASSAGE_ROUTE_MAP: Record<MassageService['id'], string> = {
  thaimassage: '/thaimassage-dresden',
  'thai-oil': '/oelmassage-dresden',
  oil: '/oelmassage-dresden',
  sport: '/sportmassage-dresden',
  'neck-back': '/rueckenmassage-dresden',
  'face-head': '/kopfmassage-dresden',
};

const POPULAR_SERVICE_CARDS = [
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
];

interface ThaihausAppProps {
  initialSettings: StudioSettings;
}

export default function ThaihausApp({ initialSettings }: ThaihausAppProps) {
  const [settings, setSettings] = useState<StudioSettings>(initialSettings);
  const [lang, setLang] = useState<Lang>('de');
  const [filter, setFilter] = useState<DurationFilter>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingMode, setBookingMode] = useState<'single' | 'couple'>('single');
  const [bookingServiceId, setBookingServiceId] =
    useState<MassageService['id']>('thaimassage');
  const [lastBooking, setLastBooking] = useState<BookingRecord | null>(null);

  const [cart, setCart] = useState<Record<ShopProduct['id'], number>>(EMPTY_CART);
  const [shopDrawerOpen, setShopDrawerOpen] = useState(false);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [legalKind, setLegalKind] = useState<'imprint' | 'privacy' | null>(null);

  const t = TRANSLATIONS[lang];
  const statusCopy = STATUS_COPY[lang];
  const calendarCopy = CALENDAR_COPY[lang];
  const localAreaCopy = LOCAL_AREA_COPY[lang];
  const effectiveBookingUrl = getEffectiveBookingUrl(settings);
  const bookingActive = isBookingActive(settings);
  const homeFaqs = useMemo(
    () => HOMEPAGE_FAQ_INDEXES.map((idx) => ALL_STUDIO_FAQS[idx]),
    []
  );

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const savedLang = window.localStorage.getItem(STORAGE_LANG) as Lang | null;
        if (savedLang && LANGS.includes(savedLang)) {
          setLang(savedLang);
        }
        const savedCart = window.localStorage.getItem(STORAGE_CART);
        if (savedCart) {
          const parsed = JSON.parse(savedCart) as Partial<
            Record<ShopProduct['id'], number>
          >;
          setCart({
            'candle-lemongrass': Math.max(0, Number(parsed['candle-lemongrass'] || 0)),
            'oil-jasmine': Math.max(0, Number(parsed['oil-jasmine'] || 0)),
            'soap-herbal': Math.max(0, Number(parsed['soap-herbal'] || 0)),
            'jewelry-thai': Math.max(0, Number(parsed['jewelry-thai'] || 0)),
          });
        }
        const savedBooking = window.localStorage.getItem(STORAGE_BOOKING);
        if (savedBooking) {
          setLastBooking(JSON.parse(savedBooking) as BookingRecord);
        }
        const cachedRaw = window.localStorage.getItem(STORAGE_SETTINGS_CACHE);
        if (cachedRaw) {
          const cached = normalizeStudioSettings(JSON.parse(cachedRaw));
          if (Date.parse(cached.updatedAt) > Date.parse(initialSettings.updatedAt)) {
            setSettings(cached);
          }
        }
      } catch {
        // Ignore storage restrictions.
      }
    }, 0);

    let cancelled = false;
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { settings?: StudioSettings } | null) => {
        if (cancelled || !data?.settings) return;
        const fresh = normalizeStudioSettings(data.settings);
        setSettings((prev) =>
          Date.parse(fresh.updatedAt) >= Date.parse(prev.updatedAt) ? fresh : prev
        );
      })
      .catch(() => {
        // Keep current settings if network request fails.
      });

    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, [initialSettings.updatedAt]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleLangChange = (nextLang: Lang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(STORAGE_LANG, nextLang);
    } catch {
      // ignore
    }
  };

  const openBooking = (
    mode: 'single' | 'couple' = 'single',
    serviceId: MassageService['id'] = 'thaimassage'
  ) => {
    setBookingMode(mode);
    setBookingServiceId(serviceId);
    setBookingOpen(true);
    setMobileMenuOpen(false);
  };

  const handleBookingSaved = (record: BookingRecord) => {
    setLastBooking(record);
    try {
      window.localStorage.setItem(STORAGE_BOOKING, JSON.stringify(record));
    } catch {
      // ignore
    }
  };

  const handleDismissLastBooking = () => {
    setLastBooking(null);
    try {
      window.localStorage.removeItem(STORAGE_BOOKING);
    } catch {
      // ignore
    }
  };

  const updateCartQty = (id: ShopProduct['id'], delta: number) => {
    setCart((prev) => {
      const next = {
        ...prev,
        [id]: Math.max(0, (prev[id] || 0) + delta),
      };
      try {
        window.localStorage.setItem(STORAGE_CART, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleReserveProduct = (id: ShopProduct['id']) => {
    updateCartQty(id, 1);
    setShopDrawerOpen(true);
  };

  const handleClearCart = () => {
    setCart(EMPTY_CART);
    try {
      window.localStorage.removeItem(STORAGE_CART);
    } catch {
      // ignore
    }
  };

  const totalCartCount = Object.values(cart).reduce((sum, n) => sum + n, 0);

  const filteredMassages = useMemo(() => {
    if (filter === 'all') return MASSAGE_SERVICES;
    const minutes = Number(filter);
    return MASSAGE_SERVICES.filter((s) => {
      const opts = settings.pricing.massages[s.id] ?? s.options;
      return opts.some((opt) => opt.minutes === minutes);
    });
  }, [filter, settings.pricing.massages]);

  const studioPhotos = useMemo(
    () => STUDIO_GALLERY.filter((item) => item.kind === 'photo' && item.image),
    []
  );

  const lightboxPhotos = useMemo<LightboxPhoto[]>(
    () =>
      studioPhotos.map((item) => {
        const info = t.studio.items[item.id];
        return {
          src: item.image!,
          alt: info.alt || info.title,
          title: info.title,
          description: info.description,
          imageClassName: item.imageClassName,
        };
      }),
    [studioPhotos, t]
  );

  const filterButtons: Array<{ id: DurationFilter; label: string }> = [
    { id: 'all', label: t.massages.filterAll },
    { id: '30', label: `30 ${t.massages.minSuffix}` },
    { id: '60', label: `60 ${t.massages.minSuffix}` },
    { id: '90', label: `90 ${t.massages.minSuffix}` },
  ];

  const navItems = [
    { href: '/preise', label: 'Massagen & Preise' },
    { href: '/sportmassage-dresden', label: 'Sportmassage' },
    { href: '/paarmassage-dresden', label: 'Paarmassage' },
    { href: '/massage-gutschein-dresden', label: 'Gutscheine' },
    { href: '/ueber-uns', label: 'Über uns' },
    { href: '/faq', label: 'FAQ' },
    { href: '/kontakt', label: 'Kontakt' },
  ];

  const coupleNeck = settings.pricing.coupleVouchers['couple-neck-30'];
  const coupleOil60 = settings.pricing.coupleVouchers['couple-oil-60'];
  const coupleOil90 = settings.pricing.coupleVouchers['couple-oil-90'];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-warm-alabaster-cream text-on-warm-alabaster-cream">
        {/* TOP NAVIGATION BAR */}
        <header className="sticky top-0 z-40 bg-warm-alabaster-cream/95 backdrop-blur-sm border-b border-outline-variant">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 h-[68px] flex items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green rounded-sm"
            >
              <Flower2
                className="w-6 h-6 text-muted-antique-gold shrink-0"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <span className="font-title text-[21px] font-semibold text-deep-dark-olive tracking-tight whitespace-nowrap">
                {STUDIO_CONTACT.brand}
              </span>
            </Link>

            <nav
              aria-label="Hauptnavigation"
              className="hidden lg:flex items-center gap-5 xl:gap-6"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-label text-sm font-semibold text-on-surface-muted hover:text-deep-dark-olive transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <div
                className="hidden xl:flex items-center gap-1 font-label text-xs font-semibold"
                role="group"
                aria-label={t.langLabel}
              >
                {LANGS.map((code, idx) => {
                  const active = code === lang;
                  return (
                    <span key={code} className="inline-flex items-center gap-1">
                      {idx > 0 && (
                        <span className="text-outline-variant" aria-hidden="true">
                          |
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleLangChange(code)}
                        aria-pressed={active}
                        className={`px-1 py-0.5 uppercase tracking-wide rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'text-deep-dark-olive underline underline-offset-4'
                            : 'text-on-surface-muted hover:text-deep-dark-olive'
                        }`}
                      >
                        {code.toUpperCase()}
                      </button>
                    </span>
                  );
                })}
              </div>

              {effectiveBookingUrl ? (
                <a
                  href={effectiveBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  {statusCopy.bookingPendingCta}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openBooking('single', 'thaimassage')}
                  className="inline-flex items-center justify-center px-4 sm:px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  {statusCopy.bookingPendingCta}
                </button>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-deep-dark-olive hover:bg-soft-olive-sage transition-colors shrink-0"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="lg:hidden border-t border-outline-variant bg-warm-alabaster-cream px-5 py-5 flex flex-col gap-4"
              >
                <nav className="flex flex-col">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2.5 text-base font-semibold text-deep-dark-olive border-b border-outline-variant/60 last:border-b-0"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div
                  className="flex items-center gap-2 pt-1"
                  role="group"
                  aria-label={t.langLabel}
                >
                  {LANGS.map((code) => {
                    const active = code === lang;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleLangChange(code)}
                        aria-pressed={active}
                        className={`px-3 h-9 rounded-full text-xs font-semibold uppercase tracking-wide border transition-colors ${
                          active
                            ? 'bg-earthy-olive-green text-on-earthy-olive-green border-earthy-olive-green'
                            : 'bg-surface-container-low text-deep-dark-olive border-outline-variant'
                        }`}
                      >
                        {code.toUpperCase()}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main className="flex-1">
          {/* 1. HERO WITH IMMEDIATE BOOKING */}
          <section className="bg-warm-alabaster-cream py-12 md:py-16 lg:py-20">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col items-start gap-5">
                <p className="font-label text-xs font-semibold tracking-wider text-gold-text">
                  {t.hero.eyebrow}
                </p>

                <div className="flex flex-col gap-2">
                  <h1 className="font-display text-[36px] leading-[42px] sm:text-[44px] sm:leading-[50px] lg:text-[50px] lg:leading-[56px] font-semibold tracking-[-0.015em] text-deep-dark-olive text-balance">
                    {t.hero.title}
                  </h1>
                  <p className="font-headline text-[22px] sm:text-[26px] font-medium italic text-earthy-olive-green">
                    Entspannung, die Sie spüren.
                  </p>
                </div>

                <p className="font-body text-[17px] leading-[28px] text-on-surface-muted max-w-prose">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  {effectiveBookingUrl ? (
                    <a
                      href={effectiveBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors whitespace-nowrap font-label text-sm font-semibold"
                    >
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.hero.ctaPrimary}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openBooking('single', 'thaimassage')}
                      className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors whitespace-nowrap font-label text-sm font-semibold"
                    >
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.hero.ctaPrimary}</span>
                    </button>
                  )}

                  <a
                    href="#massagen"
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-earthy-olive-green text-deep-dark-olive bg-warm-alabaster-cream hover:bg-soft-olive-sage transition-colors whitespace-nowrap font-label text-sm font-semibold"
                  >
                    <span>Massagen &amp; Preise</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <p className="text-xs text-on-surface-muted flex items-center gap-1.5 pt-1">
                  <Cat className="w-3.5 h-3.5 text-earthy-olive-green shrink-0" aria-hidden="true" />
                  <span>
                    Hinweis für Allergiker: Im Studio leben ruhige Katzen.{' '}
                    <Link
                      href="/ueber-uns"
                      className="underline underline-offset-2 hover:text-deep-dark-olive"
                    >
                      Mehr über unser Studio
                    </Link>
                  </span>
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-xl overflow-hidden border border-muted-antique-gold shadow-sm bg-surface-container-low h-[340px] sm:h-[448px]">
                  <Image
                    src={HERO_IMAGE}
                    alt={t.hero.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-deep-dark-olive/75 via-deep-dark-olive/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <p className="absolute bottom-4 left-4 right-4 text-gold-tint font-label text-xs font-semibold tracking-wide">
                    {t.hero.imageCaption}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. TRUST BAR — GOOGLE RATING, PRICES & HOURS */}
          <section className="border-y border-outline-variant bg-surface-container-low py-5">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <a
                href={settings.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-deep-dark-olive hover:text-earthy-olive-green transition-colors tabular-nums"
              >
                <Star className="w-4 h-4 text-muted-antique-gold fill-muted-antique-gold shrink-0" aria-hidden="true" />
                <span className="font-semibold">{t.hero.trustRating}</span>
              </a>
              <Link
                href="/preise"
                className="flex items-center gap-2.5 text-deep-dark-olive hover:text-earthy-olive-green transition-colors tabular-nums"
              >
                <ShieldCheck className="w-4 h-4 text-earthy-olive-green shrink-0" aria-hidden="true" />
                <span className="font-semibold">Ab 35 € · Fair &amp; klar</span>
              </Link>
              <div className="flex items-center gap-2.5 text-deep-dark-olive tabular-nums">
                <Clock className="w-4 h-4 text-earthy-olive-green shrink-0" aria-hidden="true" />
                <span className="font-semibold">{t.hero.trustHours}</span>
              </div>
              <a
                href={settings.contact.phoneHref}
                className="flex items-center gap-2.5 text-deep-dark-olive hover:text-earthy-olive-green transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-earthy-olive-green shrink-0" aria-hidden="true" />
                <span className="font-semibold">{settings.contact.phoneDisplay}</span>
              </a>
            </div>
          </section>

          {/* 3. POPULAR MASSAGES (5 PRIORITY SEO AREAS) */}
          <section className="bg-soft-olive-sage py-14 md:py-16">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                    Beliebte Behandlungen
                  </p>
                  <h2 className="font-headline text-[30px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold text-deep-dark-olive">
                    Unsere gefragtesten Massagen in Dresden
                  </h2>
                </div>
                <Link
                  href="/preise"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-dark-olive hover:text-earthy-olive-green whitespace-nowrap"
                >
                  <span>Alle Preise ansehen</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
                {POPULAR_SERVICE_CARDS.map((card) => (
                  <Link
                    key={card.href}
                    href={card.href}
                    className={`group rounded-xl p-5 border flex flex-col justify-between gap-4 transition-colors ${
                      card.featured
                        ? 'bg-deep-dark-olive text-on-deep-dark-olive border-deep-dark-olive hover:bg-earthy-olive-green'
                        : 'bg-warm-alabaster-cream text-deep-dark-olive border-outline-variant hover:border-muted-antique-gold'
                    }`}
                  >
                    <div className="flex flex-col gap-2">
                      <p
                        className={`font-label text-xs font-semibold tabular-nums ${
                          card.featured ? 'text-gold-tint' : 'text-gold-text'
                        }`}
                      >
                        {card.price}
                      </p>
                      <h3 className="font-title text-[22px] leading-[26px] font-semibold">
                        {card.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          card.featured ? 'text-soft-olive-sage' : 'text-on-surface-muted'
                        }`}
                      >
                        {card.desc}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        card.featured ? 'text-gold-tint' : 'text-earthy-olive-green'
                      }`}
                    >
                      Mehr erfahren
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 4. ALL MASSAGES & PRICES */}
          <section
            id="massagen"
            className="bg-warm-alabaster-cream text-on-warm-alabaster-cream py-16 scroll-mt-16"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-10">
              <div className="flex flex-col items-center text-center gap-4">
                <h2 className="font-headline text-[30px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold text-deep-dark-olive text-balance">
                  {t.massages.title}
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-on-surface-muted max-w-prose">
                  {t.massages.subtitle}
                </p>
                {!settings.pricing.pricesConfirmed && (
                  <p className="font-label text-xs font-semibold text-gold-text">
                    {statusCopy.pricesProvisionalNote}
                  </p>
                )}

                <div
                  className="flex flex-wrap items-center justify-center gap-2 pt-2"
                  role="group"
                  aria-label={t.massages.filterLabel}
                >
                  {filterButtons.map((btn) => {
                    const active = filter === btn.id;
                    return (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setFilter(btn.id)}
                        aria-pressed={active}
                        className={`px-4 h-10 rounded-full font-label text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-earthy-olive-green text-on-earthy-olive-green border border-earthy-olive-green'
                            : 'bg-surface-container-low text-deep-dark-olive border border-outline-variant hover:border-earthy-olive-green'
                        }`}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredMassages.length === 0 ? (
                <p className="text-center text-sm text-on-surface-muted py-8">
                  {t.massages.emptyFilter}
                </p>
              ) : (
                <motion.div
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredMassages.map((service) => {
                      const info = t.massages.items[service.id];
                      const opts =
                        settings.pricing.massages[service.id] ?? service.options;
                      const priceLine = opts
                        .map(
                          (opt) => `${opt.minutes} ${t.massages.minSuffix} ${opt.priceEur} €`
                        )
                        .join(' / ');
                      return (
                        <motion.article
                          layout
                          key={service.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.18 }}
                          className="bg-surface-container-low text-on-warm-alabaster-cream rounded-lg p-7 border border-outline-variant flex flex-col justify-between gap-6 h-full"
                        >
                          <div className="flex flex-col gap-2.5">
                            <Link
                              href={MASSAGE_ROUTE_MAP[service.id]}
                              className="font-headline text-[24px] leading-[30px] font-semibold text-deep-dark-olive hover:text-earthy-olive-green transition-colors w-fit"
                            >
                              {info.name}
                            </Link>
                            <p className="font-label text-sm font-semibold text-earthy-olive-green tabular-nums">
                              {priceLine}
                            </p>
                            <p className="font-body text-[15px] leading-[24px] text-on-surface-muted">
                              {info.description}
                            </p>
                          </div>
                          <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => openBooking('single', service.id)}
                              className="font-label text-sm font-semibold text-deep-dark-olive hover:text-earthy-olive-green transition-colors whitespace-nowrap"
                            >
                              {statusCopy.bookingPendingCta} →
                            </button>
                            <Link
                              href={MASSAGE_ROUTE_MAP[service.id]}
                              className="font-label text-xs font-semibold text-earthy-olive-green hover:text-deep-dark-olive transition-colors whitespace-nowrap"
                            >
                              {statusCopy.whatsappPendingShort}
                            </Link>
                          </footer>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          </section>

          {/* 5. WHY CHOOSE THAIHAUSMASSAGE (TECHNIQUES) */}
          <section
            id="techniken"
            className="bg-soft-olive-sage text-on-soft-olive-sage py-14 md:py-16 scroll-mt-16"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-6 flex flex-col gap-2">
                  <p className="font-label text-xs font-semibold tracking-wider text-gold-text">
                    {t.techniques.eyebrow}
                  </p>
                  <h2 className="font-headline text-[30px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold text-deep-dark-olive text-balance">
                    Warum Thaihausmassage Dresden?
                  </h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-muted">
                    {t.techniques.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {TECHNIQUES.map((item) => {
                  const info = t.techniques.items[item.id];
                  return (
                    <article
                      key={item.id}
                      className="bg-warm-alabaster-cream rounded-lg overflow-hidden border border-outline-variant flex flex-col h-full"
                    >
                      <div className="relative w-full h-52 bg-surface-container-low">
                        <Image
                          src={item.image}
                          alt={info.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, 360px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-center"
                        />
                      </div>
                      <div className="p-6 flex flex-col gap-2">
                        <h3 className="font-title text-[22px] leading-[28px] font-semibold text-deep-dark-olive">
                          {info.title}
                        </h3>
                        <p className="font-body text-[14px] leading-[22px] text-on-surface-muted">
                          {info.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 6. CUSTOMER REVIEWS (HONEST GOOGLE RATING & DIRECT LINK) */}
          <section className="bg-warm-alabaster-cream py-14 md:py-16">
            <div className="max-w-6xl mx-auto px-5 sm:px-6">
              <div className="rounded-xl bg-surface-container-low border border-outline-variant p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col gap-3">
                  <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                    Kundenbewertungen
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-5xl font-semibold text-deep-dark-olive tabular-nums">
                      4,9
                    </span>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-0.5 text-muted-antique-gold" aria-label="4,9 von 5 Sternen">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-muted-antique-gold"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-on-surface-muted">
                        Bewertung auf Google
                      </span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-on-surface-muted">
                    Lesen Sie echte Erfahrungsberichte unserer Gäste direkt auf Google oder teilen Sie Ihren eigenen Besuch in Dresden-Pieschen.
                  </p>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                    <div className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4">
                      <p className="font-semibold text-deep-dark-olive">Ruhige Atmosphäre</p>
                      <p className="text-xs text-on-surface-muted pt-1">
                        Warmes Licht, angenehme Düfte und gepflegte Räume.
                      </p>
                    </div>
                    <div className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4">
                      <p className="font-semibold text-deep-dark-olive">Individueller Druck</p>
                      <p className="text-xs text-on-surface-muted pt-1">
                        Von sanft bis kräftig genau auf Sie abgestimmt.
                      </p>
                    </div>
                    <div className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4">
                      <p className="font-semibold text-deep-dark-olive">Faire Preise</p>
                      <p className="text-xs text-on-surface-muted pt-1">
                        Klare Zeiten ab 35 € direkt in der Bürgerstraße 33.
                      </p>
                    </div>
                  </div>
                  <a
                    href={settings.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold w-fit"
                  >
                    <span>Alle Bewertungen auf Google ansehen</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 7. COUPLES MASSAGE & GIFT VOUCHERS (SEPARATED) */}
          <section className="bg-soft-olive-sage py-14 md:py-16">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="rounded-xl bg-warm-alabaster-cream border border-outline-variant p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <div className="w-11 h-11 rounded-full bg-soft-olive-sage flex items-center justify-center text-earthy-olive-green">
                    <Heart className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-headline text-[28px] font-semibold text-deep-dark-olive">
                    Paarmassagen in Dresden
                  </h2>
                  <p className="text-sm leading-relaxed text-on-surface-muted">
                    Gemeinsam abschalten — für Paare, Freunde oder Familie. Jeder wählt die eigene Druckstärke (sanft, mittel oder kräftig).
                  </p>
                  <p className="text-sm font-semibold text-earthy-olive-green tabular-nums">
                    {coupleNeck.minutes} Min. {coupleNeck.priceEur} € ·{' '}
                    {coupleOil60.minutes} Min. {coupleOil60.priceEur} € ·{' '}
                    {coupleOil90.minutes} Min. {coupleOil90.priceEur} €
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openBooking('couple', 'thai-oil')}
                    className="inline-flex items-center px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green text-sm font-semibold transition-colors"
                  >
                    Paarmassage buchen
                  </button>
                  <Link
                    href="/paarmassage-dresden"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-earthy-olive-green hover:text-deep-dark-olive"
                  >
                    Details
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <article className="rounded-xl bg-gold-tint border border-muted-antique-gold p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <div className="w-11 h-11 rounded-full bg-deep-dark-olive flex items-center justify-center text-gold-tint">
                    <Gift className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-headline text-[28px] font-semibold text-on-muted-antique-gold">
                    Geschenkgutscheine
                  </h2>
                  <p className="text-sm leading-relaxed text-on-muted-antique-gold/90">
                    Verschenken Sie echte Erholung: für Einzelmassagen ab 35 €, Paarmassagen ab 70 € oder als Wunschbetrag zur Abholung im Studio.
                  </p>
                  <p className="text-sm font-semibold text-deep-dark-olive">
                    Persönlich bereitgelegt · Mo–Sa 09–19 Uhr
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/massage-gutschein-dresden"
                    className="inline-flex items-center px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green text-sm font-semibold transition-colors"
                  >
                    Gutschein ansehen
                  </Link>
                  <a
                    href={settings.contact.phoneHref}
                    className="text-sm font-semibold text-deep-dark-olive hover:underline tabular-nums"
                  >
                    {settings.contact.phoneDisplay}
                  </a>
                </div>
              </article>
            </div>
          </section>

          {/* 8. ABOUT LADDA & 9. AUTHENTIC STUDIO GALLERY */}
          <section
            id="studio"
            className="bg-warm-alabaster-cream text-on-warm-alabaster-cream py-16 scroll-mt-16"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-6 flex flex-col gap-2">
                  <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                    Über Ladda &amp; das Studio
                  </p>
                  <h2 className="font-headline text-[30px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold text-deep-dark-olive text-balance">
                    Herzliche Betreuung in der Bürgerstraße 33
                  </h2>
                </div>
                <div className="lg:col-span-6 flex flex-col gap-3">
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-muted">
                    Inhaberin Ladda Sinpichai und ihre erfahrenen Therapeutinnen empfangen Damen und Herren in ruhigen, gepflegten Räumen — seriös, aufmerksam und immer abgestimmt auf Ihre gewünschte Druckstärke.
                  </p>
                  <Link
                    href="/ueber-uns"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-earthy-olive-green hover:text-deep-dark-olive w-fit"
                  >
                    <span>Mehr über Ladda, Katzen &amp; Aquarium</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch">
                {studioPhotos.map((item, idx) => {
                  const info = t.studio.items[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`${info.title} — ${t.studio.expandHint}`}
                      className="group relative rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low h-64 text-left"
                    >
                      <Image
                        src={item.image!}
                        alt={info.alt || info.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 360px"
                        referrerPolicy="no-referrer"
                        className={`${
                          item.imageClassName || 'object-cover object-center'
                        } transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep-dark-olive/80 via-deep-dark-olive/25 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                      <span className="absolute bottom-3.5 left-4 right-12 font-label text-xs font-semibold text-warm-alabaster-cream tracking-wide">
                        {info.label}
                      </span>
                      <span className="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-deep-dark-olive/70 text-warm-alabaster-cream flex items-center justify-center">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 10. FREQUENTLY ASKED QUESTIONS */}
          <section className="bg-soft-olive-sage py-14 md:py-16">
            <div className="max-w-4xl mx-auto px-5 sm:px-6 flex flex-col gap-7">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                    Häufige Fragen
                  </p>
                  <h2 className="font-headline text-[30px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold text-deep-dark-olive">
                    Gut zu wissen vor Ihrem Besuch
                  </h2>
                </div>
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-dark-olive hover:text-earthy-olive-green whitespace-nowrap"
                >
                  <span>Alle 14 Fragen</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <FaqAccordion items={homeFaqs} />
            </div>
          </section>

          {/* 11. MAPS, PARKING & DIRECTIONS */}
          <section
            id="buchen"
            className="bg-warm-alabaster-cream py-14 md:py-16 scroll-mt-16"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-6">
              {lastBooking && (
                <div className="rounded-lg bg-gold-tint border border-muted-antique-gold px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-col gap-0.5 text-sm text-deep-dark-olive">
                    <span className="font-semibold">
                      {t.booking.savedBannerTitle}: {lastBooking.treatmentName}
                    </span>
                    <span className="text-gold-text tabular-nums">
                      {lastBooking.date} · {lastBooking.time} ·{' '}
                      {lastBooking.durationMinutes} {t.massages.minSuffix} (
                      {lastBooking.priceEur} €)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleDismissLastBooking}
                    className="self-start sm:self-center text-xs font-semibold text-deep-dark-olive hover:text-earthy-olive-green transition-colors whitespace-nowrap"
                  >
                    {t.booking.savedBannerClear}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                    {localAreaCopy.heading}
                  </p>
                  <h2 className="font-headline text-[30px] leading-[36px] font-semibold text-deep-dark-olive">
                    So finden Sie uns in Dresden-Pieschen
                  </h2>
                  <p className="text-sm leading-relaxed text-on-surface-muted">
                    {localAreaCopy.neighborhoods}
                  </p>
                  <p className="text-xs font-semibold text-deep-dark-olive flex items-start gap-2 tabular-nums">
                    <MapPin className="w-4 h-4 text-earthy-olive-green shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{localAreaCopy.transit}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => openBooking('single', 'thaimassage')}
                      className="inline-flex items-center gap-2 px-6 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold"
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>{bookingActive ? t.booking.ctaGoogle : statusCopy.bookingPendingCta}</span>
                    </button>
                    {settings.contact.whatsappEnabled && (
                      <a
                        href={buildConfiguredWhatsAppHref(
                          settings,
                          'Hallo Thaihausmassage, ich möchte gerne einen Termin buchen.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 h-11 rounded-full border border-earthy-olive-green text-deep-dark-olive hover:bg-soft-olive-sage transition-colors text-sm font-semibold"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{t.booking.ctaWhatsapp}</span>
                      </a>
                    )}
                    <a
                      href={settings.contact.phoneHref}
                      className="text-sm font-semibold text-earthy-olive-green hover:underline tabular-nums px-2"
                    >
                      {settings.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <LazyMapCard mapsUrl={settings.contact.mapsUrl} />
                </div>
              </div>
            </div>
          </section>

          {/* 12. STUDIO BOUTIQUE */}
          <section
            id="shop"
            className="bg-surface-container-low border-t border-outline-variant py-14 md:py-16 scroll-mt-16"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-10">
              <div className="flex flex-col items-center text-center gap-3">
                <p className="font-label text-xs font-semibold tracking-wider text-gold-text">
                  {t.shop.eyebrow}
                </p>
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[34px] md:leading-[42px] font-semibold text-deep-dark-olive text-balance">
                  {t.shop.title}
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-on-surface-muted max-w-prose">
                  {t.shop.subtitle}
                </p>
                {totalCartCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setShopDrawerOpen(true)}
                    className="mt-1 inline-flex items-center gap-2 px-5 h-10 rounded-full bg-soft-olive-sage border border-earthy-olive-green/40 text-deep-dark-olive text-xs font-semibold hover:bg-earthy-olive-green hover:text-on-earthy-olive-green transition-colors tabular-nums"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {t.shop.bagButton} ({totalCartCount})
                    </span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                {SHOP_PRODUCTS.map((product) => {
                  const info = t.shop.items[product.id];
                  const qty = cart[product.id] || 0;
                  return (
                    <article
                      key={product.id}
                      className="group bg-warm-alabaster-cream rounded-xl border border-outline-variant hover:border-muted-antique-gold transition-colors overflow-hidden flex flex-col h-full"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-soft-olive-sage/40">
                        <Image
                          src={product.image}
                          alt={info.name}
                          fill
                          loading="lazy"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1 gap-2.5">
                        <span className="font-label text-[11px] font-semibold tracking-wider text-gold-text uppercase">
                          {info.meta}
                        </span>
                        <h3 className="font-title text-[20px] leading-[25px] font-semibold text-deep-dark-olive">
                          {info.name}
                        </h3>
                        <p className="font-body text-[13px] leading-[20px] text-on-surface-muted">
                          {info.description}
                        </p>
                        <div className="mt-auto pt-3 border-t border-outline-variant/70">
                          <button
                            type="button"
                            onClick={() => handleReserveProduct(product.id)}
                            className="font-label text-xs font-semibold text-earthy-olive-green hover:text-deep-dark-olive transition-colors text-left"
                          >
                            {t.shop.reserveCta}
                            {qty > 0 ? ` (${qty} ${t.shop.addedBadge})` : ''}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* 13. CONTACT & FULL SEO FOOTER */}
        <SiteFooter settings={settings} />

        {/* Mobile Sticky Bottom Bar */}
        <MobileStickyBar
          settings={settings}
          onOpenBooking={() => openBooking('single', 'thaimassage')}
        />

        {/* Modals & Drawers */}
        <BookingModal
          open={bookingOpen}
          initialMode={bookingMode}
          initialServiceId={bookingServiceId}
          settings={settings}
          statusCopy={statusCopy}
          calendarCopy={calendarCopy}
          t={t}
          onClose={() => setBookingOpen(false)}
          onSaved={handleBookingSaved}
        />

        <ShopReservationDrawer
          open={shopDrawerOpen}
          cart={cart}
          settings={settings}
          statusCopy={statusCopy}
          t={t}
          onClose={() => setShopDrawerOpen(false)}
          onUpdateQty={updateCartQty}
          onClear={handleClearCart}
        />

        <LightboxModal
          photos={lightboxPhotos}
          activeIndex={lightboxIndex}
          t={t}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(idx) => setLightboxIndex(idx)}
        />

        <LegalModal
          kind={legalKind}
          settings={settings}
          statusCopy={statusCopy}
          t={t}
          onClose={() => setLegalKind(null)}
        />
      </div>
    </MotionConfig>
  );
}
