"use client";

import * as React from "react";
import { Check, Baby, Crown } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";
import { SectionHeading, WhatsAppButton } from "./shared";
import { Reveal } from "./reveal";

const individualImages = [
  "/services/men-haircut.webp",
  "/services/beard.webp",
  "/services/skincare.webp",
  "/services/kids.webp",
];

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

        {/* Package cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.05}>
            <FullPackageCard />
          </Reveal>
          <Reveal delay={0.12}>
            <KidsCard />
          </Reveal>
        </div>

        {/* Individual services showcase */}
        <Reveal delay={0.05}>
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-4 py-1.5 text-xs font-semibold text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {t.services.individual.eyebrow}
            </span>
            <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
              {t.services.individual.title}
            </h3>
            <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
              {t.services.individual.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {t.services.individual.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <ServiceImageCard
                image={individualImages[i]}
                title={item.title}
                desc={item.desc}
              />
            </Reveal>
          ))}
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

/* ----------------------------- Package Cards ----------------------------- */

function FullPackageCard() {
  const { t } = useI18n();
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-gold/50 bg-card shadow-gold transition-all hover:border-gold hover:-translate-y-1">
      {/* Header image */}
      <div className="relative h-44 overflow-hidden sm:h-52">
        <img
          src="/services/full-package.webp"
          alt={t.services.full.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-1.5 barber-pole" />
        {/* Badge over image */}
        <div className="absolute inset-x-0 top-3 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-4 py-1 text-xs font-extrabold text-black shadow-lg">
            <Crown className="size-3.5" />
            {t.services.full.badge}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-gold/15 text-gold">
            <Crown className="size-6" />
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
    </div>
  );
}

function KidsCard() {
  const { t } = useI18n();
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-border bg-card transition-all hover:border-gold/50 hover:-translate-y-1">
      {/* Header image */}
      <div className="relative h-44 overflow-hidden sm:h-52">
        <img
          src="/services/kids.webp"
          alt={t.services.kids.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
        <div className="absolute inset-x-0 top-3 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-background/80 px-4 py-1 text-xs font-bold text-gold backdrop-blur">
            <Baby className="size-3.5" />
            {t.services.kids.title}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-gold/10 text-gold">
            <Baby className="size-6" />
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
    </div>
  );
}

/* ------------------------- Individual Service Card ------------------------ */

function ServiceImageCard({
  image,
  title,
  desc,
}: {
  image: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 transition-all hover:border-gold/40 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
      </div>
      <div className="p-4 sm:p-5">
        <h4 className="mb-1 font-display text-base font-bold text-foreground sm:text-lg">
          {title}
        </h4>
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {desc}
        </p>
      </div>
    </div>
  );
}
