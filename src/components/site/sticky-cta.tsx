"use client";

import * as React from "react";
import { Phone } from "lucide-react";
import { siteConfig, telUrl, whatsappMessageUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";

/**
 * Mobile: full-width sticky bar pinned to the bottom with WhatsApp + Call.
 * Desktop: floating round WhatsApp button in the bottom corner.
 */
export function StickyCTA() {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Mobile sticky bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-gold/20 bg-background/95 backdrop-blur-xl transition-transform duration-300 md:hidden ${
          show ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-stretch gap-2 p-3">
          <a
            href={telUrl}
            aria-label="اتصل الآن"
            className="grid size-12 shrink-0 place-items-center rounded-xl border border-gold/40 text-gold"
          >
            <Phone className="size-5" />
          </a>
          <a
            href={whatsappMessageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-gold-gradient font-bold text-black shadow-gold"
          >
            <WhatsAppIcon className="size-5" />
            <span>احجز عبر WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Desktop floating button */}
      <a
        href={whatsappMessageUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="احجز عبر WhatsApp"
        className={`fixed bottom-6 left-6 z-50 hidden size-14 place-items-center rounded-full bg-gold-gradient text-black shadow-gold transition-all duration-300 hover:scale-110 md:grid ${
          show ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/30" />
        <WhatsAppIcon className="relative size-7" />
      </a>
    </>
  );
}

export { siteConfig };
