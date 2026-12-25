'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, MessageCircle, Minus, Plus, X } from 'lucide-react';
import { SHOP_PRODUCTS, type ShopProduct } from '@/lib/data';
import {
  buildConfiguredWhatsAppHref,
  type STATUS_COPY,
  type StudioSettings,
} from '@/lib/site-settings';
import type { TranslationDict } from '@/lib/translations';

interface ShopReservationDrawerProps {
  open: boolean;
  cart: Record<ShopProduct['id'], number>;
  settings: StudioSettings;
  statusCopy: (typeof STATUS_COPY)[keyof typeof STATUS_COPY];
  t: TranslationDict;
  onClose: () => void;
  onUpdateQty: (id: ShopProduct['id'], delta: number) => void;
  onClear: () => void;
}

export default function ShopReservationDrawer({
  open,
  cart,
  settings,
  statusCopy,
  t,
  onClose,
  onUpdateQty,
  onClear,
}: ShopReservationDrawerProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleClose = () => {
    setConfirmed(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConfirmed(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const itemsInCart = SHOP_PRODUCTS.filter((p) => (cart[p.id] || 0) > 0);
  const totalCount = itemsInCart.reduce(
    (sum, p) => sum + (cart[p.id] || 0),
    0
  );

  const summaryLines = itemsInCart.map(
    (p) => `• ${cart[p.id]}× ${t.shop.items[p.id].name}`
  );
  const whatsappMessage = `Hallo Thaihausmassage, ich interessiere mich für folgende Artikel aus Ihrem Studio:\n${summaryLines.join('\n')}${name.trim() ? `\nName: ${name.trim()}` : ''}${phone.trim() ? `\nKontakt: ${phone.trim()}` : ''}`;

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex justify-end bg-deep-dark-olive/50 backdrop-blur-[2px]"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="shop-drawer-title"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-warm-alabaster-cream border-l border-outline-variant flex flex-col text-on-warm-alabaster-cream shadow-2xl"
          >
            <div className="p-6 border-b border-outline-variant flex items-start justify-between gap-4">
              <div>
                <h2
                  id="shop-drawer-title"
                  className="font-headline text-2xl font-semibold text-deep-dark-olive"
                >
                  {t.shop.drawer.title}
                </h2>
                <p className="mt-1 text-sm text-on-surface-muted">
                  {t.shop.drawer.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={t.modal.closeBtn}
                className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant text-deep-dark-olive hover:bg-soft-olive-sage transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
              {itemsInCart.length === 0 ? (
                <div className="rounded-lg border border-outline-variant bg-surface-container-low p-6 text-center text-sm text-on-surface-muted">
                  {t.shop.drawer.empty}
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-outline-variant border-y border-outline-variant">
                  {itemsInCart.map((product) => {
                    const qty = cart[product.id] || 0;
                    const info = t.shop.items[product.id];
                    return (
                      <div key={product.id} className="py-4 flex items-center gap-4">
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-outline-variant shrink-0 bg-surface-container-low">
                          <Image
                            src={product.image}
                            alt={info.name}
                            fill
                            sizes="56px"
                            referrerPolicy="no-referrer"
                            className="object-cover object-center"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-title text-lg font-semibold text-deep-dark-olive truncate">
                            {info.name}
                          </h3>
                          <p className="text-xs text-earthy-olive-green font-semibold">
                            {info.badge}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`${info.name} -1`}
                            className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-deep-dark-olive hover:bg-soft-olive-sage transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`${info.name} +1`}
                            className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-deep-dark-olive hover:bg-soft-olive-sage transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {itemsInCart.length > 0 && confirmed && (
                <div className="rounded-lg bg-soft-olive-sage/70 border border-outline-variant p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-earthy-olive-green font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{t.shop.drawer.confirmedTitle}</span>
                  </div>
                  <p className="text-sm text-deep-dark-olive">
                    {t.shop.drawer.confirmedText}
                  </p>
                </div>
              )}

              {itemsInCart.length > 0 && !confirmed && (
                <form
                  id="shop-reservation-form"
                  onSubmit={handleReserve}
                  className="flex flex-col gap-3.5"
                >
                  <label className="flex flex-col gap-1 text-sm font-semibold text-deep-dark-olive">
                    <span>{t.shop.drawer.nameLabel}</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.shop.drawer.namePlaceholder}
                      className="h-11 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-deep-dark-olive focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm font-semibold text-deep-dark-olive">
                    <span>{t.shop.drawer.phoneLabel}</span>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.shop.drawer.phonePlaceholder}
                      className="h-11 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-deep-dark-olive focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                    />
                  </label>
                  <p className="text-xs text-on-surface-muted">
                    {t.shop.drawer.pickupNote}
                  </p>
                </form>
              )}
            </div>

            {itemsInCart.length > 0 && (
              <div className="p-6 border-t border-outline-variant bg-surface-container-low flex flex-col gap-3">
                <div className="flex items-center justify-between text-base font-semibold text-deep-dark-olive">
                  <span>{t.shop.drawer.total}</span>
                  <span className="tabular-nums">{totalCount}</span>
                </div>

                {!confirmed ? (
                  <button
                    type="submit"
                    form="shop-reservation-form"
                    className="h-11 w-full rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold"
                  >
                    {t.shop.drawer.submitBtn}
                  </button>
                ) : settings.contact.whatsappEnabled ? (
                  <a
                    href={buildConfiguredWhatsAppHref(settings, whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 w-full rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.shop.drawer.whatsappBtn}</span>
                  </a>
                ) : (
                  <a
                    href={settings.contact.phoneHref}
                    className="h-11 w-full rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold inline-flex items-center justify-center gap-2 tabular-nums"
                  >
                    <span>{settings.contact.phoneDisplay}</span>
                  </a>
                )}

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-xs text-on-surface-muted hover:text-deep-dark-olive transition-colors"
                  >
                    {t.shop.drawer.clearBtn}
                  </button>
                  {!confirmed &&
                    (settings.contact.whatsappEnabled ? (
                      <a
                        href={buildConfiguredWhatsAppHref(
                          settings,
                          whatsappMessage
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-earthy-olive-green hover:text-deep-dark-olive transition-colors"
                      >
                        {t.shop.drawer.whatsappBtn} →
                      </a>
                    ) : (
                      <span className="text-xs text-on-surface-muted">
                        {statusCopy.whatsappPendingShort}
                      </span>
                    ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
