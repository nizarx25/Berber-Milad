"use client";

import * as React from "react";
import { Camera, ImageOff, Scissors } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "./shared";
import { Reveal } from "./reveal";

export function Gallery() {
  const { t } = useI18n();

  return (
    <section id="gallery" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={t.gallery.eyebrow}
            title={
              <>
                {t.gallery.titleLead}{" "}
                <span className="text-gold-gradient">{t.gallery.titleHighlight}</span>
              </>
            }
            description={t.gallery.description}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
          {t.gallery.labels.map((label, i) => (
            <Reveal key={label} delay={(i % 3) * 0.06}>
              <PlaceholderCard label={label} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-border bg-card/50 p-5 text-sm text-muted-foreground">
            <Camera className="mt-0.5 size-5 shrink-0 text-gold" />
            <p className="leading-relaxed">
              <span className="font-bold text-foreground">{t.gallery.note.lead}</span>{" "}
              {t.gallery.note.body}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PlaceholderCard({ label, index }: { label: string; index: number }) {
  const { t } = useI18n();
  return (
    <div className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card to-background transition-all hover:border-gold/40">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/20 transition-transform group-hover:scale-110">
          {index === 4 ? (
            <Scissors className="size-6" />
          ) : (
            <ImageOff className="size-6" />
          )}
        </span>
        <span className="text-xs font-semibold text-muted-foreground sm:text-sm">
          {label}
        </span>
        <span className="rounded-full bg-background/60 px-2.5 py-1 text-[10px] text-muted-foreground/80">
          {t.gallery.comingSoon}
        </span>
      </div>
    </div>
  );
}
