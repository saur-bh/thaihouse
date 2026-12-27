import Link from 'next/link';
import { ArrowLeft, Flower2 } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-warm-alabaster-cream text-on-warm-alabaster-cream flex items-center justify-center px-5 py-16">
      <div className="max-w-md w-full rounded-xl bg-surface-container-low border border-outline-variant p-8 text-center flex flex-col items-center gap-5">
        <Flower2
          className="w-8 h-8 text-muted-antique-gold"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-text tabular-nums">
            404
          </p>
          <h1 className="font-headline text-3xl font-semibold text-deep-dark-olive">
            Seite nicht gefunden
          </h1>
          <p className="text-sm text-on-surface-muted leading-relaxed">
            Die aufgerufene Seite existiert leider nicht oder wurde verschoben.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Zur Startseite</span>
        </Link>
      </div>
    </main>
  );
}
