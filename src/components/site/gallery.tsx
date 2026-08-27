import * as React from "react";
import { Camera, ImageOff, Scissors } from "lucide-react";
import { SectionHeading } from "./shared";

export function Gallery() {
  return (
    <section id="gallery" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="من أعمالنا"
          title={
            <>
              معرض <span className="text-gold-gradient">الأعمال</span>
            </>
          }
          description="سنعرض هنا صوراً حقيقية من أعمال الحلاق ميلاد — لقطات قبل وبعد، وأدوات الخدمة المنزلية."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <PlaceholderCard key={i} index={i} />
          ))}
        </div>

        {/* Honest note */}
        <div className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-border bg-card/50 p-5 text-sm text-muted-foreground">
          <Camera className="mt-0.5 size-5 shrink-0 text-gold" />
          <p className="leading-relaxed">
            <span className="font-bold text-foreground">قريباً:</span> تُستبدل هذه
            العناصر النائبة بصور حقيقية من أعمال الحلاق ميلاد بعد استلامها. لا
            نستخدم صوراً جاهزة أو صور حلاقين آخرين باعتبارها أعمالنا.
          </p>
        </div>
      </div>
    </section>
  );
}

function PlaceholderCard({ index }: { index: number }) {
  const labels = [
    "حلاقة شعر",
    "تنسيق لحية",
    "تنظيف بشرة",
    "حلاقة أطفال",
    "أدوات الخدمة",
    "لقطة قبل وبعد",
  ];
  return (
    <div className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card to-background">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/20 transition-transform group-hover:scale-110">
          {index === 4 ? <Scissors className="size-6" /> : <ImageOff className="size-6" />}
        </span>
        <span className="text-xs font-semibold text-muted-foreground sm:text-sm">
          {labels[index]}
        </span>
        <span className="rounded-full bg-background/60 px-2.5 py-1 text-[10px] text-muted-foreground/80">
          صورة حقيقية قريباً
        </span>
      </div>
    </div>
  );
}
