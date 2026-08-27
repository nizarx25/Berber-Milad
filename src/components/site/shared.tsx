"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { telUrl, whatsappMessageUrl } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";

/* ----------------------------- Section Heading ---------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-start",
        className
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg",
            align === "center" ? "mx-auto" : ""
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------ CTA Buttons ------------------------------- */

export function WhatsAppButton({
  className,
  children,
  size = "lg",
  withMessage = true,
}: {
  className?: string;
  children?: React.ReactNode;
  size?: "default" | "lg" | "sm";
  withMessage?: boolean;
}) {
  const { t } = useI18n();
  const label = children ?? t.hero.whatsapp;
  const href = withMessage
    ? whatsappMessageUrl
    : whatsappMessageUrl.split("?")[0];
  const sizes: Record<string, string> = {
    default: "h-10 px-5 text-sm",
    lg: "h-12 px-7 text-base sm:h-14 sm:px-8 sm:text-lg",
    sm: "h-9 px-4 text-sm",
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.hero.whatsapp}
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-gradient font-bold text-black shadow-gold transition-all hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0",
        sizes[size],
        className
      )}
    >
      <WhatsAppIcon className="size-5 shrink-0 transition-transform group-hover:scale-110" />
      <span>{label}</span>
    </a>
  );
}

export function CallButton({
  className,
  children,
  size = "lg",
}: {
  className?: string;
  children?: React.ReactNode;
  size?: "default" | "lg" | "sm";
}) {
  const { t } = useI18n();
  const label = children ?? t.hero.call;
  const sizes: Record<string, string> = {
    default: "h-10 px-5 text-sm",
    lg: "h-12 px-7 text-base sm:h-14 sm:px-8 sm:text-lg",
    sm: "h-9 px-4 text-sm",
  };
  return (
    <a
      href={telUrl}
      aria-label={t.header.callNow}
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-gold/50 bg-transparent font-bold text-gold transition-all hover:bg-gold/10 hover:border-gold",
        sizes[size],
        className
      )}
    >
      <Phone className="size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}

/* ------------------------------ Decorations ------------------------------- */

export function GoldDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)}>
      <span className="h-px w-12 bg-gradient-to-r from-gold/60 to-transparent" />
      <ScissorsMark />
      <span className="h-px w-12 bg-gradient-to-l from-gold/60 to-transparent" />
    </div>
  );
}

function ScissorsMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 text-gold"
      aria-hidden="true"
    >
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </svg>
  );
}
