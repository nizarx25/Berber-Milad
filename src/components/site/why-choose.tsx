"use client";

import * as React from "react";
import {
  Home,
  Tag,
  Scissors,
  Users,
  MessageCircle,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHeading, WhatsAppButton } from "./shared";
import { Reveal } from "./reveal";

const reasonIcons = [Home, Tag, Scissors, Users, MessageCircle, ShieldCheck];

export function WhyChoose() {
  const { t } = useI18n();

  return (
    <section id="why" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={t.why.eyebrow}
            title={
              <>
                {t.why.titleLead}{" "}
                <span className="text-gold-gradient">{t.why.titleHighlight}</span>
              </>
            }
            description={t.why.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.07}>
              <ReasonCard icon={reasonIcons[i]} title={r.title} desc={r.desc} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReasonCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}) {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-6 transition-all hover:border-gold/40 hover:bg-card hover:-translate-y-1">
      <div className="absolute -end-10 -top-10 size-24 rounded-full bg-gold/5 blur-2xl transition-opacity group-hover:opacity-100" />
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/20">
          <Icon className="size-6" />
        </span>
        <h3 className="font-display text-lg font-bold text-foreground">{title}</h3>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}

export function Coverage() {
  const { t } = useI18n();

  return (
    <section id="coverage" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-card/70 p-8 text-center shadow-gold sm:p-12">
            <div className="absolute inset-x-0 top-0 h-1 barber-pole opacity-70" />
            <div className="absolute inset-0 -z-10 bg-gold-radial" />

            <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/30">
              <MapPin className="size-8" />
            </span>

            <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
              {t.coverage.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.coverage.body}
            </p>

            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <WhatsAppButton size="lg">{t.coverage.cta}</WhatsAppButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
