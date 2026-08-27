"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { SectionHeading } from "./shared";
import { siteConfig } from "@/lib/site-config";

const faqs = [
  {
    q: "هل الخدمة منزلية فعلاً؟",
    a: "نعم، الخدمة منزلية بالكامل. الحلاق يأتي إلى منزلك في إسطنبول لتقديم خدمة الحلاقة والعناية دون الحاجة للذهاب إلى صالون.",
  },
  {
    q: "كيف يتم الحجز؟",
    a: "ببساطة عبر WhatsApp أو الاتصال المباشر. نحدد معك الخدمة المناسبة والموعد، ثم نؤكد تغطية منطقتك قبل المجيء.",
  },
  {
    q: "هل يجب تحديد الموقع؟",
    a: "نعم، نحتاج معرفة منطقتك لتأكيد التغطية قبل الموعد. يمكنك مشاركة موقع المنزل بسهولة عبر WhatsApp.",
  },
  {
    q: "هل السعر يشمل رسوم الانتقال؟",
    a: "تختلف تفاصيل الانتقال حسب المنطقة. يرجى التواصل مباشرة لمعرفة ما إذا كانت هناك رسوم انتقال في منطقتك قبل الحجز.",
  },
  {
    q: "ما المناطق المتاحة؟",
    a: "تتوفر الخدمة في مناطق محددة من إسطنبول. تواصل معنا لتأكيد منطقتك — نُحدّث المناطق المغطاة باستمرار حسب الطلب.",
  },
  {
    q: "هل توجد مواعيد لحلاقة الأطفال؟",
    a: `نعم، حلاقة الأطفال متاحة بسعر ${siteConfig.prices.kids} ${siteConfig.prices.currency}. يمكن حجزها بموعد منفصل أو مع خدمة الكبار.`,
  },
  {
    q: "ما طرق الدفع المتاحة؟",
    a: "يُرجى تأكيد طرق الدفع المتاحة (نقداً أو بالبطاقة أو التحويل) عند تأكيد الحجز مباشرة مع الحلاق.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="الأسئلة الشائعة"
          title={
            <>
              أسئلة <span className="text-gold-gradient">يطرحها العملاء</span>
            </>
          }
          description="كل ما تحتاج معرفته قبل حجز موعدك. لم تجد إجابتك؟ تواصل معنا مباشرة."
        />

        <div className="mt-10 rounded-3xl border border-border bg-card/60 p-2 sm:p-4">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-border/60 px-2 first:pt-1 sm:px-4"
              >
                <AccordionTrigger className="text-right font-display text-base font-bold text-foreground hover:no-underline hover:text-gold sm:text-lg [&[data-state=open]]:text-gold">
                  <span className="flex items-center gap-3">
                    <HelpCircle className="size-5 shrink-0 text-gold/70" />
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pr-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
