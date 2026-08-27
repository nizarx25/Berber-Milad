"use client";

import * as React from "react";
import { MapPin, Sparkles, Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";
import { WhatsAppButton, CallButton } from "./shared";

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/hero-bg.png)" }}
          aria-hidden="true"
        />
        {/* Symmetric overlays for legibility (dir-agnostic) */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/65 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_50%_40%,transparent,rgba(13,13,16,0.85))]" />
        <div className="absolute inset-0 bg-gold-radial" />
        <div className="absolute inset-0 bg-grid opacity-50" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:pt-28">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Copy */}
          <div className="max-w-2xl flex-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background/60 px-4 py-2 text-xs font-semibold text-gold backdrop-blur sm:text-sm">
              <MapPin className="size-4" />
              {t.hero.eyebrow}
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.15] text-foreground sm:text-5xl md:text-6xl">
              {t.hero.titleLead}
              <br />
              <span className="text-gold-gradient">{t.hero.titleHighlight}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton size="lg" />
              <CallButton size="lg" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="size-4 text-gold" />
                {t.hero.trust.prices}
              </span>
              <span className="inline-flex items-center gap-2">
                <Star className="size-4 text-gold" />
                {t.hero.trust.booking}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400" />
                {t.hero.trust.audience}
              </span>
            </div>
          </div>

          {/* Price highlight card */}
          <div className="w-full max-w-sm shrink-0 lg:w-auto">
            <PriceHighlightCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function PriceHighlightCard() {
  const { t } = useI18n();

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-card/80 p-6 shadow-gold backdrop-blur-md sm:p-8">
      <div className="absolute inset-x-0 top-0 h-1 barber-pole opacity-80" />

      <div className="mb-4 flex items-center gap-2">
        <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold">
          {t.hero.priceCard.label}
        </span>
        <span className="text-xs text-muted-foreground">{t.hero.priceCard.sub}</span>
      </div>

      <div className="space-y-4">
        <PriceRow title={t.hero.priceCard.full} price={siteConfig.prices.fullPackage} />
        <div className="h-px w-full bg-border" />
        <PriceRow title={t.hero.priceCard.kids} price={siteConfig.prices.kids} />
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        {t.hero.priceCard.note}
      </p>
    </div>
  );
}

function PriceRow({ title, price }: { title: string; price: number }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-base font-semibold text-foreground sm:text-lg">
        {title}
      </span>
      <span className="font-display text-2xl font-extrabold text-gold-gradient sm:text-3xl">
        {price}
        <span className="ms-1 text-sm font-bold text-gold">{t.currency}</span>
      </span>
    </div>
  );
}
