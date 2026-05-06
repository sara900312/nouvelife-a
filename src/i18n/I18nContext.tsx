import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ar" | "en";

type Dict = Record<string, { ar: string; en: string }>;

export const dict: Dict = {
  brand: { ar: "نوفلايف", en: "NOUVELIFE" },
  tagline: { ar: "مختبر الجمال الفاخر بقوة الذكاء الاصطناعي", en: "Luxury AI Beauty Laboratory" },
  nav_home: { ar: "الرئيسية", en: "Home" },
  nav_skin: { ar: "تحليل البشرة", en: "Skin AI" },
  nav_hair: { ar: "تحليل الشعر", en: "Hair AI" },
  nav_routine: { ar: "بناء الروتين", en: "Routine" },
  nav_shop: { ar: "المنتجات", en: "Shop" },
  nav_blog: { ar: "المدونة", en: "Journal" },
  nav_lumi: { ar: "لومي AI", en: "LUMI AI" },
  hero_eyebrow: { ar: "تقنية تجميل من المستقبل", en: "Future of Beauty Tech" },
  hero_title: { ar: "جمالٌ ذكيّ. علمٌ فاخر.", en: "Intelligent Beauty. Luxurious Science." },
  hero_sub: {
    ar: "تحليل بشرة وشعر بالذكاء الاصطناعي، روتين شخصي، ومجموعة منتجات نوفلايف الفاخرة.",
    en: "AI skin & hair analysis, personalized routines, and the Nouvelife luxury collection.",
  },
  cta_analyze_skin: { ar: "ابدأ تحليل البشرة", en: "Analyze My Skin" },
  cta_chat_lumi: { ar: "تحدّث مع لومي", en: "Chat with LUMI" },
  ai_assistant: { ar: "مساعدة الجمال الذكية", en: "AI Beauty Assistant" },
  ai_intro: {
    ar: "أنا لومي، استشاريتك الذكية في العناية بالبشرة والشعر. اسأليني أي شيء.",
    en: "I'm LUMI, your intelligent skincare & haircare consultant. Ask me anything.",
  },
  ai_placeholder: { ar: "اكتب سؤالك عن البشرة، الشعر، أو الروتين…", en: "Ask about skin, hair, ingredients, routines…" },
  ai_send: { ar: "إرسال", en: "Send" },
  skin_score: { ar: "مؤشر البشرة", en: "Skin Score" },
  hydration: { ar: "الترطيب", en: "Hydration" },
  uv_tip: { ar: "نصيحة الحماية", en: "UV Protection" },
  hair_health: { ar: "صحة الشعر", en: "Hair Health" },
  shop_title: { ar: "مجموعة نوفلايف", en: "The Nouvelife Collection" },
  shop_sub: { ar: "عشرة منتجات فاخرة، ابتكار علمي، وفعالية مثبتة.", en: "Ten luxury products. Scientific innovation. Proven efficacy." },
  product_benefits: { ar: "الفوائد", en: "Benefits" },
  product_best_for: { ar: "الأنسب لـ", en: "Best For" },
  product_ingredients: { ar: "المكونات الفعّالة", en: "Key Ingredients" },
  product_ai_rec: { ar: "توصية لومي", en: "LUMI's Recommendation" },
  back: { ar: "العودة", en: "Back" },
  upload_selfie: { ar: "ارفعي صورة سيلفي", en: "Upload Your Selfie" },
  upload_hair: { ar: "ارفعي صورة الشعر", en: "Upload Hair Photo" },
  analyzing: { ar: "جاري التحليل بالذكاء الاصطناعي…", en: "AI analysis in progress…" },
  analyze_now: { ar: "حلّلي الآن", en: "Analyze Now" },
  results: { ar: "النتائج", en: "Results" },
  routine_title: { ar: "بناء روتينك الذكي", en: "Smart Routine Builder" },
  routine_sub: { ar: "أجيبي عن أسئلة قصيرة لتصميم روتينك المثالي.", en: "Answer a few questions to craft your perfect ritual." },
  generate_routine: { ar: "ولّدي الروتين", en: "Generate Routine" },
  morning: { ar: "روتين الصباح", en: "Morning Ritual" },
  evening: { ar: "روتين المساء", en: "Evening Ritual" },
  weekly: { ar: "العناية الأسبوعية", en: "Weekly Care" },
  blog_title: { ar: "مجلة الجمال العلمي", en: "The Beauty Journal" },
  blog_sub: { ar: "مقالات مدعومة بالذكاء الاصطناعي عن المكونات والعناية والعلم.", en: "AI-powered insights on ingredients, care, and science." },
  footer_rights: { ar: "© نوفلايف. جميع الحقوق محفوظة.", en: "© Nouvelife. All rights reserved." },
  lang_toggle: { ar: "EN", en: "ع" },
  thinking: { ar: "لومي تفكر…", en: "LUMI is thinking…" },
};

type Ctx = {
  lang: Lang;
  dir: "rtl" | "ltr";
  t: (k: keyof typeof dict) => string;
  setLang: (l: Lang) => void;
  toggle: () => void;
};

const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("ar");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("nouvelife_lang") as Lang | null;
      if (saved === "ar" || saved === "en") setLang(saved);
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      localStorage.setItem("nouvelife_lang", lang);
    }
  }, [lang]);

  const value: Ctx = {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    t: (k) => dict[k]?.[lang] ?? String(k),
    setLang,
    toggle: () => setLang(lang === "ar" ? "en" : "ar"),
  };

  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const v = useContext(I18nCtx);
  if (!v) throw new Error("useI18n must be used within I18nProvider");
  return v;
}