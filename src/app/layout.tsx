import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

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

export const metadata: Metadata = {
  title: "الحلاق ميلاد | حلاقة رجالية منزلية في إسطنبول",
  description:
    "حلاقك يأتي إلى منزلك في إسطنبول. حلاقة شعر الرجال، تنسيق اللحية، تنظيف البشرة، وحلاقة الأطفال — بأسعار واضحة وحجز مباشر عبر WhatsApp.",
  keywords: [
    "حلاق منزلي",
    "حلاق إسطنبول",
    "حلاقة رجالية",
    "الحلاق ميلاد",
    "حلاقة الأطفال",
    "تنظيف البشرة",
    "تنسيق اللحية",
  ],
  authors: [{ name: "الحلاق ميلاد" }],
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "الحلاق ميلاد | حلاقة رجالية منزلية في إسطنبول",
    description:
      "حلاقة رجالية في منزلك بإسطنبول — شعر، لحية، تنظيف بشرة، وحلاقة أطفال. أسعار معلنة وحجز مباشر.",
    type: "website",
    locale: "ar",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className="dark">
      <body
        className={`${cairo.variable} ${tajawal.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
