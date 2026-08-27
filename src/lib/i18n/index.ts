"use client";

import { create } from "zustand";
import { translations, type Dict, type Lang } from "./translations";

const STORAGE_KEY = "milad-lang";

interface I18nState {
  lang: Lang;
  setLang: (l: Lang) => void;
  hydrate: () => void;
}

function applyDir(lang: Lang) {
  if (typeof document === "undefined") return;
  const dir = translations[lang].meta.dir;
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
}

export const useI18nStore = create<I18nState>((set, get) => ({
  lang: "ar",
  setLang: (lang) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* ignore */
      }
      applyDir(lang);
    }
    set({ lang });
  },
  hydrate: () => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (stored === "ar" || stored === "tr") {
        applyDir(stored);
        if (get().lang !== stored) set({ lang: stored });
      } else {
        applyDir(get().lang);
      }
    } catch {
      /* ignore */
    }
  },
}));

export function useI18n() {
  const lang = useI18nStore((s) => s.lang);
  const setLang = useI18nStore((s) => s.setLang);
  const t: Dict = translations[lang];
  const dir = translations[lang].meta.dir;
  return { lang, setLang, t, dir };
}

/** Simple {placeholder} interpolator. */
export function fmt(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) =>
    k in vars ? String(vars[k]) : `{${k}}`
  );
}

export { translations };
export type { Dict, Lang };
