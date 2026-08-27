"use client";

import * as React from "react";
import { MessageCircle, CalendarClock, MapPin, Scissors } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "./shared";
import { Reveal } from "./reveal";

const stepIcons = [MessageCircle, CalendarClock, MapPin, Scissors];

export function HowItWorks() {
  const { t } = useI18n();

  return (
    <section id="how" className="relative overflow-hidden py-16 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-gold/[0.03] to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={t.how.eyebrow}
            title={
              <>
                {t.how.titleLead}{" "}
                <span className="text-gold-gradient">{t.how.titleHighlight}</span>
              </>
            }
            description={t.how.description}
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.how.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <StepCard step={i + 1} icon={stepIcons[i]} title={s.title} desc={s.desc} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  icon: Icon,
  title,
  desc,
}: {
  step: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}) {
  return (
    <div className="group relative h-full rounded-2xl border border-border bg-card/60 p-6 pt-8 transition-all hover:border-gold/40 hover:bg-card hover:-translate-y-1">
      <span className="absolute -top-3 start-6 grid size-8 place-items-center rounded-full bg-gold-gradient font-display text-sm font-extrabold text-black shadow-gold">
        {step}
      </span>

      <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-gold/10 text-gold transition-colors group-hover:bg-gold/20">
        <Icon className="size-7" />
      </span>

      <h3 className="mb-2 font-display text-lg font-bold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}
