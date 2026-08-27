import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { I18nProvider } from "@/components/site/i18n-provider";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

// Inline script to set <html dir/lang> before hydration, preventing a flash.
const initLangScript = `(function(){try{var l=localStorage.getItem('milad-lang');if(l==='tr'){document.documentElement.lang='tr';document.documentElement.dir='ltr';}else{document.documentElement.lang='ar';document.documentElement.dir='rtl';}}catch(e){}})();`;

export const metadata: Metadata = {
  title: "الحلاق ميلاد | Berber Milad — حلاقة منزلية في إسطنبول / Evde Berber İstanbul",
  description:
    "حلاقة رجالية ببيتك بإسطنبول — شعر، لحية، تنظيف بشرة، وحلاقة أولاد. İstanbul'da evde erkek berberi — saç, sakal, cilt bakımı ve çocuk tıraşı.",
  keywords: [
    "حلاق منزلي",
    "حلاق إسطنبول",
    "حلاقة رجالية",
    "الحلاق ميلاد",
    "evde berber",
    "berber İstanbul",
    "erkek tıraşı",
    "çocuk tıraşı",
  ],
  authors: [{ name: "Berber Milad / الحلاق ميلاد" }],
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "الحلاق ميلاد | Berber Milad",
    description:
      "حلاقة رجالية ببيتك بإسطنبول. İstanbul'da evde berber hizmeti.",
    type: "website",
    locale: "ar",
    alternateLocale: ["tr"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className="dark">
      <head>
        <script dangerouslySetInnerHTML={{ __html: initLangScript }} />
      </head>
      <body
        className={`${cairo.variable} ${tajawal.variable} font-sans antialiased bg-background text-foreground`}
      >
        <I18nProvider>{children}</I18nProvider>
        <Toaster />
      </body>
    </html>
  );
}
