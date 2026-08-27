import * as React from "react";
import { MessageCircle, CalendarClock, MapPin, Scissors } from "lucide-react";
import { SectionHeading } from "./shared";

const steps = [
  {
    icon: MessageCircle,
    title: "تواصل عبر WhatsApp",
    desc: "أرسل لنا رسالة سريعة لبدء عملية الحجز في أي وقت يناسبك.",
  },
  {
    icon: CalendarClock,
    title: "حدد الخدمة والموعد",
    desc: "اختر الخدمة المناسبة لك أو لأطفالك، والوقت الأنسب للحلاقة.",
  },
  {
    icon: MapPin,
    title: "أرسل موقع المنزل",
    desc: "شارك موقعك لتأكيد تغطية الخدمة في منطقتك قبل الموعد.",
  },
  {
    icon: Scissors,
    title: "يأتي الحلاق إليك",
    desc: "نصل إلى منزلك في الموعد المحدد ونقدم الخدمة باحتراف وراحة.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden py-16 sm:py-24">
      {/* Subtle background */}
      <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-gold/[0.03] to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="طريقة الحجز"
          title={
            <>
              احجز في <span className="text-gold-gradient">أربع خطوات</span> بسيطة
            </>
          }
          description="من الرسالة الأولى حتى الحلاقة في منزلك — مسار واضح وسريع دون تعقيد."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <StepCard key={s.title} step={i + 1} {...s} />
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
    <div className="group relative rounded-2xl border border-border bg-card/60 p-6 transition-all hover:border-gold/40 hover:bg-card">
      {/* Step number */}
      <span className="absolute -top-3 right-6 grid size-8 place-items-center rounded-full bg-gold-gradient font-display text-sm font-extrabold text-black shadow-gold">
        {step}
      </span>

      <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-gold/10 text-gold transition-colors group-hover:bg-gold/20">
        <Icon className="size-7" />
      </span>

      <h3 className="mb-2 font-display text-lg font-bold text-foreground">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}
