import * as React from "react";
import { Check, Baby, Crown } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { SectionHeading, WhatsAppButton } from "./shared";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="services" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="الخدمات والأسعار"
          title={
            <>
              باقات واضحة <span className="text-gold-gradient">تناسب الجميع</span>
            </>
          }
          description="اختر الخدمة المناسبة لك أو لعائلتك. الأسعار معلنة بوضوح — تواصل مباشرة لتأكيد الحجز."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <FullPackageCard />
          <KidsCard />
        </div>

        {/* Individual services note */}
        <div className="mt-8 rounded-2xl border border-border bg-card/50 p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            <span className="font-bold text-foreground">خدمات فردية متاحة:</span>{" "}
            حلاقة شعر الرجال، تنسيق اللحية، وتنظيف البشرة. تواصل معنا لمعرفة
            التفاصيل والأسعار الخاصة بكل خدمة على حدة.
          </p>
        </div>
      </div>
    </section>
  );
}

function FullPackageCard() {
  const features = [
    "حلاقة شعر الرجال باحتراف",
    "تنسيق وتشكيل اللحية",
    "تنظيف البشرة والعناية بها",
    "خدمة منزلية كاملة في راحتك",
  ];
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-3xl border-2 border-gold/50 bg-card p-6 shadow-gold transition-all hover:border-gold sm:p-8"
      )}
    >
      {/* popular badge */}
      <div className="absolute inset-x-0 top-0 h-1.5 barber-pole" />
      <div className="absolute -left-12 top-6 -translate-y-1/2 rotate-[-45deg]">
        <span className="bg-gold-gradient px-12 py-1 text-center text-xs font-bold text-black shadow">
          الأكثر طلباً
        </span>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-14 place-items-center rounded-2xl bg-gold/15 text-gold">
          <Crown className="size-7" />
        </span>
        <div>
          <h3 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
            الباقة الكاملة
          </h3>
          <p className="text-sm text-muted-foreground">شعر + دقن + تنظيف البشرة</p>
        </div>
      </div>

      <div className="mb-6 flex items-end gap-2">
        <span className="font-display text-5xl font-extrabold text-gold-gradient sm:text-6xl">
          {siteConfig.prices.fullPackage}
        </span>
        <span className="mb-2 text-lg font-bold text-gold">
          {siteConfig.prices.currency}
        </span>
      </div>

      <ul className="mb-7 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm sm:text-base">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
              <Check className="size-3.5" />
            </span>
            <span className="text-foreground/90">{f}</span>
          </li>
        ))}
      </ul>

      <WhatsAppButton className="w-full" size="lg">
        احجز الباقة الكاملة
      </WhatsAppButton>
    </div>
  );
}

function KidsCard() {
  const features = [
    "حلاقة احترافية للأطفال",
    "بيئة مريحة وودودة في المنزل",
    "عناية خاصة بالصغار",
    "بدون انتظار في الصالون",
  ];
  return (
    <div className="group relative overflow-hidden rounded-3xl border-2 border-border bg-card p-6 transition-all hover:border-gold/50 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-14 place-items-center rounded-2xl bg-gold/10 text-gold">
          <Baby className="size-7" />
        </span>
        <div>
          <h3 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
            حلاقة أولاد
          </h3>
          <p className="text-sm text-muted-foreground">خدمة خاصة للأطفال</p>
        </div>
      </div>

      <div className="mb-6 flex items-end gap-2">
        <span className="font-display text-5xl font-extrabold text-foreground sm:text-6xl">
          {siteConfig.prices.kids}
        </span>
        <span className="mb-2 text-lg font-bold text-muted-foreground">
          {siteConfig.prices.currency}
        </span>
      </div>

      <ul className="mb-7 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm sm:text-base">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
              <Check className="size-3.5" />
            </span>
            <span className="text-foreground/90">{f}</span>
          </li>
        ))}
      </ul>

      <WhatsAppButton
        className="w-full"
        size="lg"
        withMessage={false}
      >
        احجز حلاقة أولاد
      </WhatsAppButton>
    </div>
  );
}


