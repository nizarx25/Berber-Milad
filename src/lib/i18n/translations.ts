// Bilingual content for الحلاق ميلاد / Berber Milad
// Arabic (ar) = Syrian colloquial, respectful & professional service tone
// Turkish (tr) = natural Istanbul Turkish

const ar = {
  meta: { label: "العربية", dir: "rtl" as const },
  brand: {
    name: "الحلاق ميلاد",
    tagline: "حلاقة رجالية ببيتك بإسطنبول",
    city: "إسطنبول",
    subtitle: "حلاقة منزلية · إسطنبول",
  },
  header: {
    nav: {
      services: "الخدمات",
      how: "طريقة الحجز",
      why: "ليش نحنا",
      faq: "الأسئلة",
    },
    bookNow: "احجز هلّق",
    bookWhatsapp: "احجز عبر واتساب",
    menu: "القائمة",
    callNow: "اتصل هلّق",
  },
  hero: {
    eyebrow: "خدمة حلاقة بتنزل عبيتك بإسطنبول",
    titleLead: "حلاقك بيوصل",
    titleHighlight: "لبيتك بإسطنبول",
    subtitle:
      "حلاقة رجالة، تهذيب لحية، تنظيف بشرة، وحلاقة أولاد — احجز موعدك وأنت مرتاح بالبيت، بأسعار واضحة وحجز مباشر.",
    whatsapp: "احجز عبر واتساب هلّق",
    call: "اتصل هلّق",
    trust: {
      prices: "أسعار واضحة وما فيها مفاجآت",
      booking: "حجز مباشر بضغطة وحدة",
      audience: "خدمة للرجال والأولاد",
    },
    priceCard: {
      label: "الأسعار",
      sub: "بدون مفاجآت",
      full: "شعر + دقن + تنظيف بشرة",
      kids: "حلاقة أولاد",
      note: "الخدمة منزلية بإسطنبول. بنتأكد من تغطية منطقتك وقت الحجز.",
    },
  },
  services: {
    eyebrow: "الخدمات والأسعار",
    titleLead: "باقات واضحة",
    titleHighlight: "بتناسب الكل",
    description:
      "اختار الخدمة المناسبة لك أو لعيلتك. الأسعار واضحة من قبل — تواصل مباشرة لتأكيد الحجز.",
    full: {
      badge: "الأكثر طلب",
      title: "الباقة الكاملة",
      sub: "شعر + دقن + تنظيف بشرة",
      features: [
        "حلاقة شعر رجالة باحتراف",
        "تهذيب وتشكيل اللحية",
        "تنظيف البشرة والعناية فيها",
        "خدمة منزلية كاملة وأنت مرتاح",
      ],
      cta: "احجز الباقة الكاملة",
    },
    kids: {
      title: "حلاقة أولاد",
      sub: "خدمة خاصة للأولاد",
      features: [
        "حلاقة احترافية للأولاد",
        "جو مريح وودود بالبيت",
        "عناية خاصة للصغار",
        "بدون انتظار بالصالون",
      ],
      cta: "احجز حلاقة أولاد",
    },
    individual: {
      lead: "خدمات فردية متوفرة:",
      body: "حلاقة شعر الرجالة، تهذيب اللحية، وتنظيف البشرة. تواصل معنا لمعرفة التفاصيل وأسعار كل خدمة لحالها.",
      eyebrow: "خدمات منفصلة",
      title: "كل خدمة لحالها",
      subtitle: "اختار يلي يناسبك — كل وحدة بتصير لحالها أو ضمن الباقة الكاملة.",
      items: [
        {
          title: "حلاقة شعر الرجالة",
          desc: "قص وتصفيف شعر احترافي يليق بستايلك.",
        },
        {
          title: "تهذيب اللحية",
          desc: "تشكيل وتنعيم اللحية مع خط نظيف ومرتب.",
        },
        {
          title: "تنظيف البشرة",
          desc: "غسيل وعناية بالبشرة تخلّي الوجه منعش ونظيف.",
        },
        {
          title: "حلاقة الأولاد",
          desc: "حلاقة هادية وودودة للصغار ببيتك.",
        },
      ],
    },
  },
  how: {
    eyebrow: "طريقة الحجز",
    titleLead: "احجز بأربع خطوات",
    titleHighlight: "بسيطة",
    description:
      "من أول رسالة لحتى تصير الحلاقة ببيتك — مسار واضح وسريع بدون تعقيد.",
    steps: [
      {
        title: "تواصل عبر واتساب",
        desc: "ابعتلنا رسالة سريعة لبدء الحجز بأي وقت يناسبك.",
      },
      {
        title: "حدد الخدمة والموعد",
        desc: "اختار الخدمة المناسبة لك أو لأولادك، والوقت اللي بيسهل عليك.",
      },
      {
        title: "ابعث موقع البيت",
        desc: "شارك موقعك لنتأكد من تغطية الخدمة بمنطقتك قبل الموعد.",
      },
      {
        title: "الحلاق بيوصل إليك",
        desc: "منوصل لبيتك بالموعد المحدد ونقدّم الخدمة باحتراف وراحة.",
      },
    ],
  },
  why: {
    eyebrow: "ليش الحلاق ميلاد؟",
    titleLead: "راحتك",
    titleHighlight: "بكل تفصيلة",
    description:
      "نموذج خدمة بسيط وعملي بيركّز على توفير وقتك وراحتك مع نتيجة مرتبة.",
    reasons: [
      {
        title: "خدمة منزلية كاملة",
        desc: "الحلاق بيوصل لبيتك بدون ما تتعب أو تروح عالصالون.",
      },
      {
        title: "أسعار واضحة ومعروضة",
        desc: "اعرف السعر قبل الحجز — بدون مفاجآت ولا تفلسف بعد الخدمة.",
      },
      {
        title: "عناية بالشعر واللحية",
        desc: "حلاقة وتهذيب احترافي بيناسب ملامحك وستايلك.",
      },
      {
        title: "مناسب للرجال والأولاد",
        desc: "خدمة موحّدة للكبار والصغار — حلاقة العيلة بموعد وحد.",
      },
      {
        title: "حجز مباشر وسريع",
        desc: "تواصل عبر واتساب وحدد موعدك بكل بساطة وبدون تعقيد.",
      },
      {
        title: "نظافة وعناية بالأدوات",
        desc: "أولوية للنظافة وراحتك — عناية بالأدوات لكل زبون.",
      },
    ],
  },
  coverage: {
    title: "نطاق التغطية",
    body:
      "بتوفر الخدمة بمناطق محددة من إسطنبول. تواصل معنا لتأكيد منطقتك قبل الحجز — منحدّث قائمة المناطق دايماً حسب الطلب.",
    cta: "تأكد من تغطية منطقتك",
  },
  gallery: {
    eyebrow: "من شغلنا",
    titleLead: "معرض",
    titleHighlight: "الأعمال",
    description:
      "رح نعرض هون صور حقيقية من شغل الحلاق ميلاد — لقطات قبل وبعد، وأدوات الخدمة المنزلية.",
    labels: [
      "حلاقة شعر",
      "تهذيب لحية",
      "تنظيف بشرة",
      "حلاقة أولاد",
      "أدوات الخدمة",
      "لقطة قبل وبعد",
    ],
    comingSoon: "صورة حقيقية قريباً",
    note: {
      lead: "قريباً:",
      body:
        "رح تتبدل هالعناصر بصور حقيقية من شغل الحلاق ميلاد بعد ما توصلنا. ما بنستخدم صور جاهزة أو صور حلاقين تانيين كأنها شغلنا.",
    },
  },
  faq: {
    eyebrow: "أسئلة شائعة",
    titleLead: "أسئلة",
    titleHighlight: "بيسأل عنها الزباين",
    description:
      "كل يلي لازم تعرفه قبل ما تحجز موعدك. ما لقيت جوابك؟ تواصل معنا مباشرة.",
    items: [
      {
        q: "هل الخدمة منزلية فعلاً؟",
        a: "إي، الخدمة منزلية بالكامل. الحلاق بيوصل لبيتك بإسطنبول ليلّم الخدمة بدون ما تضطر تروح عالصالون.",
      },
      {
        q: "كيف بصير الحجز؟",
        a: "ببساطة عبر واتساب أو مكالمة مباشرة. منحدد معك الخدمة المناسبة والموعد، ومنتأكد من تغطية منطقتك قبل ما نجي.",
      },
      {
        q: "لازم أحدد الموقع؟",
        a: "إي، لازم نعرف منطقتك لتأكيد التغطية قبل الموعد. فيك تشارك موقع البيت بسهولة عبر واتساب.",
      },
      {
        q: "هل السعر يشمل أجرة الموصل؟",
        a: "تفاصيل الموصل بتختلف حسب المنطقة. يرجى التواصل مباشرة لمعرفة إذا في أجرة موصل بمنطقتك قبل الحجز.",
      },
      {
        q: "شنو المناطق المتوفرة؟",
        a: "الخدمة متوفرة بمناطق محددة من إسطنبول. تواصل معنا لتأكيد منطقتك — منحدّث المناطق المغطاة دايماً حسب الطلب.",
      },
      {
        q: "هل في مواعيد لحلاقة الأولاد؟",
        a: "إي، حلاقة الأولاد متوفرة بسعر {kids} {currency}. فيك تحجزها بموعد لحالها أو مع خدمة الكبار.",
      },
      {
        q: "شنو طرق الدفع المتوفرة؟",
        a: "يرجى تأكيد طرق الدفع المتوفرة (كاش أو بطاقة أو تحويل) وقت تأكيد الحجز مباشرة مع الحلاق.",
      },
    ],
  },
  finalCta: {
    ready: "جاهز للحجز المباشر",
    titleLead: "جاهز لحلاقتك",
    titleHighlight: "ببيتك؟",
    description:
      "احجز موعدك هلّق عبر واتساب أو اتصل مباشرة — خدمة سريعة، أسعار واضحة، وراحة بيتك بإسطنبول.",
    whatsapp: "احجز عبر واتساب هلّق",
    reassurance: {
      hours: "أوقات الشغل بتتأكد وقت الحجز",
      reply: "رد سريع عبر واتساب",
    },
  },
  footer: {
    tagline: "حلاقة منزلية · إسطنبول",
    about:
      "حلاقة رجالية ببيتك بإسطنبول — شعر، لحية، تنظيف بشرة، وحلاقة أولاد.",
    whatsapp: "راسلنا عبر واتساب",
    location: "إسطنبول، تركيا",
    rights: "© {year} الحلاق ميلاد — جميع الحقوق محفوظة.",
    demo: "هاد الموقع نسخة تجريبية (Demo) لعرض الخدمة.",
  },
  sticky: {
    call: "اتصل",
    whatsapp: "احجز عبر واتساب",
  },
  langSwitch: {
    ar: "العربية",
    tr: "Türkçe",
  },
  currency: "ليرة",
};

export type Dict = typeof ar;

const tr: Dict = {
  meta: { label: "Türkçe", dir: "ltr" as const },
  brand: {
    name: "Berber Milad",
    tagline: "İstanbul'da evde erkek berberi",
    city: "İstanbul",
    subtitle: "Evde berber · İstanbul",
  },
  header: {
    nav: {
      services: "Hizmetler",
      how: "Randevu",
      why: "Neden Biz",
      faq: "SSS",
    },
    bookNow: "Rezerve et",
    bookWhatsapp: "WhatsApp'tan randevu al",
    menu: "Menü",
    callNow: "Hemen ara",
  },
  hero: {
    eyebrow: "İstanbul'da evinize gelen berber hizmeti",
    titleLead: "Berberiniz İstanbul'da",
    titleHighlight: "evinize geliyor",
    subtitle:
      "Erkek saç kesimi, sakal tıraşı, cilt bakımı ve çocuk tıraşı — evinizin rahatlığında randevu alın; net fiyatlarla ve direkt rezervasyonla.",
    whatsapp: "WhatsApp'tan randevu al",
    call: "Hemen ara",
    trust: {
      prices: "Net fiyatlar, sürpriz yok",
      booking: "Tek tıkla direkt randevu",
      audience: "Erkekler ve çocuklar için hizmet",
    },
    priceCard: {
      label: "Fiyatlar",
      sub: "Sürpriz yok",
      full: "Saç + Sakal + Cilt bakımı",
      kids: "Çocuk tıraşı",
      note: "Hizmet İstanbul'da evdedir. Bölgenizin kapsamı randevuda onaylanır.",
    },
  },
  services: {
    eyebrow: "Hizmetler ve Fiyatlar",
    titleLead: "Net paketler",
    titleHighlight: "herkese uygun",
    description:
      "Kendinize veya ailenize uygun hizmeti seçin. Fiyatlar önceden bellidir — randevuyu onaylamak için doğrudan iletişime geçin.",
    full: {
      badge: "En çok tercih edilen",
      title: "Tam Paket",
      sub: "Saç + Sakal + Cilt bakımı",
      features: [
        "Profesyonel erkek saç kesimi",
        "Sakal şekillendirme",
        "Cilt bakımı ve özen",
        "Evinizde tam ev hizmeti",
      ],
      cta: "Tam Paketi rezerve et",
    },
    kids: {
      title: "Çocuk tıraşı",
      sub: "Çocuklar için özel hizmet",
      features: [
        "Çocuklar için profesyonel tıraş",
        "Evde rahat ve sıcak ortam",
        "Küçükler için özel ilgi",
        "Salonda sıra beklemeden",
      ],
      cta: "Çocuk tıraşı rezerve et",
    },
    individual: {
      lead: "Bireysel hizmetler mevcuttur:",
      body: "Erkek saç kesimi, sakal tıraşı ve cilt bakımı. Her hizmetin detayları ve fiyatı için bizimle iletişime geçin.",
      eyebrow: "Ayrı hizmetler",
      title: "Her hizmet tek başına",
      subtitle: "Size uygun olanı seçin — tek başına veya Tam Paket içinde.",
      items: [
        {
          title: "Erkek saç kesimi",
          desc: "Tarzınıza uygun profesyonel kesim ve şekillendirme.",
        },
        {
          title: "Sakal tıraşı",
          desc: "Sakal şekillendirme ve yumuşatma, net ve düzgün çizgi.",
        },
        {
          title: "Cilt bakımı",
          desc: "Yüzü taze ve temiz hissettiren yıkama ve cilt özeni.",
        },
        {
          title: "Çocuk tıraşı",
          desc: "Evde, küçükler için sakin ve sıcak bir tıraş.",
        },
      ],
    },
  },
  how: {
    eyebrow: "Randevu Adımları",
    titleLead: "Dört basit adımda",
    titleHighlight: "randevu",
    description:
      "İlk mesajdan tıraşınız evinize gelene kadar — net ve hızlı bir süreç.",
    steps: [
      {
        title: "WhatsApp'tan yazın",
        desc: "Randevuya başlamak için bize hızlı bir mesaj gönderin.",
      },
      {
        title: "Hizmet ve saati seçin",
        desc: "Kendinize veya çocuklarınıza uygun hizmeti ve saati belirleyin.",
      },
      {
        title: "Ev konumunu gönderin",
        desc: "Randevu öncesi bölgenizde hizmet kapsamını onaylamak için konumunuzu paylaşın.",
      },
      {
        title: "Berberiniz gelir",
        desc: "Belirlenen saatte evinize gelir, hizmeti profesyonelce sunarız.",
      },
    ],
  },
  why: {
    eyebrow: "Neden Berber Milad?",
    titleLead: "Her detayda",
    titleHighlight: "rahatlığınız",
    description:
      "Zamanınızı ve rahatlığınızı ön planda tutan, net sonuçlar veren basit ve pratik bir hizmet modeli.",
    reasons: [
      {
        title: "Tam ev hizmeti",
        desc: "Berber salonuna gitmeden, yorulmadan evinize gelir.",
      },
      {
        title: "Net ve açık fiyatlar",
        desc: "Randevudan önce fiyatı bilin — sürpriz veya pazarlık yok.",
      },
      {
        title: "Saç ve sakal özeni",
        desc: "Yüz hatlarınıza ve tarzınıza uygun profesyonel kesim.",
      },
      {
        title: "Erkekler ve çocuklar için",
        desc: "Büyükler ve küçükler için tek hizmet — aile tıraşı tek randevuda.",
      },
      {
        title: "Hızlı ve direkt randevu",
        desc: "WhatsApp'tan yazın, randevunuzu kolayca ayarlayın.",
      },
      {
        title: "Temizlik ve alet özeni",
        desc: "Her müşteri için aletlerde temizlik ve öncelik.",
      },
    ],
  },
  coverage: {
    title: "Hizmet Bölgesi",
    body:
      "Hizmet İstanbul'un belirli bölgelerinde verilmektedir. Randevu öncesi bölgenizi onaylamak için bizimle iletişime geçin — talebe göre bölgelerimiz sürekli güncellenir.",
    cta: "Bölgenizin kapsamını onaylayın",
  },
  gallery: {
    eyebrow: "Çalışmalarımızdan",
    titleLead: "Çalışma",
    titleHighlight: "Galerisi",
    description:
      "Burada Berber Milad'ın gerçek çalışmalarının fotoğraflarını paylaşacağız — önce/sonra kareleri ve ev hizmeti aletleri.",
    labels: [
      "Saç kesimi",
      "Sakal tıraşı",
      "Cilt bakımı",
      "Çocuk tıraşı",
      "Hizmet aletleri",
      "Önce/sonra karesi",
    ],
    comingSoon: "Gerçek fotoğraf yakında",
    note: {
      lead: "Yakında:",
      body:
        "Bu yer tutucular, Berber Milad'ın gerçek çalışma fotoğraflarıyla değiştirilecektir. Başka berberlerin veya stok fotoğraflarının kendi işimiz gibi sunulması söz konusu değildir.",
    },
  },
  faq: {
    eyebrow: "Sıkça Sorulanlar",
    titleLead: "Müşterilerin",
    titleHighlight: "sorduğu sorular",
    description:
      "Randevu almadan önce bilmeniz gereken her şey. Cevabınızı bulamadınız mı? Doğrudan bizimle iletişime geçin.",
    items: [
      {
        q: "Hizmet gerçekten evde mi?",
        a: "Evet, hizmet tamamen evdedir. Berber İstanbul'da evinize gelir, salona gitmenize gerek kalmaz.",
      },
      {
        q: "Randevu nasıl alınır?",
        a: "Basitçe WhatsApp veya doğrudan aramayla. Size uygun hizmeti ve saati belirler, gelmeden önce bölgenizin kapsamını onaylarız.",
      },
      {
        q: "Konum belirtmek zorunda mıyım?",
        a: "Evet, randevu öncesi kapsamı onaylamak için bölgenizi bilmemiz gerekir. WhatsApp üzerinden ev konumunuzu kolayca paylaşabilirsiniz.",
      },
      {
        q: "Fiyat ulaşım ücretini kapsıyor mu?",
        a: "Ulaşım detayları bölgeye göre değişir. Bölgenizde ulaşım ücreti olup olmadığını randevu öncesi doğrudan öğrenmek için iletişime geçin.",
      },
      {
        q: "Hangi bölgeler mevcut?",
        a: "Hizmet İstanbul'un belirli bölgelerinde verilmektedir. Bölgenizi onaylamak için bizimle iletişime geçin — talebe göre kapladığımız bölgeler sürekli güncellenir.",
      },
      {
        q: "Çocuk tıraşı için saat var mı?",
        a: "Evet, çocuk tıraşı {kids} {currency} fiyatıyla mevcuttur. Ayrı bir saatte veya yetişkin hizmetiyle birlikte rezerve edilebilir.",
      },
      {
        q: "Hangi ödeme yöntemleri mevcut?",
        a: "Mevcut ödeme yöntemlerini (nakit, kart veya havale) randevuyu onaylarken doğrudan berberle teyit edin.",
      },
    ],
  },
  finalCta: {
    ready: "Direkt randevuya hazır",
    titleLead: "Evde tıraşa",
    titleHighlight: "hazır mısınız?",
    description:
      "Randevunuzu şimdi WhatsApp'tan alın veya doğrudan arayın — hızlı hizmet, net fiyatlar ve İstanbul'da evinizin rahatlığı.",
    whatsapp: "WhatsApp'tan randevu al",
    reassurance: {
      hours: "Çalışma saatleri randevuda onaylanır",
      reply: "WhatsApp'tan hızlı yanıt",
    },
  },
  footer: {
    tagline: "Evde berber · İstanbul",
    about:
      "İstanbul'da evinizde erkek tıraşı — saç, sakal, cilt bakımı ve çocuk tıraşı.",
    whatsapp: "WhatsApp'tan yazın",
    location: "İstanbul, Türkiye",
    rights: "© {year} Berber Milad — Tüm hakları saklıdır.",
    demo: "Bu site hizmeti tanıtan bir demo sürümüdür.",
  },
  sticky: {
    call: "Ara",
    whatsapp: "WhatsApp'tan randevu al",
  },
  langSwitch: {
    ar: "العربية",
    tr: "Türkçe",
  },
  currency: "₺",
};

export const translations = { ar, tr };
export type Lang = keyof typeof translations;
