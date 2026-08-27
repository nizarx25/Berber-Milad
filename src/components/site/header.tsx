"use client";

import * as React from "react";
import { Phone, Menu, X } from "lucide-react";
import { siteConfig, telUrl, whatsappMessageUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";
import { LangSwitcher } from "./lang-switcher";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Header() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: t.header.nav.services },
    { href: "#how", label: t.header.nav.how },
    { href: "#why", label: t.header.nav.why },
    { href: "#faq", label: t.header.nav.faq },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-gold/15 bg-background/85 backdrop-blur-xl shadow-lg shadow-black/40"
          : "border-b border-transparent bg-gradient-to-b from-background/80 to-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-3" aria-label={t.brand.name}>
          <span className="grid size-10 place-items-center rounded-full border border-gold/50 bg-gradient-to-br from-gold/20 to-transparent sm:size-11">
            <BarberScissors className="size-5 text-gold sm:size-6" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold text-foreground sm:text-xl">
              {t.brand.name}
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-wide text-gold sm:text-xs">
              {t.brand.subtitle}
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-gold/10 hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <LangSwitcher />
          <a
            href={telUrl}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-3 py-2 text-xs font-bold text-gold transition-colors hover:bg-gold/10 lg:text-sm"
          >
            <Phone className="size-4" />
            <span dir="ltr">{siteConfig.phoneDisplay}</span>
          </a>
          <a
            href={whatsappMessageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-4 py-2 text-sm font-bold text-black shadow-gold transition-all hover:brightness-110 lg:px-5"
          >
            <WhatsAppIcon className="size-4" />
            {t.header.bookNow}
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={telUrl}
            aria-label={t.header.callNow}
            className="grid size-10 place-items-center rounded-full border border-gold/40 text-gold"
          >
            <Phone className="size-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={t.header.menu}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-full border border-gold/40 text-gold"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open ? (
        <div className="border-t border-gold/15 bg-background/95 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-gold/10 hover:text-gold"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between gap-3">
              <LangSwitcher />
            </div>
            <a
              href={whatsappMessageUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-5 py-3 text-base font-bold text-black shadow-gold"
            >
              <WhatsAppIcon className="size-5" />
              {t.header.bookWhatsapp}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function BarberScissors({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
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
