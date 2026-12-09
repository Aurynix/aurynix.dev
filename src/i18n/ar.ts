// Arabic copy. Same shape as en.ts. Product names and technical terms
// (GitHub, API, CI, Docker, PSI) stay in Latin script.

import type { Dictionary } from "./en";

export const ar: Dictionary = {
  meta: {
    title: "Aurynix — نبني بعناية. ونُطلق فعلًا.",
    description:
      "تبني Aurynix البرمجيات: أنظمة الخلفية وتطبيقات الويب المتكاملة والذكاء الاصطناعي وتعلّم الآلة والبيانات والرؤية الحاسوبية والمحتوى التقني. ومنتجاتها Pulse وNexus وApex تعمل فعليًا في بيئة الإنتاج.",
  },

  skipLink: "انتقل إلى المحتوى",

  header: {
    navLabel: "القائمة الرئيسية",
    products: "المنتجات",
    how: "كيف نبنيها",
    learn: "تعلّم",
    github: "GitHub",
    contact: "تواصل معنا",
    switchLanguage: "التبديل إلى الإنجليزية (English)",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
  },

  theme: {
    label: "التبديل بين الوضع الفاتح والداكن",
  },

  hero: {
    // TODO(ar): new badge wording, as given; check it reads naturally.
    // Arabic-Indic digits (٣) as written. Counted noun: منتجات for 3–10, منتج otherwise.
    allLive: (n: number) =>
      `${n.toLocaleString("ar-EG")} ${n >= 3 && n <= 10 ? "منتجات" : "منتج"} شغّالة · متاحين لمشاريع جديدة`,
    someLive: (n: number) => `${n.toLocaleString("ar-EG")} قيد التشغيل · متاحين لمشاريع جديدة`,
    // TODO(ar): new general headline (matches "Built carefully. Shipped for real."); check the tone.
    headline: "نبني بعناية.",
    headlineAccent: "ونُطلق فعلًا.",
    // TODO(ar): new general description; check it reads naturally.
    description:
      "تبني Aurynix البرمجيات: أنظمة الخلفية وتطبيقات الويب المتكاملة، والذكاء الاصطناعي وتعلّم الآلة، والبيانات، والرؤية الحاسوبية، والمحتوى التقني. وكل ما نبنيه يصل إلى الإنتاج مع الاختبارات والمراقبة والنشر الحقيقي.",
    cta: "استكشف المنتجات",
    github: "عرض على GitHub",
  },

  metricsLabel: "النتائج",

  // TODO(ar): check the service names read naturally.
  services: {
    label: "ما نبنيه",
    items: [
      "أنظمة الخلفية و APIs",
      "تطبيقات ويب متكاملة",
      "مساعدون ووكلاء ذكاء اصطناعي",
      "محادثة مع مستنداتك",
      "نماذج تعلّم الآلة",
      "تقييم العملاء والتنبؤ",
      "خطوط معالجة البيانات",
      "لوحات تحكم وتقارير",
      "الرؤية الحاسوبية",
      "بوتات تيليجرام والويب",
      "أتمتة وتكاملات",
      "فيديوهات ودروس تقنية",
    ],
  },
  metrics: [
    { value: "2.2×", label: "مشترون أكثر مقارنةً بالترتيب العشوائي", product: "Apex" },
    { value: "43%", label: "من المشترين ضمن أعلى 20% من العملاء المُقيَّمين", product: "Apex" },
    { value: "850+", label: "اختبار آلي يعمل في CI مع كل تغيير", product: "Pulse" },
    { value: "1 GiB", label: "من الذاكرة تكفي لتشغيل المنظومة كاملة: ست خدمات", product: "Pulse" },
  ],

  products: {
    eyebrow: "المنتجات",
    title: "منتجات تساعد الفرق على البدء بالأهم أولًا.",
    liveApp: "التطبيق المباشر",
    apiDocs: "توثيق API",
    watchDemo: "شاهد العرض",
    github: "GitHub",
    screenshot: "عرض لقطة من التطبيق",
    close: "إغلاق",
    linkFor: (name: string) => ` الخاص بـ ${name}`,
    repoFor: (name: string) => ` مستودع ${name}`,
    status: { live: "مباشر", beta: "تجريبي", soon: "قريبًا" },
  },

  // TODO(ar): review the text inside the product illustrations.
  visuals: {
    pulse: {
      label: (scores: number[]) =>
        `لوحة العملاء: 64 عميلًا، خمسة منهم مميّزون للبدء بهم، بدرجات ${scores.join("، ")}.`,
      title: "كل عميل خطوة محسوبة",
      legend: "ابدأ بهؤلاء",
    },
    nexus: {
      label: "محادثة كمثال: Nexus يطلب الموافقة قبل إضافة اجتماع إلى التقويم.",
      request: "أضف اجتماع «Aurynix\u00A0Team\u00A0Sync» غدًا الساعة 6 مساءً وادعُ الفريق.", // no-break spaces keep the name on one line
      waiting: "بانتظار موافقتك",
      question: "إضافة إلى تقويمك؟",
      event: "Aurynix Team Sync",
      when: "غدًا · 6:00 مساءً",
      guests: "المدعوون: الفريق",
      approve: "موافقة",
      cancel: "إلغاء",
      source: "المصدر: team-handbook.pdf · ص 4",
    },
    apex: {
      title: "اتصل بأعلى 20% من العملاء · المشترون الذين وصلتهم",
      random: "ترتيب عشوائي",
      ranked: "بترتيب Apex",
      result: "مشترون أكثر بـ2.2× بنفس الجهد.",
    },
  },

  how: {
    eyebrow: "كيف نبنيها",
    title: "النموذج 30% فقط من إطلاق الذكاء الاصطناعي. الـ70% الباقية هي ما يبقيه يعمل.",
    model: "النموذج 30%",
    rest: "كل ما حوله 70%",
    pillars: {
      evaluation: {
        title: "التقييم",
        body: "تدقيق تسرّب البيانات، والمعايرة، واختبارات على بيانات محجوزة قبل إطلاق أي نموذج.",
      },
      monitoring: {
        title: "المراقبة",
        body: "رصد الانحراف وتتبّع الأداء الفعلي مقارنةً بنتائج الاختبار الأصلية.",
      },
      security: {
        title: "الأمان",
        body: "موافقة بشرية على الإجراءات الحساسة، وحماية من حقن الأوامر، ورموز وصول مشفّرة.",
      },
      deployment: {
        title: "النشر",
        body: "خدمات في حاويات Docker، وCI مع كل طلب دمج، وبنية تحتية خفيفة.",
      },
    },
  },

  learn: {
    eyebrow: "تعلّم",
    title: "دروس مجانية من الفريق الذي يبني هذه المنتجات.",
    tags: ["مجانية", "بالعربية", "مشروع حقيقي"],
    seriesName: "رحلة البيانات",
    seriesTagline: "من محلل بيانات إلى مهندس بيانات",
    description:
      "سلسلة فيديو عربية مجانية مبنية حول مشروع حقيقي واحد على بيانات Olist للتجارة الإلكترونية، من أول جدول بيانات حتى خطوط بيانات تعمل في بيئة الإنتاج.",
    thumbnailAlt: "رحلة البيانات: من محلل بيانات إلى مهندس بيانات. سلسلة مجانية بالعربي مع يزن السدة",
    // "5 من 26 حلقة". After من the count takes the singular حلقة.
    episodeCount: (n: number, planned: number) => `${n} من ${planned} حلقة`,
    episodesLabel: "الحلقات المتاحة",
    // Counted noun: حلقات for 3–10, حلقة otherwise (حلقة أخرى / حلقتان أخريان are rare edge cases).
    moreComing: (left: number) =>
      left > 0 ? `${left} ${left >= 3 && left <= 10 ? "حلقات أخرى" : "حلقة أخرى"} في الطريق.` : "السلسلة كاملة متاحة الآن.",
    schedule: "حلقات جديدة كل أحد وخميس الساعة 6 مساءً.",
    watch: "شاهد السلسلة",
    subscribe: "اشترك",
  },

  contact: {
    // TODO(ar): new general wording; check it reads naturally.
    title: "لديك مشروع تريد بناءه؟",
    body: "نظام خلفي، أو تطبيق ويب، أو ميزة ذكاء اصطناعي، أو مشروع بيانات: أخبرنا بما تحتاجه، وسنعود إليك.",
  },

  footer: {
    navLabel: "روابط التذييل",
    founded: "أسّسها يزن السدة", // spelling as on the Data Journey cover
    portfolio: "معرض أعمال المؤسس",
    youtube: "YouTube",
  },
};
