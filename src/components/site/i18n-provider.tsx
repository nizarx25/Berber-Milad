"use client";

import * as React from "react";
import { useI18nStore } from "@/lib/i18n";

/**
 * Runs once on mount to hydrate the language from localStorage
 * and keep <html dir/lang> in sync.
 */
export function I18nProvider({ children }: { children: React.ReactNode }) {
  const hydrate = useI18nStore((s) => s.hydrate);

  React.useEffect(() => {
    hydrate();
  }, [hydrate]);

  return <>{children}</>;
}
