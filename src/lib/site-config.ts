// Verified business data for الحلاق ميلاد (Barber Milad)
// All data here is verified from the client's ad and provided info.

export const siteConfig = {
  // Brand
  name: "الحلاق ميلاد",
  nameEn: "Barber Milad",
  tagline: "حلاقة رجالية في منزلك بإسطنبول",
  city: "إسطنبول",

  // Contact (VERIFIED from the ad)
  phoneDisplay: "+90 535 584 9264",
  phoneIntl: "+905355849264",
  phoneDigits: "905355849264",

  // Services (VERIFIED)
  services: {
    hairMen: "حلاقة شعر الرجال",
    beard: "تنسيق اللحية",
    skincare: "تنظيف البشرة",
    kids: "حلاقة الأطفال",
    homeService: "خدمة منزلية",
  },

  // Prices (VERIFIED from the ad)
  prices: {
    fullPackage: 250, // شعر + دقن + تنظيف البشرة
    kids: 150, // حلاقة أولاد
    currency: "ليرة",
  },
} as const;

// Links
export const whatsappUrl = `https://wa.me/${siteConfig.phoneDigits}`;
export const telUrl = `tel:${siteConfig.phoneIntl}`;

// Pre-filled WhatsApp message
export const whatsappMessageUrl = `https://wa.me/${siteConfig.phoneDigits}?text=${encodeURIComponent(
  "السلام عليكم، أرغب بحجز موعد للحلاقة المنزلية. أرجو إعلامي بالتغطية في منطقتي."
)}`;
