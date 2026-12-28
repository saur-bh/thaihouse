'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Flower2,
  Lock,
  LogOut,
  MessageCircle,
  Phone,
  RotateCcw,
  Save,
  Tag,
} from 'lucide-react';
import {
  DEFAULT_STUDIO_SETTINGS,
  normalizeStudioSettings,
  sanitizeCalendarEmbedUrl,
  sanitizeSafeUrl,
  type CoupleVoucherId,
  type StudioSettings,
} from '@/lib/site-settings';
import type { MassageService, ShopProduct } from '@/lib/data';
import { TRANSLATIONS } from '@/lib/translations';

interface AdminAuthStatus {
  configured: boolean;
  source: 'env' | 'claimed' | 'unconfigured';
}

interface AdminSettingsClientProps {
  initialAuthStatus: AdminAuthStatus;
}

const MASSAGE_ORDER: MassageService['id'][] = [
  'thaimassage',
  'thai-oil',
  'oil',
  'sport',
  'neck-back',
  'face-head',
];

const COUPLE_ORDER: CoupleVoucherId[] = [
  'couple-neck-30',
  'couple-oil-60',
  'couple-oil-90',
];

const SHOP_ORDER: ShopProduct['id'][] = [
  'candle-lemongrass',
  'oil-jasmine',
  'soap-herbal',
  'jewelry-thai',
];

const STORAGE_SETTINGS_CACHE = 'thaihaus_studio_settings_cache';

export default function AdminSettingsClient({
  initialAuthStatus,
}: AdminSettingsClientProps) {
  const router = useRouter();
  const [authStatus, setAuthStatus] =
    useState<AdminAuthStatus>(initialAuthStatus);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [activeUsername, setActiveUsername] = useState<string | null>(null);
  const [authUsername, setAuthUsername] = useState(
    initialAuthStatus.configured ? '' : 'admin'
  );
  const [authPassword, setAuthPassword] = useState('');
  const [authConfirmPassword, setAuthConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loadingSettings, setLoadingSettings] = useState(false);

  const [settings, setSettings] = useState<StudioSettings>(
    DEFAULT_STUDIO_SETTINGS
  );
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  const tEn = TRANSLATIONS.en;

  const loadSettingsWithToken = async (token: string) => {
    setLoadingSettings(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (res.status === 401) {
        setSessionToken(null);
        setActiveUsername(null);
        setAuthError('Your session expired. Please sign in again.');
        return;
      }
      if (!res.ok) {
        throw new Error('Could not load studio settings.');
      }
      const data = (await res.json()) as { settings?: StudioSettings };
      if (data.settings) {
        setSettings(normalizeStudioSettings(data.settings));
      }
    } catch {
      setStatusMessage({
        kind: 'error',
        text: 'Could not load current settings from the server. Please refresh or try again.',
      });
    } finally {
      setLoadingSettings(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          username: authUsername.trim(),
          password: authPassword,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        username?: string;
        error?: string;
      };
      if (res.status === 409) {
        setAuthStatus({ configured: false, source: 'unconfigured' });
        setAuthUsername('admin');
        setAuthPassword('');
        setAuthError(null);
        return;
      }
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid username or password.');
        return;
      }
      setAuthPassword('');
      setAuthConfirmPassword('');
      setShowPassword(false);
      setActiveUsername(data.username || authUsername.trim());
      setSessionToken(data.token);
      void loadSettingsWithToken(data.token);
    } catch {
      setAuthError('Could not reach the server. Please try again.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (authPassword !== authConfirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          username: authUsername.trim(),
          password: authPassword,
          confirmPassword: authConfirmPassword,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        username?: string;
        error?: string;
      };
      if (res.status === 409) {
        setAuthStatus({ configured: true, source: 'claimed' });
        setAuthPassword('');
        setAuthConfirmPassword('');
        setAuthError(
          'Admin access is already configured. Please sign in with your credentials.'
        );
        return;
      }
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not complete admin setup.');
        return;
      }
      setAuthStatus({ configured: true, source: 'claimed' });
      setAuthPassword('');
      setAuthConfirmPassword('');
      setShowPassword(false);
      setActiveUsername(data.username || authUsername.trim());
      setSessionToken(data.token);
      void loadSettingsWithToken(data.token);
    } catch {
      setAuthError('Could not reach the server. Please try again.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    const token = sessionToken;
    setSessionToken(null);
    setActiveUsername(null);
    setAuthPassword('');
    setAuthConfirmPassword('');
    setStatusMessage(null);
    setAuthError(null);
    if (token) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
      } catch {
        // Session cleared locally regardless.
      }
    }
  };

  const updateContact = <K extends keyof StudioSettings['contact']>(
    key: K,
    value: StudioSettings['contact'][K]
  ) => {
    setStatusMessage(null);
    setSettings((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [key]: value,
      },
    }));
  };

  const updateCalendar = <K extends keyof StudioSettings['calendar']>(
    key: K,
    value: StudioSettings['calendar'][K]
  ) => {
    setStatusMessage(null);
    setSettings((prev) => ({
      ...prev,
      calendar: {
        ...prev.calendar,
        [key]: value,
      },
    }));
  };

  const safePreviewEmbedUrl = sanitizeCalendarEmbedUrl(settings.calendar.embedUrl);
  const safeScheduleTestUrl = sanitizeSafeUrl(
    settings.calendar.appointmentScheduleUrl,
    ''
  );

  const updateMassageOption = (
    serviceId: MassageService['id'],
    idx: number,
    field: 'minutes' | 'priceEur',
    raw: string
  ) => {
    setStatusMessage(null);
    const num = Math.max(0, Number(raw) || 0);
    setSettings((prev) => {
      const nextOpts = prev.pricing.massages[serviceId].map((opt, i) =>
        i === idx ? { ...opt, [field]: num } : opt
      );
      return {
        ...prev,
        pricing: {
          ...prev.pricing,
          massages: {
            ...prev.pricing.massages,
            [serviceId]: nextOpts,
          },
        },
      };
    });
  };

  const updateCoupleOption = (
    id: CoupleVoucherId,
    field: 'minutes' | 'priceEur',
    raw: string
  ) => {
    setStatusMessage(null);
    const num = Math.max(0, Number(raw) || 0);
    setSettings((prev) => ({
      ...prev,
      pricing: {
        ...prev.pricing,
        coupleVouchers: {
          ...prev.pricing.coupleVouchers,
          [id]: {
            ...prev.pricing.coupleVouchers[id],
            [field]: num,
          },
        },
      },
    }));
  };

  const updateShopPrice = (id: ShopProduct['id'], raw: string) => {
    setStatusMessage(null);
    const num = Math.max(0, Number(raw) || 0);
    setSettings((prev) => ({
      ...prev,
      pricing: {
        ...prev.pricing,
        shopProducts: {
          ...prev.pricing.shopProducts,
          [id]: num,
        },
      },
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionToken) {
      setAuthError('Please sign in to save changes.');
      return;
    }
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionToken}`,
        },
        cache: 'no-store',
        body: JSON.stringify({ settings }),
      });
      if (res.status === 401) {
        setSessionToken(null);
        setActiveUsername(null);
        setAuthError('Your session expired. Please sign in again.');
        return;
      }
      const rawText = await res.text();
      let data: {
        settings?: StudioSettings;
        storageMode?: 'kv' | 'file' | 'tmp';
        error?: string;
      } = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(
          res.ok
            ? 'Unexpected response from server.'
            : 'Server was restarting — please click Save again in a moment.'
        );
      }
      if (!res.ok || !data.settings) {
        throw new Error(data.error || 'Failed to save settings.');
      }
      setSettings(data.settings);
      try {
        window.localStorage.setItem(
          STORAGE_SETTINGS_CACHE,
          JSON.stringify(data.settings)
        );
      } catch {
        // Ignore storage restrictions.
      }
      router.refresh();
      if (data.storageMode === 'tmp') {
        setStatusMessage({
          kind: 'error',
          text: 'Saved in this browser and temporary server memory. Because Vercel resets temporary files, connect Upstash Redis / Vercel KV (KV_REST_API_URL & KV_REST_API_TOKEN) in Vercel Storage so every visitor on every device sees your edits permanently.',
        });
      } else {
        setStatusMessage({
          kind: 'success',
          text: 'Settings saved permanently. Your public website now reflects these values.',
        });
      }
    } catch (err) {
      try {
        window.localStorage.setItem(
          STORAGE_SETTINGS_CACHE,
          JSON.stringify(settings)
        );
      } catch {
        // ignore
      }
      const detail =
        err instanceof Error && err.message ? ` (${err.message})` : '';
      setStatusMessage({
        kind: 'error',
        text: `Could not save right now${detail}. Changes were cached in this browser — you can also export the JSON below.`,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setSettings(DEFAULT_STUDIO_SETTINGS);
    setStatusMessage({
      kind: 'success',
      text: 'Defaults loaded. Click "Save changes" to apply them.',
    });
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(settings, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-settings.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!sessionToken) {
    const isSetup = !authStatus.configured;
    return (
      <div className="min-h-screen bg-warm-alabaster-cream text-on-warm-alabaster-cream flex flex-col">
        <header className="border-b border-outline-variant bg-warm-alabaster-cream/95">
          <div className="max-w-5xl mx-auto px-5 sm:px-6 h-[68px] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <Flower2
                className="w-6 h-6 text-muted-antique-gold shrink-0"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-title text-lg sm:text-xl font-semibold text-deep-dark-olive leading-tight truncate">
                  Studio Admin
                </p>
                <p className="text-xs text-on-surface-muted truncate">
                  Thaihausmassage Dresden
                </p>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-outline-variant text-sm font-semibold text-deep-dark-olive hover:bg-soft-olive-sage transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to site</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-5 py-12">
          <section className="w-full max-w-md rounded-xl bg-surface-container-low border border-outline-variant p-7 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="w-11 h-11 rounded-full bg-soft-olive-sage flex items-center justify-center text-deep-dark-olive">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h1 className="font-headline text-3xl font-semibold text-deep-dark-olive">
                {isSetup ? 'Set up admin access' : 'Admin sign in'}
              </h1>
              <p className="text-sm text-on-surface-muted">
                {isSetup
                  ? 'Create the username and password used to manage studio settings. Choose a strong password before sharing or deploying this site.'
                  : 'Enter your username and password to access WhatsApp, booking, calendar, and pricing settings.'}
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-lg border border-muted-antique-gold bg-gold-tint px-4 py-3 text-sm text-on-muted-antique-gold flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <form
              onSubmit={isSetup ? handleSetupSubmit : handleLoginSubmit}
              className="flex flex-col gap-4"
            >
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>Username</span>
                <input
                  type="text"
                  name="username"
                  autoComplete="username"
                  required
                  value={authUsername}
                  onChange={(e) => {
                    setAuthError(null);
                    setAuthUsername(e.target.value);
                  }}
                  placeholder="admin"
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>Password</span>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete={isSetup ? 'new-password' : 'current-password'}
                    required
                    minLength={isSetup ? 6 : undefined}
                    value={authPassword}
                    onChange={(e) => {
                      setAuthError(null);
                      setAuthPassword(e.target.value);
                    }}
                    placeholder={isSetup ? 'At least 6 characters' : 'Enter password'}
                    className="h-11 w-full rounded-lg border border-outline-variant bg-warm-alabaster-cream pl-3 pr-11 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-on-surface-muted hover:text-deep-dark-olive transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </label>

              {isSetup && (
                <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                  <span>Confirm password</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    value={authConfirmPassword}
                    onChange={(e) => {
                      setAuthError(null);
                      setAuthConfirmPassword(e.target.value);
                    }}
                    placeholder="Re-enter password"
                    className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                  />
                </label>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="mt-1 inline-flex items-center justify-center gap-2 px-6 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green disabled:opacity-60 transition-colors text-sm font-semibold"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>
                  {authSubmitting
                    ? isSetup
                      ? 'Saving…'
                      : 'Signing in…'
                    : isSetup
                      ? 'Save & open admin'
                      : 'Sign in'}
                </span>
              </button>
            </form>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-alabaster-cream text-on-warm-alabaster-cream">
      <header className="sticky top-0 z-30 bg-warm-alabaster-cream/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 h-[68px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Flower2
              className="w-6 h-6 text-muted-antique-gold shrink-0"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-title text-lg sm:text-xl font-semibold text-deep-dark-olive leading-tight truncate">
                Studio Settings
              </p>
              <p className="text-xs text-on-surface-muted truncate">
                Thaihausmassage Dresden{activeUsername ? ` · ${activeUsername}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-outline-variant text-sm font-semibold text-deep-dark-olive hover:bg-soft-olive-sage transition-colors whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign out</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-outline-variant text-sm font-semibold text-deep-dark-olive hover:bg-soft-olive-sage transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Back to site</span>
            </Link>
          </div>
        </div>
      </header>

      {loadingSettings && (
        <div className="max-w-5xl mx-auto px-5 sm:px-6 pt-6">
          <div className="rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-sm text-on-surface-muted">
            Loading studio settings…
          </div>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-10">
        <form onSubmit={handleSave} className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <h1 className="font-headline text-3xl sm:text-4xl font-semibold text-deep-dark-olive">
                WhatsApp, Booking &amp; Pricing
              </h1>
              <p className="text-sm text-on-surface-muted max-w-prose">
                Update your contact details, toggle WhatsApp or online booking on when ready, and adjust all treatment, voucher, and shop prices in one place.
              </p>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green disabled:opacity-60 transition-colors text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>{saving ? 'Saving…' : 'Save changes'}</span>
            </button>
          </div>

          {statusMessage && (
            <div
              role="status"
              className={`rounded-lg border px-5 py-3.5 text-sm flex items-center gap-2.5 ${
                statusMessage.kind === 'success'
                  ? 'bg-soft-olive-sage/80 border-earthy-olive-green/40 text-deep-dark-olive'
                  : 'bg-gold-tint border-muted-antique-gold text-on-muted-antique-gold'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{statusMessage.text}</span>
            </div>
          )}

          {/* 1. WHATSAPP & CONTACT */}
          <section className="rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
              <div className="flex items-center gap-3">
                <MessageCircle
                  className="w-5 h-5 text-earthy-olive-green shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-headline text-2xl font-semibold text-deep-dark-olive">
                    WhatsApp &amp; Phone
                  </h2>
                  <p className="text-xs text-on-surface-muted">
                    Keep WhatsApp switched off while your number is still being finalized.
                  </p>
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 cursor-pointer shrink-0 select-none">
                <input
                  type="checkbox"
                  checked={settings.contact.whatsappEnabled}
                  onChange={(e) =>
                    updateContact('whatsappEnabled', e.target.checked)
                  }
                  className="w-4 h-4 accent-[#3F5221]"
                />
                <span className="text-sm font-semibold text-deep-dark-olive whitespace-nowrap">
                  {settings.contact.whatsappEnabled ? 'Live' : 'Pending'}
                </span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>WhatsApp Display Number</span>
                <input
                  type="text"
                  value={settings.contact.whatsappDisplay}
                  onChange={(e) =>
                    updateContact('whatsappDisplay', e.target.value)
                  }
                  placeholder="0176 / 46195584"
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal tabular-nums focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>WhatsApp International Digits (for wa.me link)</span>
                <input
                  type="text"
                  value={settings.contact.whatsappNumber}
                  onChange={(e) =>
                    updateContact('whatsappNumber', e.target.value)
                  }
                  placeholder="4917646195584"
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal tabular-nums focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-earthy-olive-green" aria-hidden="true" />
                  Studio Phone Display
                </span>
                <input
                  type="text"
                  value={settings.contact.phoneDisplay}
                  onChange={(e) =>
                    updateContact('phoneDisplay', e.target.value)
                  }
                  placeholder="0351 / 27806674"
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal tabular-nums focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>Instagram Handle</span>
                <input
                  type="text"
                  value={settings.contact.instagramHandle}
                  onChange={(e) =>
                    updateContact('instagramHandle', e.target.value)
                  }
                  placeholder="@thaihausmassage.dresden"
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>Instagram Profile URL</span>
                <input
                  type="url"
                  value={settings.contact.instagramUrl}
                  onChange={(e) =>
                    updateContact('instagramUrl', e.target.value)
                  }
                  placeholder="https://instagram.com/..."
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>Google Maps URL</span>
                <input
                  type="url"
                  value={settings.contact.mapsUrl}
                  onChange={(e) => updateContact('mapsUrl', e.target.value)}
                  placeholder="https://maps.google.com/..."
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
              </label>
            </div>
          </section>

          {/* 2. STUDIO GOOGLE CALENDAR */}
          <section className="rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
              <div className="flex items-center gap-3">
                <Calendar
                  className="w-5 h-5 text-earthy-olive-green shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-headline text-2xl font-semibold text-deep-dark-olive">
                    Studio Google Calendar
                  </h2>
                  <p className="text-xs text-on-surface-muted">
                    Attach your separate studio calendar without connecting your personal Google account. Every booking invite targets this calendar directly.
                  </p>
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 cursor-pointer shrink-0 select-none">
                <input
                  type="checkbox"
                  checked={settings.calendar.enabled}
                  onChange={(e) => updateCalendar('enabled', e.target.checked)}
                  className="w-4 h-4 accent-[#3F5221]"
                />
                <span className="text-sm font-semibold text-deep-dark-olive whitespace-nowrap">
                  {settings.calendar.enabled ? 'Active' : 'Pending'}
                </span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>Studio Calendar ID / Gmail</span>
                <input
                  type="text"
                  value={settings.calendar.calendarId}
                  onChange={(e) => updateCalendar('calendarId', e.target.value)}
                  placeholder="thaihausemassage33@gmail.com"
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
                <span className="text-xs font-normal text-on-surface-muted">
                  Pre-invited automatically on Google Calendar links and .ics invites.
                </span>
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>Timezone</span>
                <select
                  value={settings.calendar.timezone}
                  onChange={(e) => updateCalendar('timezone', e.target.value)}
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                >
                  <option value="Europe/Berlin">Europe/Berlin (Dresden)</option>
                  <option value="Europe/Prague">Europe/Prague</option>
                  <option value="Asia/Bangkok">Asia/Bangkok</option>
                  <option value="UTC">UTC</option>
                </select>
                <span className="text-xs font-normal text-on-surface-muted">
                  Used for appointment timestamps in calendar links.
                </span>
              </label>
            </div>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
              <span>Google Calendar Appointment Schedule URL (optional — recommended for direct slot booking)</span>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={settings.calendar.appointmentScheduleUrl}
                  onChange={(e) =>
                    updateCalendar('appointmentScheduleUrl', e.target.value)
                  }
                  placeholder="https://calendar.google.com/calendar/appointments/schedules/..."
                  className="flex-1 h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
                {safeScheduleTestUrl && (
                  <a
                    href={safeScheduleTestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 h-11 rounded-lg border border-outline-variant text-sm font-semibold text-deep-dark-olive hover:bg-soft-olive-sage transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Test link</span>
                  </a>
                )}
              </div>
              <span className="text-xs font-normal text-on-surface-muted">
                In <strong className="font-semibold text-deep-dark-olive">{settings.calendar.calendarId || 'your studio Google account'}</strong>: open Google Calendar → Create → Appointment schedule → Share → Copy link.
              </span>
            </label>

            <div className="flex flex-col gap-3">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>Public Calendar Embed URL (optional — shows busy/free slots)</span>
                <input
                  type="url"
                  value={settings.calendar.embedUrl}
                  onChange={(e) => updateCalendar('embedUrl', e.target.value)}
                  placeholder="https://calendar.google.com/calendar/embed?src=thaihausemassage33%40gmail.com&ctz=Europe%2FBerlin"
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
                <span className="text-xs font-normal text-on-surface-muted">
                  Only <code className="text-xs">https://calendar.google.com/calendar/embed…</code> URLs are accepted for security.
                </span>
              </label>

              {settings.calendar.embedUrl && !safePreviewEmbedUrl && (
                <p className="text-xs font-medium text-[#7A2323]">
                  Please paste a valid Google Calendar embed URL starting with https://calendar.google.com/calendar/embed
                </p>
              )}

              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={settings.calendar.showAvailabilityInModal}
                  onChange={(e) =>
                    updateCalendar('showAvailabilityInModal', e.target.checked)
                  }
                  className="w-4 h-4 accent-[#3F5221]"
                />
                <span className="text-sm text-deep-dark-olive">
                  Show availability calendar inside the booking request modal
                </span>
              </label>

              {safePreviewEmbedUrl && (
                <div className="rounded-lg border border-outline-variant overflow-hidden bg-warm-alabaster-cream">
                  <div className="px-4 py-2 border-b border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface-muted">
                    Live preview — Studio Calendar Embed
                  </div>
                  <iframe
                    src={safePreviewEmbedUrl}
                    title="Studio Google Calendar preview"
                    sandbox="allow-scripts allow-same-origin"
                    className="w-full h-[320px] border-0 bg-white"
                    loading="lazy"
                  />
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-outline-variant flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-title text-lg font-semibold text-deep-dark-olive">
                    General Online Booking Override
                  </h3>
                  <p className="text-xs text-on-surface-muted">
                    Optional fallback if you use another service (Treatwell, Calendly, etc.) instead of Google Calendar Appointment Schedule.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2.5 cursor-pointer shrink-0 select-none">
                  <input
                    type="checkbox"
                    checked={settings.contact.onlineBookingEnabled}
                    onChange={(e) =>
                      updateContact('onlineBookingEnabled', e.target.checked)
                    }
                    className="w-4 h-4 accent-[#3F5221]"
                  />
                  <span className="text-sm font-semibold text-deep-dark-olive whitespace-nowrap">
                    {settings.contact.onlineBookingEnabled ? 'Live' : 'Pending'}
                  </span>
                </label>
              </div>
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>External Booking Link</span>
                <input
                  type="url"
                  value={settings.contact.onlineBookingUrl}
                  onChange={(e) =>
                    updateContact('onlineBookingUrl', e.target.value)
                  }
                  placeholder="Leave blank to use your Studio Calendar or the built-in request modal"
                  className="h-11 rounded-lg border border-outline-variant bg-warm-alabaster-cream px-3 text-sm font-normal focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                />
              </label>
            </div>
          </section>

          {/* 3. PRICING */}
          <section className="rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
              <div className="flex items-center gap-3">
                <Tag
                  className="w-5 h-5 text-earthy-olive-green shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-headline text-2xl font-semibold text-deep-dark-olive">
                    Massages, Vouchers &amp; Shop Pricing
                  </h2>
                  <p className="text-xs text-on-surface-muted">
                    Toggle off &ldquo;Confirmed&rdquo; to show a subtle provisional-pricing note on the public page until final rates are set.
                  </p>
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 cursor-pointer shrink-0 select-none">
                <input
                  type="checkbox"
                  checked={settings.pricing.pricesConfirmed}
                  onChange={(e) => {
                    setStatusMessage(null);
                    setSettings((prev) => ({
                      ...prev,
                      pricing: {
                        ...prev.pricing,
                        pricesConfirmed: e.target.checked,
                      },
                    }));
                  }}
                  className="w-4 h-4 accent-[#3F5221]"
                />
                <span className="text-sm font-semibold text-deep-dark-olive whitespace-nowrap">
                  {settings.pricing.pricesConfirmed ? 'Confirmed' : 'Provisional'}
                </span>
              </label>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-title text-lg font-semibold text-deep-dark-olive">
                Treatments
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MASSAGE_ORDER.map((id) => (
                  <div
                    key={id}
                    className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4 flex flex-col gap-3"
                  >
                    <p className="font-semibold text-sm text-deep-dark-olive">
                      {tEn.massages.items[id].name}
                    </p>
                    <div className="flex flex-col gap-2">
                      {settings.pricing.massages[id].map((opt, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-2 gap-3 items-center"
                        >
                          <label className="flex flex-col gap-1 text-xs text-on-surface-muted">
                            <span>Minutes</span>
                            <input
                              type="number"
                              min={10}
                              max={300}
                              value={opt.minutes}
                              onChange={(e) =>
                                updateMassageOption(
                                  id,
                                  idx,
                                  'minutes',
                                  e.target.value
                                )
                              }
                              className="h-9 rounded-md border border-outline-variant bg-surface-container-lowest px-2.5 text-sm text-deep-dark-olive tabular-nums"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs text-on-surface-muted">
                            <span>Price (€)</span>
                            <input
                              type="number"
                              min={0}
                              max={9999}
                              value={opt.priceEur}
                              onChange={(e) =>
                                updateMassageOption(
                                  id,
                                  idx,
                                  'priceEur',
                                  e.target.value
                                )
                              }
                              className="h-9 rounded-md border border-outline-variant bg-surface-container-lowest px-2.5 text-sm text-deep-dark-olive tabular-nums"
                            />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-2 border-t border-outline-variant">
              <h3 className="font-title text-lg font-semibold text-deep-dark-olive">
                Couples &amp; Gift Vouchers
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {COUPLE_ORDER.map((id) => {
                  const opt = settings.pricing.coupleVouchers[id];
                  return (
                    <div
                      key={id}
                      className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4 flex flex-col gap-3"
                    >
                      <p className="font-semibold text-sm text-deep-dark-olive">
                        {tEn.massages.voucher.options[id]}
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        <label className="flex flex-col gap-1 text-xs text-on-surface-muted">
                          <span>Minutes</span>
                          <input
                            type="number"
                            min={10}
                            max={300}
                            value={opt.minutes}
                            onChange={(e) =>
                              updateCoupleOption(id, 'minutes', e.target.value)
                            }
                            className="h-9 rounded-md border border-outline-variant bg-surface-container-lowest px-2.5 text-sm text-deep-dark-olive tabular-nums"
                          />
                        </label>
                        <label className="flex flex-col gap-1 text-xs text-on-surface-muted">
                          <span>Price (€)</span>
                          <input
                            type="number"
                            min={0}
                            max={9999}
                            value={opt.priceEur}
                            onChange={(e) =>
                              updateCoupleOption(id, 'priceEur', e.target.value)
                            }
                            className="h-9 rounded-md border border-outline-variant bg-surface-container-lowest px-2.5 text-sm text-deep-dark-olive tabular-nums"
                          />
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-2 border-t border-outline-variant">
              <h3 className="font-title text-lg font-semibold text-deep-dark-olive">
                Shop Products
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SHOP_ORDER.map((id) => (
                  <label
                    key={id}
                    className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4 flex flex-col gap-2"
                  >
                    <span className="font-semibold text-sm text-deep-dark-olive">
                      {tEn.shop.items[id].name}
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        max={9999}
                        value={settings.pricing.shopProducts[id]}
                        onChange={(e) => updateShopPrice(id, e.target.value)}
                        className="h-9 w-full rounded-md border border-outline-variant bg-surface-container-lowest px-2.5 text-sm text-deep-dark-olive tabular-nums"
                      />
                      <span className="text-sm font-semibold text-on-surface-muted">
                        €
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-outline-variant text-sm font-semibold text-deep-dark-olive hover:bg-soft-olive-sage transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-outline-variant text-sm font-semibold text-on-surface-muted hover:text-deep-dark-olive hover:bg-soft-olive-sage transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset defaults</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 px-7 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green disabled:opacity-60 transition-colors text-sm font-semibold"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>{saving ? 'Saving…' : 'Save changes'}</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
