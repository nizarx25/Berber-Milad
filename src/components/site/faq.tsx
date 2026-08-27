"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { useI18n, fmt } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { SectionHeading } from "./shared";
import { Reveal } from "./reveal";

export function FAQ() {
  const { t } = useI18n();

  return (
    <section id="faq" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={t.faq.eyebrow}
            title={
              <>
                {t.faq.titleLead}{" "}
                <span className="text-gold-gradient">{t.faq.titleHighlight}</span>
              </>
            }
            description={t.faq.description}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 rounded-3xl border border-border bg-card/60 p-2 sm:p-4">
            <Accordion type="single" collapsible className="w-full">
              {t.faq.items.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-border/60 px-2 first:pt-1 sm:px-4"
                >
                  <AccordionTrigger className="text-start font-display text-base font-bold text-foreground hover:no-underline hover:text-gold sm:text-lg [&[data-state=open]]:text-gold">
                    <span className="flex items-center gap-3">
                      <HelpCircle className="size-5 shrink-0 text-gold/70" />
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="ps-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {fmt(f.a, {
                      kids: String(siteConfig.prices.kids),
                      currency: t.currency,
                    })}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
