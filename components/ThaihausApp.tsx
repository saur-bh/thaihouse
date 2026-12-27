'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  Cat,
  Clock,
  Fish,
  Flame,
  Flower2,
  Gift,
  HandHeart,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  PawPrint,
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
  PET_SHOWCASE_COPY,
  STATUS_COPY,
  buildConfiguredWhatsAppHref,
  getEffectiveBookingUrl,
  isBookingActive,
  normalizeStudioSettings,
  type StudioSettings,
} from '@/lib/site-settings';
import { LOCAL_AREA_COPY } from '@/lib/seo';
import { TRANSLATIONS } from '@/lib/translations';
import BookingModal, { type BookingRecord } from './BookingModal';
import ShopReservationDrawer from './ShopReservationDrawer';
import LightboxModal, { type LightboxPhoto } from './LightboxModal';
import LegalModal from './LegalModal';
import AnnouncementBanner from './AnnouncementBanner';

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
  const petCopy = PET_SHOWCASE_COPY[lang];
  const localAreaCopy = LOCAL_AREA_COPY[lang];
  const effectiveBookingUrl = getEffectiveBookingUrl(settings);
  const bookingActive = isBookingActive(settings);

  // Hydrate saved preferences and browser-local reservation data after mount.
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
        // Ignore storage access errors in restricted browsers.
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

  const coupleVoucherSummary = useMemo(() => {
    const neck = settings.pricing.coupleVouchers['couple-neck-30'];
    const oil60 = settings.pricing.coupleVouchers['couple-oil-60'];
    const oil90 = settings.pricing.coupleVouchers['couple-oil-90'];
    return `${t.massages.voucher.options['couple-neck-30']} ${neck.minutes} ${t.massages.minSuffix} ${neck.priceEur} € · ${t.massages.items['thai-oil'].name} ${oil60.minutes} ${t.massages.minSuffix} ${oil60.priceEur} € / ${oil90.minutes} ${t.massages.minSuffix} ${oil90.priceEur} €`;
  }, [settings.pricing.coupleVouchers, t]);

  const lightboxPhotos = useMemo<LightboxPhoto[]>(() => {
    const galleryPhotos = STUDIO_GALLERY.filter(
      (item) => item.kind === 'photo' && item.image
    ).map((item) => {
      const info = t.studio.items[item.id];
      return {
        src: item.image!,
        alt: info.alt || info.title,
        title: info.title,
        description: info.description,
        imageClassName: item.imageClassName,
      };
    });
    return [
      ...galleryPhotos,
      {
        src: '/images/studio_cats_cozy_1798198469829.jpg',
        alt: petCopy.catsAlt,
        title: petCopy.catsLabel,
        description: petCopy.description,
        imageClassName: 'object-cover object-center',
      },
      {
        src: '/images/studio_fishtank_clean_1798199246349.jpg',
        alt: petCopy.fishAlt,
        title: petCopy.fishLabel,
        description: petCopy.description,
        imageClassName: 'object-cover object-center',
      },
    ];
  }, [petCopy, t]);

  const filterButtons: Array<{ id: DurationFilter; label: string }> = [
    { id: 'all', label: t.massages.filterAll },
    { id: '30', label: `30 ${t.massages.minSuffix}` },
    { id: '60', label: `60 ${t.massages.minSuffix}` },
    { id: '90', label: `90 ${t.massages.minSuffix}` },
  ];

  const navItems = [
    { href: '#techniken', label: t.nav.techniques },
    { href: '#massagen', label: t.nav.massages },
    { href: '#studio', label: t.nav.studio },
    { href: '#shop', label: t.nav.shop },
    { href: '#buchen', label: t.nav.contact },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-warm-alabaster-cream text-on-warm-alabaster-cream">
        {/* ADMIN-CONTROLLED ANNOUNCEMENT / OFFER BANNER */}
        <AnnouncementBanner banner={settings.banner} />

        {/* TOP NAVIGATION BAR */}
        <header className="sticky top-0 z-40 bg-warm-alabaster-cream/95 backdrop-blur-sm border-b border-outline-variant">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 h-[68px] flex items-center justify-between gap-6">
            {/* Zone 1: Brand wordmark */}
            <a
              href="#"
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
            </a>

            {/* Zone 2: Navigation links */}
            <nav
              aria-label="Hauptnavigation"
              className="hidden lg:flex items-center gap-7"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-label text-sm font-semibold text-on-surface-muted hover:text-deep-dark-olive transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: Language switch + primary action */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <div
                className="hidden md:flex items-center gap-1 font-label text-xs font-semibold"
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
                        className={`px-1 py-0.5 uppercase tracking-wide rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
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
                  className="inline-flex items-center justify-center px-4 sm:px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green focus-visible:ring-offset-2"
                >
                  {t.nav.book}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openBooking('single', 'thaimassage')}
                  className="inline-flex items-center justify-center px-4 sm:px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green focus-visible:ring-offset-2"
                >
                  {bookingActive ? t.nav.book : statusCopy.bookingPendingCta}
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

          {/* Mobile Menu Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="lg:hidden border-t border-outline-variant bg-warm-alabaster-cream px-5 py-5 flex flex-col gap-4"
              >
                <nav className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2 text-base font-semibold text-deep-dark-olive border-b border-outline-variant/60 last:border-b-0"
                    >
                      {item.label}
                    </a>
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
          {/* HERO SECTION */}
          <section className="bg-warm-alabaster-cream py-12 md:py-16 lg:py-20">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col items-start gap-6">
                <p className="font-label text-xs font-semibold tracking-wider text-gold-text">
                  {t.hero.eyebrow}
                </p>

                <h1 className="font-display text-[34px] leading-[40px] sm:text-[42px] sm:leading-[48px] lg:text-[48px] lg:leading-[54px] font-semibold tracking-[-0.015em] text-deep-dark-olive text-balance">
                  {t.hero.title}
                </h1>

                <p className="font-body text-[17px] leading-[28px] text-on-surface-muted max-w-prose">
                  {t.hero.subtitle}
                </p>

                {/* Quick Action CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  {effectiveBookingUrl ? (
                    <a
                      href={effectiveBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors duration-150 whitespace-nowrap font-label text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green focus-visible:ring-offset-2"
                    >
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.hero.ctaPrimary}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openBooking('single', 'thaimassage')}
                      className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors duration-150 whitespace-nowrap font-label text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green focus-visible:ring-offset-2"
                    >
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {bookingActive
                          ? t.hero.ctaPrimary
                          : statusCopy.bookingPendingCta}
                      </span>
                    </button>
                  )}

                  {settings.contact.whatsappEnabled ? (
                    <a
                      href={buildConfiguredWhatsAppHref(
                        settings,
                        'Hallo Thaihausmassage, ich möchte gerne einen Termin anfragen.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-earthy-olive-green text-deep-dark-olive bg-warm-alabaster-cream hover:bg-soft-olive-sage transition-colors duration-150 whitespace-nowrap font-label text-sm font-semibold"
                    >
                      <MessageCircle
                        className="w-4 h-4 text-earthy-olive-green shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t.hero.ctaWhatsapp}</span>
                    </a>
                  ) : (
                    <a
                      href={settings.contact.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-earthy-olive-green text-deep-dark-olive bg-warm-alabaster-cream hover:bg-soft-olive-sage transition-colors duration-150 whitespace-nowrap font-label text-sm font-semibold tabular-nums"
                    >
                      <Phone
                        className="w-4 h-4 text-earthy-olive-green shrink-0"
                        aria-hidden="true"
                      />
                      <span>{settings.contact.phoneDisplay}</span>
                    </a>
                  )}
                </div>

                {/* Trust Micro-Row */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-2 text-on-surface-muted font-body text-[13px]">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Star
                      className="w-4 h-4 text-muted-antique-gold fill-muted-antique-gold shrink-0"
                      aria-hidden="true"
                    />
                    {t.hero.trustRating}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock
                      className="w-4 h-4 text-earthy-olive-green shrink-0"
                      aria-hidden="true"
                    />
                    {t.hero.trustHours}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <PawPrint
                      className="w-4 h-4 text-earthy-olive-green shrink-0"
                      aria-hidden="true"
                    />
                    {t.hero.trustPets}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      className="w-4 h-4 text-earthy-olive-green shrink-0"
                      aria-hidden="true"
                    />
                    {t.hero.trustSerious}
                  </span>
                </div>
              </div>

              {/* Right Column: Main Studio Hero Photo */}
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

          {/* SECTION 2 — MASSAGE-TECHNIKEN */}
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
                    {t.techniques.title}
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

          {/* SECTION 3 — MASSAGEN & PREISE */}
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
                        className={`px-4 h-10 rounded-full font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green focus-visible:ring-offset-2 ${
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
                            <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-deep-dark-olive">
                              {info.name}
                            </h3>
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
                              {settings.contact.onlineBookingEnabled
                                ? t.massages.bookLink
                                : `${statusCopy.bookingPendingCta} →`}
                            </button>
                            {settings.contact.whatsappEnabled ? (
                              <a
                                href={buildConfiguredWhatsAppHref(
                                  settings,
                                  info.whatsappText
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-label text-xs font-semibold text-earthy-olive-green hover:text-deep-dark-olive transition-colors whitespace-nowrap"
                              >
                                {t.massages.whatsappLink}
                              </a>
                            ) : (
                              <span className="font-label text-xs text-on-surface-muted whitespace-nowrap">
                                {statusCopy.whatsappPendingShort}
                              </span>
                            )}
                          </footer>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Couples & Gift Voucher Banner */}
              <div className="bg-gold-tint rounded-lg px-6 py-5 border border-muted-antique-gold flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-deep-dark-olive flex items-center justify-center shrink-0">
                    <Gift className="w-5 h-5 text-gold-tint" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-[21px] font-semibold text-on-muted-antique-gold">
                      {t.massages.voucher.title}
                    </h3>
                    <p className="font-body text-[13px] text-gold-text tabular-nums">
                      {coupleVoucherSummary}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking('couple', 'thai-oil')}
                  className="font-label text-sm font-semibold text-deep-dark-olive hover:text-earthy-olive-green whitespace-nowrap transition-colors shrink-0"
                >
                  {t.massages.voucher.cta}
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 4 — UNSER STUDIO & ATMOSPHÄRE */}
          <section
            id="studio"
            className="bg-soft-olive-sage text-on-soft-olive-sage py-16 scroll-mt-16"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-6 flex flex-col gap-2">
                  <p className="font-label text-xs font-semibold tracking-wider text-gold-text">
                    {t.studio.eyebrow}
                  </p>
                  <h2 className="font-headline text-[30px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold text-deep-dark-olive text-balance">
                    {t.studio.title}
                  </h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-muted">
                    {t.studio.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                {STUDIO_GALLERY.map((item) => {
                  const info = t.studio.items[item.id];
                  if (item.kind === 'photo' && item.image) {
                    const photoIndex = lightboxPhotos.findIndex(
                      (p) => p.title === info.title
                    );
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setLightboxIndex(photoIndex >= 0 ? photoIndex : 0)
                        }
                        aria-label={`${info.title} — ${t.studio.expandHint}`}
                        className="group relative rounded-lg overflow-hidden border border-outline-variant bg-warm-alabaster-cream h-64 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green"
                      >
                        <Image
                          src={item.image}
                          alt={info.alt || info.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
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
                        <span className="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-deep-dark-olive/70 text-warm-alabaster-cream flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  }

                  if (item.kind === 'atmosphere') {
                    const Icon = item.id === 'candles' ? Flame : HandHeart;
                    return (
                      <article
                        key={item.id}
                        className="bg-warm-alabaster-cream text-on-warm-alabaster-cream rounded-lg p-6 border border-outline-variant flex flex-col items-center justify-center text-center gap-3 h-64"
                      >
                        <Icon
                          className="w-9 h-9 text-muted-antique-gold shrink-0"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <div className="flex flex-col gap-1.5 max-w-[26ch]">
                          <h3 className="font-title text-[21px] font-semibold text-deep-dark-olive">
                            {info.title}
                          </h3>
                          <p className="font-body text-[13px] leading-[20px] text-on-surface-muted">
                            {info.description}
                          </p>
                        </div>
                      </article>
                    );
                  }

                  return (
                    <article
                      key={item.id}
                      className="bg-warm-alabaster-cream text-on-warm-alabaster-cream rounded-lg p-6 border border-muted-antique-gold flex flex-col items-center justify-center text-center gap-3 h-64"
                    >
                      <Cat
                        className="w-10 h-10 text-earthy-olive-green shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1.5 max-w-[26ch]">
                        <h3 className="font-title text-[21px] font-semibold text-deep-dark-olive">
                          {info.title}
                        </h3>
                        <p className="font-body text-[13px] leading-[20px] text-on-surface-muted">
                          {info.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Pet-Friendly Feature Strip: Studio Cats & Real Fish Tank */}
              <div className="rounded-xl bg-warm-alabaster-cream border border-muted-antique-gold p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col gap-3">
                  <div className="flex items-center gap-2.5 text-earthy-olive-green">
                    <Cat className="w-5 h-5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    <Fish className="w-5 h-5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    <span className="font-label text-xs font-semibold tracking-wider text-gold-text">
                      {petCopy.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-headline text-[24px] leading-[30px] md:text-[28px] md:leading-[34px] font-semibold text-deep-dark-olive text-balance">
                    {petCopy.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-on-surface-muted">
                    {petCopy.description}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        Math.max(0, lightboxPhotos.length - 2)
                      )
                    }
                    aria-label={`${petCopy.catsLabel} — ${t.studio.expandHint}`}
                    className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green"
                  >
                    <Image
                      src="/images/studio_cats_cozy_1798198469829.jpg"
                      alt={petCopy.catsAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-deep-dark-olive/80 via-deep-dark-olive/25 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 left-3.5 right-10 font-label text-xs font-semibold text-warm-alabaster-cream tracking-wide">
                      {petCopy.catsLabel}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-deep-dark-olive/70 text-warm-alabaster-cream flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        Math.max(0, lightboxPhotos.length - 1)
                      )
                    }
                    aria-label={`${petCopy.fishLabel} — ${t.studio.expandHint}`}
                    className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green"
                  >
                    <Image
                      src="/images/studio_fishtank_clean_1798199246349.jpg"
                      alt={petCopy.fishAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-deep-dark-olive/80 via-deep-dark-olive/25 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 left-3.5 right-10 font-label text-xs font-semibold text-warm-alabaster-cream tracking-wide">
                      {petCopy.fishLabel}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-deep-dark-olive/70 text-warm-alabaster-cream flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5 — FÜR ZUHAUSE */}
          <section
            id="shop"
            className="bg-warm-alabaster-cream text-on-warm-alabaster-cream py-16 md:py-20 scroll-mt-16"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-12">
              <div className="flex flex-col items-center text-center gap-3">
                <p className="font-label text-xs font-semibold tracking-wider text-gold-text">
                  {t.shop.eyebrow}
                </p>
                <h2 className="font-headline text-[30px] leading-[36px] md:text-[38px] md:leading-[46px] font-semibold text-deep-dark-olive text-balance">
                  {t.shop.title}
                </h2>
                <p className="font-body text-[15px] leading-[25px] text-on-surface-muted max-w-prose">
                  {t.shop.subtitle}
                </p>
                {totalCartCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setShopDrawerOpen(true)}
                    className="mt-2 inline-flex items-center gap-2 px-5 h-10 rounded-full bg-soft-olive-sage border border-earthy-olive-green/40 text-deep-dark-olive text-xs font-semibold hover:bg-earthy-olive-green hover:text-on-earthy-olive-green transition-colors tabular-nums"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {t.shop.bagButton} ({totalCartCount})
                    </span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                {SHOP_PRODUCTS.map((product) => {
                  const info = t.shop.items[product.id];
                  const qty = cart[product.id] || 0;
                  return (
                    <article
                      key={product.id}
                      className="group bg-surface-container-low rounded-xl border border-outline-variant hover:border-muted-antique-gold transition-colors duration-200 overflow-hidden flex flex-col h-full shadow-[0_1px_2px_rgba(30,38,22,0.04)]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-soft-olive-sage/40">
                        <Image
                          src={product.image}
                          alt={info.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="p-5 flex flex-col flex-1 gap-3">
                        <div className="flex flex-col gap-1.5">
                          <span className="font-label text-[11px] font-semibold tracking-wider text-gold-text uppercase">
                            {info.meta}
                          </span>
                          <h3 className="font-title text-[21px] leading-[26px] font-semibold text-deep-dark-olive">
                            {info.name}
                          </h3>
                          <p className="font-body text-[13px] leading-[20px] text-on-surface-muted">
                            {info.description}
                          </p>
                        </div>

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

          {/* SECTION 6 — ONLINE-TERMIN, GOOGLE & INSTAGRAM */}
          <section
            id="buchen"
            className="bg-soft-olive-sage py-14 md:py-16 scroll-mt-16"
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

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 bg-warm-alabaster-cream rounded-lg p-8 border border-outline-variant flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <p className="font-label text-xs font-semibold tracking-wider text-gold-text tabular-nums">
                      {t.booking.eyebrow}
                    </p>
                    <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold text-deep-dark-olive text-balance">
                      {t.booking.title}
                    </h2>
                    <p className="font-body text-[15px] leading-[24px] text-on-surface-muted">
                      {bookingActive
                        ? t.booking.subtitle
                        : statusCopy.bookingPendingNote}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3.5">
                    {effectiveBookingUrl ? (
                      <a
                        href={effectiveBookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 h-12 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap"
                      >
                        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{t.booking.ctaGoogle}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openBooking('single', 'thaimassage')}
                        className="inline-flex items-center gap-2 px-6 h-12 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap"
                      >
                        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {bookingActive
                            ? t.booking.ctaGoogle
                            : statusCopy.bookingPendingCta}
                        </span>
                      </button>
                    )}

                    {settings.contact.whatsappEnabled ? (
                      <a
                        href={buildConfiguredWhatsAppHref(
                          settings,
                          'Hallo Thaihausmassage, ich möchte gerne einen Termin buchen.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 h-12 rounded-full border border-earthy-olive-green text-deep-dark-olive bg-warm-alabaster-cream hover:bg-soft-olive-sage transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap"
                      >
                        <span>{t.booking.ctaWhatsapp}</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-5 h-12 rounded-full border border-outline-variant text-on-surface-muted bg-surface-container-low font-label text-sm font-semibold whitespace-nowrap">
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{statusCopy.whatsappPending}</span>
                      </span>
                    )}
                    <a
                      href={settings.contact.phoneHref}
                      className="inline-flex items-center px-3 h-12 font-label text-sm font-semibold text-earthy-olive-green hover:text-deep-dark-olive tabular-nums whitespace-nowrap"
                    >
                      {settings.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-warm-alabaster-cream rounded-lg p-8 border border-outline-variant flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <p className="font-label text-xs font-semibold tracking-wider text-gold-text">
                      {t.booking.socialEyebrow}
                    </p>
                    <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-deep-dark-olive">
                      {t.booking.socialTitle}
                    </h3>
                    <p className="font-body text-[15px] leading-[24px] text-on-surface-muted">
                      {t.booking.socialSubtitle}
                    </p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <a
                      href={settings.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-lg bg-surface-container-low border border-outline-variant hover:border-earthy-olive-green transition-colors duration-150"
                    >
                      <span className="font-label text-sm font-semibold text-deep-dark-olive truncate">
                        Instagram · {settings.contact.instagramHandle}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-earthy-olive-green shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href={settings.contact.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-lg bg-surface-container-low border border-outline-variant hover:border-earthy-olive-green transition-colors duration-150"
                    >
                      <span className="font-label text-sm font-semibold text-deep-dark-olive truncate tabular-nums">
                        {t.booking.mapsLabel}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-earthy-olive-green shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-warm-alabaster-cream border border-outline-variant px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                <div className="inline-flex items-center gap-2 text-earthy-olive-green shrink-0">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-label text-xs font-semibold uppercase tracking-wider">
                    {localAreaCopy.heading}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 text-sm leading-relaxed">
                  <p className="text-deep-dark-olive">{localAreaCopy.neighborhoods}</p>
                  <p className="text-xs text-on-surface-muted tabular-nums">
                    {localAreaCopy.transit}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer
          id="kontakt"
          className="bg-deep-dark-olive text-on-deep-dark-olive py-14"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-on-deep-dark-olive">
                  {STUDIO_CONTACT.brand}
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-soft-olive-sage">
                  {STUDIO_CONTACT.street}
                  <br />
                  {STUDIO_CONTACT.city}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-title text-[20px] font-semibold text-on-deep-dark-olive">
                  {t.footer.contactTitle}
                </h3>
                <div className="flex flex-col gap-1.5 font-body text-[15px] leading-[24px] text-soft-olive-sage tabular-nums">
                  <a
                    href={settings.contact.phoneHref}
                    className="hover:text-on-deep-dark-olive transition-colors w-fit"
                  >
                    {t.footer.telPrefix}: {settings.contact.phoneDisplay}
                  </a>
                  {settings.contact.whatsappEnabled ? (
                    <a
                      href={`https://wa.me/${settings.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-on-deep-dark-olive transition-colors w-fit"
                    >
                      {t.footer.whatsappPrefix}:{' '}
                      {settings.contact.whatsappDisplay}
                    </a>
                  ) : (
                    <span className="text-soft-olive-sage/80 w-fit">
                      {t.footer.whatsappPrefix}: {statusCopy.whatsappPending}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-title text-[20px] font-semibold text-on-deep-dark-olive">
                  {t.footer.hoursTitle}
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-soft-olive-sage tabular-nums">
                  {t.footer.hoursLine1}
                  <br />
                  {t.footer.hoursLine2}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-earthy-olive-green flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-[13px] text-soft-olive-sage">
                <span>{t.footer.seriousNote}</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setLegalKind('imprint')}
                  className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                >
                  {t.footer.imprint}
                </button>
                <span aria-hidden="true">·</span>
                <Link
                  href="/privacy-policy"
                  className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                >
                  {t.footer.privacy}
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  href="/admin"
                  className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                >
                  {statusCopy.settingsLink}
                </Link>
              </div>
              <p className="font-body text-[13px] text-soft-olive-sage tabular-nums">
                {t.footer.copyright}
              </p>
            </div>
          </div>
        </footer>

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
