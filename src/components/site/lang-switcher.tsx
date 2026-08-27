"use client";

import * as React from "react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LangSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-gold/30 bg-background/60 p-0.5 backdrop-blur",
        className
      )}
      role="group"
      aria-label="Language switch"
    >
      <button
        type="button"
        onClick={() => setLang("ar")}
        aria-pressed={lang === "ar"}
        className={cn(
          "rounded-full px-3 py-1.5 text-xs font-bold transition-all sm:px-4 sm:text-sm",
          lang === "ar"
            ? "bg-gold-gradient text-black shadow-sm"
            : "text-muted-foreground hover:text-gold"
        )}
      >
        {t.langSwitch.ar}
      </button>
      <button
        type="button"
        onClick={() => setLang("tr")}
        aria-pressed={lang === "tr"}
        className={cn(
          "rounded-full px-3 py-1.5 text-xs font-bold transition-all sm:px-4 sm:text-sm",
          lang === "tr"
            ? "bg-gold-gradient text-black shadow-sm"
            : "text-muted-foreground hover:text-gold"
        )}
      >
        {t.langSwitch.tr}
      </button>
    </div>
  );
}
