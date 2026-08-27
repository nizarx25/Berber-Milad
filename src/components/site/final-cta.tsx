"use client";

import * as React from "react";
import { Phone, Clock } from "lucide-react";
import { siteConfig, telUrl } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";
import { WhatsAppButton } from "./shared";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";

export function FinalCTA() {
  const { t } = useI18n();

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-gold/40 bg-gradient-to-br from-card via-background to-card p-8 text-center shadow-gold sm:p-14">
            <div className="absolute inset-0 -z-10 bg-gold-radial" />
            <div className="absolute inset-x-0 top-0 h-1.5 barber-pole" />
            <div className="absolute -start-16 top-1/2 size-40 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
            <div className="absolute -end-16 top-1/2 size-40 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />

            <span className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background/60 px-4 py-2 text-sm font-semibold text-gold backdrop-blur">
              <WhatsAppIcon className="size-4" />
              {t.finalCta.ready}
            </span>

            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground sm:text-4xl md:text-5xl">
              {t.finalCta.titleLead}{" "}
              <span className="text-gold-gradient">{t.finalCta.titleHighlight}</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.finalCta.description}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton size="lg">{t.finalCta.whatsapp}</WhatsAppButton>
              <a
                href={telUrl}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border-2 border-gold/50 px-7 text-base font-bold text-gold transition-all hover:bg-gold/10 hover:border-gold sm:h-14 sm:px-8 sm:text-lg"
              >
                <Phone className="size-5" />
                <span dir="ltr">{siteConfig.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4 text-gold" />
                {t.finalCta.reassurance.hours}
              </span>
              <span className="inline-flex items-center gap-2">
                <WhatsAppIcon className="size-4 text-gold" />
                {t.finalCta.reassurance.reply}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
