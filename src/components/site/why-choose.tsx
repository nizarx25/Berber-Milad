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
import { SectionHeading, WhatsAppButton } from "./shared";

const reasons = [
  {
    icon: Home,
    title: "خدمة منزلية كاملة",
    desc: "الحلاق يصل إلى منزلك دون عناء الانتظار أو التنقل إلى الصالون.",
  },
  {
    icon: Tag,
    title: "أسعار واضحة ومعروضة",
    desc: "اعرف السعر قبل الحجز — بلا مفاجآت ولا تفاوض بعد الخدمة.",
  },
  {
    icon: Scissors,
    title: "عناية بالشعر واللحية",
    desc: "حلاقة وتنسيق احترافي يناسب ملامحك وأسلوبك الخاص.",
  },
  {
    icon: Users,
    title: "مناسب للرجال والأطفال",
    desc: "خدمة موحدة للكبار والصغار — حلاقة العائلة في موعد واحد.",
  },
  {
    icon: MessageCircle,
    title: "حجز مباشر وسريع",
    desc: "تواصل عبر WhatsApp وحدد موعدك بكل بساطة وبدون تعقيد.",
  },
  {
    icon: ShieldCheck,
    title: "نظافة وعناية بالأدوات",
    desc: "أولوية للنظافة وراحتك — عناية بالأدوات لكل عميل.",
  },
];

export function WhyChoose() {
  return (
    <section id="why" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="لماذا الحلاق ميلاد؟"
          title={
            <>
              راحتك <span className="text-gold-gradient">في كل تفصيلة</span>
            </>
          }
          description="نموذج خدمة بسيط وعملي يركز على توفير وقتك وراحتك مع نتيجة مرتبة."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <ReasonCard key={r.title} {...r} />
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
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 transition-all hover:border-gold/40 hover:bg-card">
      <div className="absolute -right-10 -top-10 size-24 rounded-full bg-gold/5 blur-2xl transition-opacity group-hover:opacity-100" />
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
  return (
    <section id="coverage" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-card/70 p-8 text-center sm:p-12">
          <div className="absolute inset-x-0 top-0 h-1 barber-pole opacity-70" />
          <div className="absolute inset-0 -z-10 bg-gold-radial" />

          <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/30">
            <MapPin className="size-8" />
          </span>

          <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            نطاق التغطية
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            تتوفر الخدمة في مناطق محددة من إسطنبول. تواصل معنا لتأكيد منطقتك قبل
            الحجز — نُحدّث قائمة المناطق باستمرار حسب الطلب.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <WhatsAppButton size="lg">تأكد من تغطية منطقتك</WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
