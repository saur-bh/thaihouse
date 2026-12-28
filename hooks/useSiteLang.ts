'use client';

import { useEffect, useState } from 'react';
import type { Lang } from '@/lib/data';

const LANGS: Lang[] = ['de', 'en', 'th', 'cs'];
const STORAGE_LANG = 'thaihaus_lang';

export function useSiteLang(): [Lang, (nextLang: Lang) => void] {
  const [lang, setLang] = useState<Lang>('de');

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_LANG) as Lang | null;
        if (saved && LANGS.includes(saved)) {
          setLang(saved);
        }
      } catch {
        // Ignore storage errors.
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleLangChange = (nextLang: Lang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(STORAGE_LANG, nextLang);
    } catch {
      // Ignore storage errors.
    }
  };

  return [lang, handleLangChange];
}
