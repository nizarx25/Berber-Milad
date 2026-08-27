import * as React from "react";
import { Phone, MapPin } from "lucide-react";
import { siteConfig, telUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gold/15 bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-10 pb-28 sm:px-6 sm:py-12 md:pb-12">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:justify-between md:text-right">
          {/* Brand */}
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full border border-gold/50 bg-gradient-to-br from-gold/20 to-transparent">
                <BarberScissors className="size-5 text-gold" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold text-foreground">
                  {siteConfig.name}
                </span>
                <span className="mt-0.5 text-xs text-gold">
                  حلاقة منزلية · {siteConfig.city}
                </span>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              حلاقة رجالية في منزلك بإسطنبول — شعر، لحية، تنظيف بشرة، وحلاقة أطفال.
            </p>
          </div>

          {/* Quick contact */}
          <div className="flex flex-col items-center gap-3 md:items-end">
            <a
              href={telUrl}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-sm font-bold text-gold transition-colors hover:bg-gold/10"
            >
              <Phone className="size-4" />
              <span dir="ltr">{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-gold"
            >
              <WhatsAppIcon className="size-4" />
              راسلنا عبر WhatsApp
            </a>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-gold" />
              {siteConfig.city}، تركيا
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center text-xs text-muted-foreground sm:flex-row sm:text-right">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} — جميع الحقوق محفوظة.
          </p>
          <p className="text-muted-foreground/70">
            هذا الموقع نسخة تجريبية (Demo) لعرض الخدمة.
          </p>
        </div>
      </div>
    </footer>
  );
}

function whatsappLink() {
  return `https://wa.me/${siteConfig.phoneDigits}`;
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
