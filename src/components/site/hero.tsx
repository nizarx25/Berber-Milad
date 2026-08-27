import * as React from "react";
import { MapPin, Sparkles, Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppButton, CallButton } from "./shared";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10">
        {/* Hero image (abstract barber tools, no people) */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/hero-bg.png)" }}
          aria-hidden="true"
        />
        {/* Dark overlays for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/40 to-background/80" />
        {/* Gold radial */}
        <div className="absolute inset-0 bg-gold-radial" />
        {/* Grid texture */}
        <div className="absolute inset-0 bg-grid opacity-60" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:pt-28">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Copy */}
          <div className="max-w-2xl flex-1">
            {/* Eyebrow */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background/60 px-4 py-2 text-xs font-semibold text-gold backdrop-blur sm:text-sm">
              <MapPin className="size-4" />
              خدمة حلاقة منزلية في {siteConfig.city}
            </div>

            {/* Title */}
            <h1 className="font-display text-4xl font-extrabold leading-[1.15] text-foreground sm:text-5xl md:text-6xl">
              حلاقك يأتي إلى
              <br />
              <span className="text-gold-gradient">منزلك في إسطنبول</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
              حلاقة رجالية، تنسيق اللحية، تنظيف البشرة وحلاقة الأطفال —
              احجز موعدك بسهولة وأنت في راحة منزلك، بأسعار واضحة وحجز مباشر.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton size="lg" />
              <CallButton size="lg" />
            </div>

            {/* Trust line */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="size-4 text-gold" />
                أسعار معلنة بوضوح
              </span>
              <span className="inline-flex items-center gap-2">
                <Star className="size-4 text-gold" />
                حجز مباشر بنقرة واحدة
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400" />
                خدمة للرجال والأطفال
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
  return (
    <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-card/80 p-6 shadow-gold backdrop-blur-md sm:p-8">
      {/* Top barber pole accent */}
      <div className="absolute inset-x-0 top-0 h-1 barber-pole opacity-80" />

      <div className="mb-4 flex items-center gap-2">
        <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold">
          الأسعار
        </span>
        <span className="text-xs text-muted-foreground">بدون مفاجآت</span>
      </div>

      <div className="space-y-4">
        <PriceRow
          title="شعر + دقن + تنظيف البشرة"
          price={siteConfig.prices.fullPackage}
        />
        <div className="h-px w-full bg-border" />
        <PriceRow
          title="حلاقة أولاد"
          price={siteConfig.prices.kids}
        />
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        الخدمة منزلية في {siteConfig.city}. تُؤكَّد التغطية في منطقتك عند الحجز.
      </p>
    </div>
  );
}

function PriceRow({ title, price }: { title: string; price: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-base font-semibold text-foreground sm:text-lg">
        {title}
      </span>
      <span className="font-display text-2xl font-extrabold text-gold-gradient sm:text-3xl">
        {price}
        <span className="ms-1 text-sm font-bold text-gold">
          {siteConfig.prices.currency}
        </span>
      </span>
    </div>
  );
}
