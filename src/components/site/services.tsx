"use client";

import * as React from "react";
import { Check, Baby, Crown } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";
import { SectionHeading, WhatsAppButton } from "./shared";
import { Reveal } from "./reveal";

export function Services() {
  const { t } = useI18n();

  return (
    <section id="services" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={t.services.eyebrow}
            title={
              <>
                {t.services.titleLead}{" "}
                <span className="text-gold-gradient">{t.services.titleHighlight}</span>
              </>
            }
            description={t.services.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.05}>
            <FullPackageCard />
          </Reveal>
          <Reveal delay={0.12}>
            <KidsCard />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 rounded-2xl border border-border bg-card/50 p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              <span className="font-bold text-foreground">
                {t.services.individual.lead}
              </span>{" "}
              {t.services.individual.body}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FullPackageCard() {
  const { t } = useI18n();
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-gold/50 bg-card p-6 shadow-gold transition-all hover:border-gold hover:-translate-y-1 sm:p-8">
      <div className="absolute inset-x-0 top-0 h-1.5 barber-pole" />
      {/* Badge — clean pill at top */}
      <div className="mb-5 flex justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-4 py-1 text-xs font-extrabold text-black shadow">
          <Crown className="size-3.5" />
          {t.services.full.badge}
        </span>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-14 place-items-center rounded-2xl bg-gold/15 text-gold">
          <Crown className="size-7" />
        </span>
        <div>
          <h3 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
            {t.services.full.title}
          </h3>
          <p className="text-sm text-muted-foreground">{t.services.full.sub}</p>
        </div>
      </div>

      <div className="mb-6 flex items-end gap-2">
        <span className="font-display text-5xl font-extrabold text-gold-gradient sm:text-6xl">
          {siteConfig.prices.fullPackage}
        </span>
        <span className="mb-2 text-lg font-bold text-gold">{t.currency}</span>
      </div>

      <ul className="mb-7 space-y-3">
        {t.services.full.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm sm:text-base">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
              <Check className="size-3.5" />
            </span>
            <span className="text-foreground/90">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <WhatsAppButton className="w-full" size="lg">
          {t.services.full.cta}
        </WhatsAppButton>
      </div>
    </div>
  );
}

function KidsCard() {
  const { t } = useI18n();
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-border bg-card p-6 transition-all hover:border-gold/50 hover:-translate-y-1 sm:p-8">
      <div className="mb-5 flex justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-background/60 px-4 py-1 text-xs font-bold text-gold">
          <Baby className="size-3.5" />
          {t.services.kids.title}
        </span>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-14 place-items-center rounded-2xl bg-gold/10 text-gold">
          <Baby className="size-7" />
        </span>
        <div>
          <h3 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
            {t.services.kids.title}
          </h3>
          <p className="text-sm text-muted-foreground">{t.services.kids.sub}</p>
        </div>
      </div>

      <div className="mb-6 flex items-end gap-2">
        <span className="font-display text-5xl font-extrabold text-foreground sm:text-6xl">
          {siteConfig.prices.kids}
        </span>
        <span className="mb-2 text-lg font-bold text-muted-foreground">
          {t.currency}
        </span>
      </div>

      <ul className="mb-7 space-y-3">
        {t.services.kids.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm sm:text-base">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
              <Check className="size-3.5" />
            </span>
            <span className="text-foreground/90">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <WhatsAppButton className="w-full" size="lg" withMessage={false}>
          {t.services.kids.cta}
        </WhatsAppButton>
      </div>
    </div>
  );
}
